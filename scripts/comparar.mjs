// Uso: node scripts/comparar.mjs <pasta-A> <pasta-B>
// Compara, pixel a pixel, as capturas de tela com o mesmo nome nas duas pastas (sem dependências extras).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const [A, B] = process.argv.slice(2);
const nav = await chromium.launch();
const pg = await nav.newPage();
let falhas = 0;
for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.png')).sort()) {
  if (!fs.existsSync(path.join(B, f))) { console.log(`FALTA   ${f}`); falhas++; continue; }
  const a = fs.readFileSync(path.join(A, f)).toString('base64'), b = fs.readFileSync(path.join(B, f)).toString('base64');
  const r = await pg.evaluate(async ([a, b]) => {
    const load = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return { tam: `${ia.width}x${ia.height} vs ${ib.width}x${ib.height}` };
    const dados = (i) => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height).data; };
    const da = dados(ia), db = dados(ib); let dif = 0;
    for (let k = 0; k < da.length; k += 4) if (da[k] !== db[k] || da[k + 1] !== db[k + 1] || da[k + 2] !== db[k + 2]) dif++;
    return { dif, total: da.length / 4 };
  }, [a, b]);
  if (r.tam) { console.log(`TAMANHO ${f}: ${r.tam}`); falhas++; }
  else if (r.dif) { console.log(`DIFERE  ${f}: ${r.dif} pixels (${(100 * r.dif / r.total).toFixed(3)}%)`); falhas++; }
  else console.log(`IGUAL   ${f}`);
}
await nav.close();
process.exit(falhas ? 1 : 0);

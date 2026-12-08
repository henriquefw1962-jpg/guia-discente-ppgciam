// Uso: node scripts/comparar-dom.mjs <pasta-A> <pasta-B> <pagina> [<pagina>...]
// Compara a estrutura (tags, atributos e texto) de duas versões da mesma página, ignorando espaços e quebras de linha.
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';

const [A, B, ...paginas] = process.argv.slice(2);
const serializa = () => {
  const out = [];
  const norm = (t) => t.replace(/\s+/g, ' ');
  (function anda(n, prof) {
    if (n.nodeType === 3) { const t = norm(n.textContent); if (t.trim()) out.push(' '.repeat(prof) + 'T:' + JSON.stringify(t)); return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT') return;
    const at = [...n.attributes].map((a) => `${a.name}=${a.value}`).sort().join(' ');
    out.push(' '.repeat(prof) + '<' + n.tagName.toLowerCase() + (at ? ' ' + at : '') + '>');
    n.childNodes.forEach((c) => anda(c, prof + 1));
  })(document.body, 0);
  // junta texto adjacente já normalizado: remove espaços nas bordas de cada texto (indentação do HTML-fonte)
  return out.map((l) => l.replace(/^(\s*T:)" /, '$1"').replace(/ "$/, '"'));
};
const a = await servir(A), b = await servir(B), nav = await chromium.launch();
let falhas = 0;
for (const p of paginas) {
  const ls = [];
  for (const s of [a, b]) { const pg = await nav.newPage(); await pg.goto(`${s.url}/${p}.html`); ls.push(await pg.evaluate(serializa)); await pg.close(); }
  let i = 0; while (i < ls[0].length && ls[0][i] === ls[1][i]) i++;
  if (i === ls[0].length && i === ls[1].length) console.log(`IGUAL   ${p} (${ls[0].length} nós)`);
  else { falhas++; console.log(`DIFERE  ${p} na linha ${i}:\n  A: ${ls[0][i]}\n  B: ${ls[1][i]}`); }
}
await nav.close(); a.srv.close(); b.srv.close();
process.exit(falhas ? 1 : 0);

// Confere que os arquivos de conteúdo (src/content) reproduzem exatamente o texto extraído dos guias originais.
import fs from 'node:fs';
import { montaGuia } from '../src/content/montar.js';
const canon = (x) => (Array.isArray(x) ? x.map(canon) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, canon(x[k])])) : x);
const eq = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
let falhas = 0;
for (const nivel of ['mestrado', 'doutorado']) {
  const orig = JSON.parse(fs.readFileSync(`src/content/_extraido/${nivel}.json`, 'utf8')); delete orig.brutos; delete orig.outrosFilhosDoMain; orig.secoes.forEach((s) => delete s.aria);
  const novo = montaGuia(nivel); delete novo.parametros; novo.secoes = novo.secoes.map(({ conferido_em, ...s }) => s);
  const ok = eq(orig, novo); if (!ok) { falhas++; for (const k of Object.keys(orig)) if (!eq(orig[k], novo[k])) console.log('  difere em', k, k === 'secoes' ? orig.secoes.findIndex((s, i) => !eq(s, novo.secoes[i])) : ''); }
  console.log(`${ok ? 'IGUAL ' : 'DIFERE'} ${nivel}`);
}
process.exit(falhas ? 1 : 0);

// Confere que os arquivos de conteúdo (src/content) reproduzem exatamente o texto extraído dos guias originais.
import fs from 'node:fs';
import { montaGuia } from '../src/content/montar.js';
const canon = (x) => (Array.isArray(x) ? x.map(canon) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, canon(x[k])])) : x);
// Mudanças aprovadas na Fase 2 (o resto do texto deve continuar idêntico ao original):
const MUDANCAS = [
  ['https://ppggespa-del.github.io/guia-discente/solicitacao-de-banca.html', 'solicitacao-de-banca.html'],
  ['Regimento Interno do Programa de Pós-Graduação em Sanidade e Produção Animal Sustentável na Amazônia Ocidental (PPGESPA), publicado em 20/12/2021, que permanece vigente para o PPGCIAM.', 'Regimento Interno do Programa de Pós-Graduação em Ciência Animal na Amazônia (PPGCIAM), publicado em 20/12/2021, que permanece vigente.'],
];
const aplicaMudancas = (o) => JSON.parse(MUDANCAS.reduce((t, [a, b]) => t.split(a).join(b), JSON.stringify(o)));
const eq = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
let falhas = 0;
for (const nivel of ['mestrado', 'doutorado']) {
  const orig = aplicaMudancas(JSON.parse(fs.readFileSync(`scripts/migracao-unica/extraido/${nivel}.json`, 'utf8'))); delete orig.brutos; delete orig.outrosFilhosDoMain; orig.secoes.forEach((s) => delete s.aria);
  const novo = montaGuia(nivel); delete novo.parametros; delete novo.calculadora; novo.secoes = novo.secoes.map(({ conferido_em, ...s }) => s);
  const ok = eq(orig, novo); if (!ok) { falhas++; for (const k of Object.keys(orig)) if (!eq(orig[k], novo[k])) console.log('  difere em', k, k === 'secoes' ? orig.secoes.findIndex((s, i) => !eq(s, novo.secoes[i])) : ''); }
  console.log(`${ok ? 'IGUAL ' : 'DIFERE'} ${nivel}`);
}
process.exit(falhas ? 1 : 0);

// Testa os ajustes dos geradores pela Resolução CONSU 308/2026. Só dados fictícios.
// Uso: node scripts/teste-geradores-308.mjs <pasta-do-site>
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const { srv, url } = await servir(process.argv[2]);
const nav = await chromium.launch();
let falhas = 0;
const confere = (nome, ok, extra = '') => { if (!ok) falhas++; console.log(`${ok ? 'OK    ' : 'FALHOU'} ${nome}${ok ? '' : ' ' + extra}`); };
const novaPagina = async (caminho) => { const pg = await nav.newPage({ viewport: { width: 1280, height: 900 }, timezoneId: 'America/Rio_Branco' }); await pg.goto(`${url}/${caminho}`); return pg; };
const texto = (pg) => pg.evaluate(() => document.body.innerText);

// Trancamento do curso: 180 dias contando o dia de início
for (const [ini, fim] of [['2026-09-01', '27/02/2027'], ['2026-03-15', '10/09/2026'], ['2026-12-31', '28/06/2027']]) {
  const pg = await novaPagina('requerimentos.html?tipo=trancamento-curso');
  await pg.selectOption('#nivel', 'D'); await pg.fill('#tIng', '2024-03-01'); await pg.fill('#tIni', ini);
  const t = await texto(pg);
  confere(`Trancamento de ${ini.split('-').reverse().join('/')} termina em ${fim}`, t.includes(`a ${fim}`) && t.includes('180 dias'), t.match(/Período pedido[^\n]*/)?.[0]);
  confere('  sem caixa de renovação', (await pg.locator('#tRen').count()) === 0);
  await pg.close();
}
{
  const pg = await novaPagina('requerimentos.html?tipo=trancamento-curso');
  const t = await texto(pg);
  confere('Trancamento: regras citam 180 dias e 308', t.includes('180 dias') && t.includes('308/2026') && !t.includes('Res. CONSU nº 50') && !t.includes('licença-maternidade'));
  await pg.close();
}
// Trancamento de disciplina: 30% e até duas disciplinas
{
  const pg = await novaPagina('requerimentos.html?tipo=trancamento-disciplina');
  const t = await texto(pg);
  confere('Disciplina: regras citam 30% e até duas disciplinas', t.includes('30%') && t.includes('até duas disciplinas') && !t.includes('25%') && !t.includes('Res. CONSU nº 50'));
  await pg.selectOption('#dPrim', 'D');
  const t2 = await texto(pg);
  confere('Disciplina: "duas ou mais" gera alerta', t2.includes('até duas disciplinas') && t2.includes('passaria desse limite'));
  await pg.selectOption('#dPrim', 'S');
  confere('Disciplina: "uma" não gera alerta', !(await texto(pg)).includes('passaria desse limite'));
  await pg.close();
}
// Prorrogação: 30 dias de antecedência e limite de 6 meses
{
  const pg = await novaPagina('pedido-prorrogacao.html');
  await pg.check('input[name=nivel][value=M]'); await pg.fill('#ingresso', '2025-03-03'); // prazo máximo 03/03/2027
  await pg.fill('#docdata', '2027-02-10'); // 21 dias antes
  await pg.check('#chkD'); await pg.fill('#novoD', '2027-09-30'); // 7 meses de acréscimo
  const t = await texto(pg);
  confere('Prorrogação: pedido com 21 dias alerta antecedência de 30', t.includes('menos que os 30 dias') || t.includes('mínimo de 30 dias') || t.includes('de antecedência') && t.includes('30 dias'), '');
  confere('Prorrogação: acréscimo de 7 meses alerta o limite de 6 meses', t.includes('até 6 meses'));
  await pg.fill('#docdata', '2027-01-20'); // 42 dias antes
  await pg.fill('#novoD', '2027-08-31'); // 5 meses e 28 dias
  const t2 = await texto(pg);
  confere('Prorrogação: 42 dias antes está dentro dos 30 dias', t2.includes('dentro da antecedência de 30 dias'));
  confere('Prorrogação: 5 meses e 28 dias não alerta o limite', !t2.includes('passa desse limite'));
  await pg.close();
}
await nav.close(); srv.close();
console.log(falhas ? `\n${falhas} falha(s)` : '\nTodos os casos passaram');
process.exit(falhas ? 1 : 0);

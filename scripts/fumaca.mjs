// Teste de fumaça: abre cada página do site gerado e confere o básico, em 390 px e 1280 px.
// Uso: node scripts/fumaca.mjs [pasta]   (padrão: dist). Só dados fictícios; nada é enviado ou guardado.
import { chromium } from 'playwright';
import fs from 'node:fs';
import { servir } from './servidor.mjs';

const pasta = process.argv[2] || 'dist';
const paginas = fs.readdirSync(pasta).filter((f) => f.endsWith('.html'));
const { srv, url } = await servir(pasta);
const nav = await chromium.launch();
let falhas = 0;
const falha = (msg) => { falhas++; console.log('  FALHOU: ' + msg); };

for (const w of [390, 1280]) {
  for (const p of paginas) {
    const pg = await nav.newPage({ viewport: { width: w, height: 800 } });
    const erros = [];
    pg.on('pageerror', (e) => erros.push(e.message));
    pg.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
    pg.on('requestfailed', (r) => erros.push('falhou carregar ' + r.url()));
    const resp = await pg.goto(`${url}/${p}`); await pg.waitForLoadState('networkidle');
    const info = await pg.evaluate(() => ({ h1: document.querySelectorAll('h1').length, titulo: document.title,
      rolagem: document.documentElement.scrollWidth > document.documentElement.clientWidth, resto: /\{\{|\[CONFERIR|PPGESPA/.test(document.body.innerText) }));
    console.log(`${w}px ${p}`);
    if (resp.status() !== 200) falha('status ' + resp.status());
    if (info.h1 !== 1) falha(`${info.h1} títulos h1`);
    if (!info.titulo.trim()) falha('sem título');
    if (info.rolagem) falha('rolagem horizontal');
    if (info.resto) falha('sobrou {{ }}, [CONFERIR] ou PPGESPA no texto visível');
    if (erros.length) falha('erros: ' + erros.join(' | '));
    await pg.close();
  }
}

// Fluxos principais (1280 px)
const pg = await nav.newPage({ viewport: { width: 1280, height: 900 } });
async function passo(nome, fn) { try { await fn(); console.log('OK     ' + nome); } catch (e) { falha(nome + ': ' + e.message.split('\n')[0]); } }
await passo('Busca da página inicial acha "prorrogação"', async () => {
  await pg.goto(`${url}/index.html`); await pg.fill('#q', 'prorrogação');
  if ((await pg.locator('#busca-res a').count()) < 1) throw new Error('sem resultados');
});
await passo('Guia: busca nos cartões filtra', async () => {
  await pg.goto(`${url}/guia-mestrado.html`);
  const antes = await pg.locator('#cards li:visible').count();
  await pg.fill('#q', 'prorrogação');
  const depois = await pg.locator('#cards li:visible').count();
  if (!(depois >= 1 && depois < antes)) throw new Error(`antes ${antes}, depois ${depois}`);
});
await passo('Guia: calculadora mostra resultado', async () => {
  await pg.goto(`${url}/guia-mestrado.html`);
  await pg.fill('#cMat', '2025-03-10'); await pg.click('#formCalc button[type=submit]');
  const txt = await pg.textContent('#resultado');
  if (!txt.includes('10/03/2027')) throw new Error('prazo máximo esperado 10/03/2027 não apareceu');
});
await passo('Geradores PDF: pdf-lib só carrega ao gerar (abertura leve)', async () => {
  const baixados = [];
  pg.on('request', (r) => baixados.push(r.url()));
  await pg.goto(`${url}/pedido-acc.html`); await pg.waitForLoadState('networkidle');
  if (baixados.some((u) => /\/es-/.test(u))) throw new Error('a pdf-lib carregou na abertura');
});
await passo('Banca: CPF inválido bloqueia (ver também teste-validacao-banca)', async () => {
  await pg.goto(`${url}/solicitacao-de-banca.html`);
  await pg.check('input[name=etapa][value=pre]'); await pg.check('input[name=nivel][value=M]');
  await pg.fill('#m0c', '52998224726'); await pg.click('button[type=submit]');
  if (!(await pg.locator('#m0c.inv').count())) throw new Error('não marcou o CPF');
});
await nav.close(); srv.close();
console.log(falhas ? `\n${falhas} falha(s)` : '\nFumaça OK');
process.exit(falhas ? 1 : 0);

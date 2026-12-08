// Capturas de antes e depois das propostas visuais da Fase 3. Uso: node scripts/captura-proposta.mjs <pasta-antes> <pasta-depois> <saida>
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const [antes, depois, saida] = process.argv.slice(2);
const A = await servir(antes), D = await servir(depois), nav = await chromium.launch();
async function foto(base, pagina, w, h, nome, acao) {
  const pg = await nav.newPage({ viewport: { width: w, height: h } });
  await pg.goto(`${base}/${pagina}`); await pg.waitForLoadState('networkidle');
  if (acao) await acao(pg);
  const rol = await pg.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await pg.screenshot({ path: `${saida}/${nome}.png` });
  console.log(`${nome}${rol ? '  ROLAGEM HORIZONTAL' : ''}`); await pg.close();
}
for (const [w, h, s] of [[390, 760, 'cel'], [1280, 720, 'pc']]) {
  await foto(A.url, 'index.html', w, h, `index-antes-${s}`);
  await foto(D.url, 'index.html', w, h, `index-depois-${s}`);
  await foto(D.url, 'index.html', w, h, `index-busca-${s}`, async (pg) => { await pg.fill('#q', 'prorrogação'); });
  await foto(A.url, 'guia-mestrado.html', w, h, `guia-antes-${s}`);
  await foto(D.url, 'guia-mestrado.html', w, h, `guia-depois-${s}`);
  await foto(D.url, '404.html', w, h, `404-${s}`);
}
const pg = await nav.newPage(); await pg.goto(`${D.url}/index.html`);
await pg.fill('#q', 'prorrogação'); console.log('busca "prorrogação":', await pg.$$eval('#res a, #busca-res a', (a) => a.map((x) => x.textContent.slice(0, 50))));
await pg.fill('#q', 'trancamento'); console.log('busca "trancamento":', await pg.$$eval('#busca-res a', (a) => a.length), 'resultados');
await pg.fill('#q', 'zzzz'); console.log('busca "zzzz":', await pg.textContent('#busca-status'));
await nav.close(); A.srv.close(); D.srv.close();

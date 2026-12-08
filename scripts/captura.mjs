// Uso: node scripts/captura.mjs <pasta-do-site> <pasta-de-saida>
// Tira capturas de tela (celular 390 px e computador 1280 px) de cada página e confere rolagem horizontal.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { servir } from './servidor.mjs';

const [pasta, saida] = process.argv.slice(2);
const paginas = ['index', 'guia-mestrado', 'guia-doutorado', 'servicos', 'solicitacao-de-banca', 'pedido-acc', 'pedido-prorrogacao', 'requerimento-aproveitamento-creditos', 'requerimentos'];
const telas = { celular: { width: 390, height: 844 }, computador: { width: 1280, height: 900 } };

fs.mkdirSync(saida, { recursive: true });
const { srv, url } = await servir(pasta);
const nav = await chromium.launch();
for (const [nome, vp] of Object.entries(telas)) {
  const ctx = await nav.newContext({ viewport: vp, locale: 'pt-BR', timezoneId: 'America/Rio_Branco' });
  for (const p of paginas) {
    const pg = await ctx.newPage();
    await pg.goto(`${url}/${p}.html`);
    await pg.waitForLoadState('networkidle');
    const rolagem = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await pg.screenshot({ path: path.join(saida, `${p}__${nome}.png`), fullPage: true });
    console.log(`${nome.padEnd(10)} ${p.padEnd(40)} rolagem horizontal: ${rolagem}px`);
    await pg.close();
  }
  await ctx.close();
}
await nav.close();
srv.close();

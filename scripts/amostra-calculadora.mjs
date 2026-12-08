// Uso: node scripts/amostra-calculadora.mjs <pasta-do-site>
// Roda a calculadora de prazos dos guias com datas FICTÍCIAS (inclui fim de mês e ano bissexto) e imprime o resultado em texto.
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const casos = [['2026-03-02', 0, 0], ['2025-08-31', 0, 0], ['2023-08-31', 1, 2], ['2027-12-31', 0, 6]];
const { srv, url } = await servir(process.argv[2]);
const nav = await chromium.launch();
for (const g of ['guia-mestrado', 'guia-doutorado']) for (const [mat, lic, pro] of casos) {
  const pg = await nav.newPage();
  await pg.clock.install({ time: new Date('2027-01-15T12:00:00-05:00') });
  await pg.goto(`${url}/${g}.html`);
  await pg.fill('#cMat', mat); await pg.fill('#cLic', String(lic)); await pg.fill('#cPro', String(pro));
  await pg.fill('#cDtQ', '2027-06-10'); await pg.fill('#cDtD', '2028-01-20');
  await pg.click('#formCalc button[type=submit]');
  console.log(`## ${g} matrícula ${mat} licença ${lic} prorrogação ${pro}\n` + (await pg.locator('#resultado').innerText()).replace(/\s+/g, ' '));
  await pg.close();
}
await nav.close(); srv.close();

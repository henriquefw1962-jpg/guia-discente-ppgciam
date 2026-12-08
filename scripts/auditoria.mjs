// Uso: node scripts/auditoria.mjs <pasta-do-site>
// Auditoria automática: acessibilidade (axe-core, regras WCAG 2.x A e AA), metadados, impressão e links internos.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { servir } from './servidor.mjs';

const pasta = process.argv[2];
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const paginas = fs.readdirSync(pasta).filter((f) => f.endsWith('.html')).map((f) => f.replace('.html', ''));
const { srv, url } = await servir(pasta);
const nav = await chromium.launch();
const resumo = {};
for (const p of paginas) {
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage();
  await pg.goto(`${url}/${p}.html`); await pg.waitForLoadState('networkidle');
  await pg.evaluate(axe);
  const r = await pg.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }));
  const meta = await pg.evaluate(() => ({
    lang: document.documentElement.lang, desc: !!document.querySelector('meta[name=description]'), og: !!document.querySelector('meta[property="og:title"]'),
    icone: !!document.querySelector('link[rel~=icon]'), h1: document.querySelectorAll('h1').length,
    imgSemAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    foco: [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((x) => /focus/.test(x.cssText)); } catch { return false; } }),
    impressao: [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((x) => x.type === CSSRule.MEDIA_RULE && /print/.test(x.conditionText || x.media.mediaText)); } catch { return false; } }),
    peso: performance.getEntriesByType('resource').reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0),
  }));
  resumo[p] = { violacoes: r.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length}x)`), meta };
  await ctx.close();
}
for (const [p, x] of Object.entries(resumo)) console.log(`\n## ${p}\n  axe: ${x.violacoes.length ? x.violacoes.join('; ') : 'nenhuma violação'}\n  meta: ${JSON.stringify(x.meta)}`);
// links internos quebrados
const quebrados = [];
for (const p of paginas) {
  const h = fs.readFileSync(path.join(pasta, p + '.html'), 'utf8');
  for (const m of h.matchAll(/href="([^"#:]+\.html)(#[^"]*)?"/g)) if (!fs.existsSync(path.join(pasta, m[1]))) quebrados.push(`${p} -> ${m[1]}`);
}
console.log('\nlinks internos quebrados:', quebrados.length ? quebrados.join(', ') : 'nenhum');
console.log('página 404:', fs.existsSync(path.join(pasta, '404.html')) ? 'existe' : 'não existe');
await nav.close(); srv.close();

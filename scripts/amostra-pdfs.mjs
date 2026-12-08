// Uso: node scripts/amostra-pdfs.mjs <pasta-do-site> <pasta-de-saida> [cenario]
// Gera PDFs nos 4 geradores com dados FICTÍCIOS fixos e salva em <saida>/<cenario>.pdf.
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';
import fs from 'node:fs';
import path from 'node:path';
import { servir } from './servidor.mjs';

const [pasta, saida, so] = process.argv.slice(2);
fs.mkdirSync(saida, { recursive: true });

// Anexos fictícios: um PDF de 1 página e uma imagem PNG de 1 pixel.
const doc = await PDFDocument.create(); doc.addPage([300, 200]).drawText('Anexo ficticio de teste', { x: 20, y: 100 });
const ANEXO_PDF = { name: 'comprovante-ficticio.pdf', mimeType: 'application/pdf', buffer: Buffer.from(await doc.save()) };
const ANEXO_PNG = { name: 'foto-ficticia.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64') };

const campos = async (pg, o) => { for (const [id, v] of Object.entries(o)) { const el = pg.locator('#' + id); if ((await el.getAttribute('type')) === 'checkbox') { if (v) await el.check(); } else if ((await el.evaluate((e) => e.tagName)) === 'SELECT') await el.selectOption(v); else await el.fill(v); } };

const cenarios = {
  'requerimento-geral': async (pg) => {
    await pg.check('input[name=tipo][value=geral]');
    await campos(pg, { nome: 'Maria de Teste Silva', matric: '20260001', nivel: 'M', orient: 'João Orientador Exemplo', email: 'maria@exemplo.invalid', fone: '(68) 99999-0000', docdata: '2027-02-10', objeto: 'Solicitação fictícia de teste', just: 'Justificativa fictícia para teste do gerador de documentos.' });
  },
};
const paginaDe = { 'requerimento-geral': 'requerimentos', 'requerimento-trancamento': 'requerimentos' };

const BASE = { nome: 'Maria de Teste Silva', matric: '20260001', orient: 'João Orientador Exemplo', docdata: '2027-02-10' };
Object.assign(cenarios, {
  'requerimento-trancamento': async (pg) => {
    await pg.check('input[name=tipo][value=tranc]');
    await campos(pg, { ...BASE, nivel: 'M', email: 'maria@exemplo.invalid', fone: '(68) 99999-0000', tIng: '2026-03-02', tIni: '2027-03-01', just: 'Justificativa fictícia para teste do gerador de documentos.' });
    await pg.check('#ciT'); await pg.check('#chkOri');
  },
  'requerimento-desistencia': async (pg) => {
    await pg.check('input[name=tipo][value=desist]');
    await campos(pg, { ...BASE, nivel: 'D', email: 'maria@exemplo.invalid', fone: '(68) 99999-0000', just: 'Justificativa fictícia para teste do gerador de documentos.' });
    await pg.check('#ciD'); await pg.check('#chkOri');
  },
  'requerimento-disciplina': async (pg) => {
    await pg.check('input[name=tipo][value=disc]');
    await campos(pg, { ...BASE, nivel: 'M', email: 'maria@exemplo.invalid', fone: '(68) 99999-0000', dNome: 'Disciplina Fictícia', dSem: '2027.1', dIni: '2027-03-01', dFim: '2027-07-01', just: 'Justificativa fictícia para teste do gerador de documentos.' });
    if (await pg.locator('#chkOri').isVisible()) await pg.check('#chkOri');
  },
  'pedido-acc': async (pg, { ANEXO_PDF }) => {
    await pg.check('input[name=nivel][value=M]');
    await campos(pg, { nome: BASE.nome, orient: BASE.orient, ingresso: '2026-03-02', docdata: BASE.docdata });
    await pg.click('#btnAdd');
    await pg.fill('#fDesc', 'Atividade fictícia de teste'); await pg.fill('#fData', '2026-10-05');
    await pg.setInputFiles('#dFile', ANEXO_PDF);
    await pg.waitForFunction(() => !/Lendo/.test(document.getElementById('dMsg').textContent), null, { timeout: 15000 });
    await pg.click('#dSalvar');
  },
  'pedido-prorrogacao': async (pg) => {
    await pg.check('input[name=nivel][value=M]');
    await campos(pg, { nome: BASE.nome, matric: BASE.matric, orient: BASE.orient, ingresso: '2025-03-03', docdata: BASE.docdata, just: 'Justificativa fictícia para teste do gerador de documentos.' });
    await pg.check('#chkD'); await pg.fill('#novoD', '2027-09-30');
    for (const d of await pg.locator('#crono input[data-f=data]').all()) await d.fill('2027-06-30');
    await pg.check('#chkOri');
  },
  'aproveitamento-creditos': async (pg) => {
    await pg.check('input[name=nivel][value=M]');
    await campos(pg, { nome: BASE.nome, matric: BASE.matric, orient: BASE.orient, docdata: BASE.docdata, email: 'maria@exemplo.invalid', fone: '(68) 99999-0000', progOrig: 'Programa Fictício', inst: 'Instituição Fictícia' });
    if ((await pg.locator('.par').count()) === 0) await pg.click('#btnAddPar');
    const li = pg.locator('.par').first();
    const k = (n) => li.locator('[data-k=' + n + ']');
    await k('oNome').fill('Disciplina de Origem Fictícia'); await k('dNome').fill('Disciplina Destino Fictícia');
    for (const [n, v] of [['oCr', '3'], ['oCh', '45'], ['dCr', '3'], ['dCh', '45']]) await k(n).fill(v);
    const conc = k('conc'); if ((await conc.evaluate((e) => e.tagName)) === 'SELECT') await conc.selectOption({ index: 1 }); else await conc.fill('A');
    await k('oData').fill('2025-12-15');
    await pg.check('#chkOri');
  },
});
const paginaDe2 = { 'requerimento-trancamento': 'requerimentos', 'requerimento-desistencia': 'requerimentos', 'requerimento-disciplina': 'requerimentos', 'pedido-acc': 'pedido-acc', 'pedido-prorrogacao': 'pedido-prorrogacao', 'aproveitamento-creditos': 'requerimento-aproveitamento-creditos' };
Object.assign(paginaDe, paginaDe2);

const { srv, url } = await servir(pasta);
const nav = await chromium.launch();
let falhas = 0;
for (const [nome, preencher] of Object.entries(cenarios)) {
  if (so && so !== nome) continue;
  const ctx = await nav.newContext({ viewport: { width: 1280, height: 900 }, locale: 'pt-BR', timezoneId: 'America/Rio_Branco', acceptDownloads: true });
  const pg = await ctx.newPage();
  const erros = [];
  pg.on('pageerror', (e) => erros.push(e.message));
  await pg.goto(`${url}/${paginaDe[nome]}.html`);
  await preencher(pg, { ANEXO_PDF, ANEXO_PNG });
  await pg.click('#btnGerar');
  const ok = await pg.waitForFunction(() => { const a = document.getElementById('btnBaixar'); return a && a.href && a.href.startsWith('blob:'); }, null, { timeout: 30000 }).then(() => true).catch(() => false);
  if (!ok) { falhas++; const inv = await pg.evaluate(() => [...document.querySelectorAll('.inv')].map((e) => e.id || e.name || e.getAttribute('data-k'))); console.log(`FALHOU ${nome} [inválidos: ${inv.join(',')}]: ${(await pg.locator('#resumoErro').textContent().catch(() => '')) || ''} ${erros.join(' | ')}`); await ctx.close(); continue; }
  const b64 = await pg.evaluate(async () => { const r = await fetch(document.getElementById('btnBaixar').href); const b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); });
  const buf = Buffer.from(b64, 'base64');
  fs.writeFileSync(path.join(saida, `${nome}.pdf`), buf);
  const pdf = await PDFDocument.load(buf);
  console.log(`OK ${nome}: ${pdf.getPageCount()} páginas, ${buf.length} bytes, erros de página: ${erros.length}`);
  await ctx.close();
}
await nav.close();
srv.close();
process.exit(falhas ? 1 : 0);

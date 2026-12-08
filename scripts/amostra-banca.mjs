// Uso: node scripts/amostra-banca.mjs <pasta-do-site> <pasta-de-saida>
// Preenche o gerador de banca com dados FICTÍCIOS fixos e salva o documento gerado (HTML e PDF).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { servir } from './servidor.mjs';

const [pasta, saida] = process.argv.slice(2);
fs.mkdirSync(saida, { recursive: true });

// CPFs fictícios com dígitos verificadores válidos, gerados a partir de 9 dígitos arbitrários.
function cpf(base) {
  const d = base.split('').map(Number);
  for (let t = 9; t <= 10; t++) {
    const s = d.reduce((a, x, i) => a + x * (t + 1 - i), 0);
    d.push(((s * 10) % 11) % 10);
  }
  return d.join('');
}

const cenarios = [
  { id: 'doutorado-defesa', etapa: 'def', nivel: 'D', dispensa: true },
  { id: 'mestrado-prequalificacao', etapa: 'pre', nivel: 'M' },
  { id: 'mestrado-qualificacao', etapa: 'qual', nivel: 'M' },
];

const { srv, url } = await servir(pasta);
const nav = await chromium.launch();
for (const c of cenarios) {
  const ctx = await nav.newContext({ viewport: { width: 1280, height: 900 }, locale: 'pt-BR', timezoneId: 'America/Rio_Branco' });
  const pg = await ctx.newPage();
  const erros = [];
  pg.on('pageerror', (e) => erros.push(e.message));
  await pg.goto(`${url}/solicitacao-de-banca.html`);
  await pg.check(`input[name=etapa][value=${c.etapa}]`);
  await pg.check(`input[name=nivel][value=${c.nivel}]`);
  await pg.fill('#area', 'Área Fictícia de Teste');
  await pg.fill('#linha', 'Linha Fictícia de Teste');
  await pg.fill('#aluno', 'Maria de Teste Silva');
  await pg.fill('#orient', 'João Orientador Exemplo');
  await pg.fill('#titulo', 'Título fictício para teste do gerador de documentos');
  await pg.fill('#dia', '2027-03-15');
  await pg.fill('#hora', '14:30');
  await pg.fill('#local', 'Sala de reuniões fictícia');
  const n = await pg.locator('.membro').count();
  for (let i = 0; i < n; i++) {
    await pg.fill(`#m${i}n`, `Membro Fictício Número ${i + 1} Souza`);
    await pg.fill(`#m${i}i`, i === 0 ? 'UFAC' : `INST${i}`);
    if (i > 0) await pg.selectOption(`#m${i}v`, 'E');
    await pg.fill(`#m${i}c`, cpf(String(123456780 + i * 11).padStart(9, '0')));
    await pg.fill(`#m${i}t`, `68999${String(10000 + i).slice(-4)}${i}`.slice(0, 11));
    await pg.fill(`#m${i}e`, `membro${i + 1}@exemplo.invalid`);
  }
  if (c.dispensa) { await pg.check('#dispMem'); await pg.fill('#dispTxt', 'Justificativa fictícia de teste.'); }
  await pg.fill('#docdata', '2027-02-10');
  await pg.click('button[type=submit]');
  await pg.waitForSelector('#doc table', { timeout: 5000 }).catch(() => {});
  const html = await pg.evaluate(() => (document.querySelector('#doc') || {}).innerHTML || '');
  fs.writeFileSync(path.join(saida, `banca-${c.id}.html`), html);
  await pg.pdf({ path: path.join(saida, `banca-${c.id}.pdf`), format: 'A4', printBackground: true });
  console.log(`${c.id}: documento ${html.length} caracteres, ${n} membros, erros de página: ${erros.length}${erros.length ? ' ' + erros[0] : ''}`);
  await ctx.close();
}
await nav.close();
srv.close();

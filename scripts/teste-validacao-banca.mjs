// Uso: node scripts/teste-validacao-banca.mjs <pasta-do-site>
// Testa a validação de CPF e telefone do gerador de banca com dados FICTÍCIOS.
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';

const { srv, url } = await servir(process.argv[2]);
const nav = await chromium.launch();
let falhas = 0;
const CPF_OK = '52998224725';

async function prepara() {
  const pg = await nav.newPage({ viewport: { width: 1280, height: 900 } });
  await pg.goto(`${url}/solicitacao-de-banca.html`);
  await pg.check('input[name=etapa][value=pre]'); await pg.check('input[name=nivel][value=M]');
  for (const [id, v] of Object.entries({ area: 'A', linha: 'L', aluno: 'Maria Teste', orient: 'João Teste', titulo: 'Título', dia: '2027-03-15', hora: '14:30', local: 'Sala', docdata: '2027-02-10' })) await pg.fill('#' + id, v);
  const n = await pg.locator('.membro').count();
  for (let i = 0; i < n; i++) {
    await pg.fill(`#m${i}n`, `Membro Fictício ${i + 1}`); await pg.fill(`#m${i}i`, 'UFAC'); if (i) await pg.selectOption(`#m${i}v`, 'E');
    await pg.fill(`#m${i}c`, CPF_OK); await pg.fill(`#m${i}t`, '68999990000'); await pg.fill(`#m${i}e`, `m${i}@exemplo.invalid`);
  }
  return pg;
}
const msg = (pg, id) => pg.evaluate((i) => { const e = document.getElementById(i); return e.classList.contains('inv') ? e.nextElementSibling.textContent : null; }, id);
async function caso(nome, campo, valor, esperado, extra) {
  const pg = await prepara();
  if (extra) await extra(pg);
  if (valor !== undefined) await pg.fill(campo, valor);
  await pg.click('button[type=submit]');
  const gerou = await pg.evaluate(() => !!document.querySelector('#doc table'));
  const m = await msg(pg, campo.slice(1));
  const ok = esperado === null ? gerou && m === null : !gerou && m === esperado;
  if (!ok) falhas++;
  console.log(`${ok ? 'OK    ' : 'FALHOU'} ${nome}: ${esperado === null ? 'gera o documento' : `bloqueia com "${m}"`}${ok ? '' : ` (esperado: ${esperado === null ? 'gerar' : '"' + esperado + '"'}; gerou=${gerou}; msg="${m}")`}`);
  await pg.close();
}
await caso('CPF com dígito verificador errado', '#m1c', '52998224726', 'CPF inválido. Confira os números.');
await caso('CPF com todos os dígitos iguais', '#m1c', '11111111111', 'CPF inválido. Confira os números.');
await caso('CPF incompleto', '#m1c', '529982', 'CPF incompleto: informe os 11 números.');
await caso('CPF vazio', '#m1c', '', 'Informe o CPF.');
await caso('CPF válido', '#m1c', CPF_OK, null);
await caso('Telefone curto', '#m1t', '6899', 'Informe o telefone com DDD (10 ou 11 números).');
await caso('Telefone vazio', '#m1t', '', 'Preencha este campo.');
await caso('Telefone fixo com 10 números', '#m1t', '6832261234', null);
await caso('Telefone com +55 e 13 números', '#m1t', '+55 68 99999-0000', null);
const estrangeiro = async (pg) => { await pg.check('#m1c ~ label input, .membro[data-i="1"] input[data-k=semcpf]'); };
await caso('Estrangeiro: telefone com código do país', '#m1t', '+351 912 345 678', null, estrangeiro);
await caso('Estrangeiro: telefone curto', '#m1t', '123', 'Informe o telefone completo, com o código do país.', estrangeiro);
// correção: a mensagem some quando o valor fica válido
{
  const pg = await prepara();
  await pg.fill('#m1c', '529982'); await pg.click('button[type=submit]');
  const antes = await msg(pg, 'm1c'); await pg.fill('#m1c', CPF_OK); const depois = await msg(pg, 'm1c');
  const ok = antes === 'CPF incompleto: informe os 11 números.' && depois === null; if (!ok) falhas++;
  console.log(`${ok ? 'OK    ' : 'FALHOU'} A mensagem some quando o CPF é corrigido (antes: "${antes}", depois: ${depois})`);
  await pg.close();
}
await nav.close(); srv.close();
console.log(falhas ? `\n${falhas} falha(s)` : '\nTodos os casos passaram');
process.exit(falhas ? 1 : 0);

// Etapa única da Fase 2: une os guias de Mestrado e Doutorado e escreve os arquivos de conteúdo em src/content/.
// Entrada: scripts/migracao-unica/extraido/*.json. Saída: src/content/{programa,niveis,guia}/...
import fs from 'node:fs';
import path from 'node:path';
import { unir, ehVar, resolve, eq, VAR } from './lib-unir.mjs';

const M = JSON.parse(fs.readFileSync('scripts/migracao-unica/extraido/mestrado.json', 'utf8'));
const D = JSON.parse(fs.readFileSync('scripts/migracao-unica/extraido/doutorado.json', 'utf8'));
delete M.brutos; delete D.brutos; delete M.outrosFilhosDoMain; delete D.outrosFilhosDoMain;

// ---------- parâmetros de cada nível (valores que aparecem hoje nos guias) ----------
const PARAMS = {
  nivel: ['mestrado', 'doutorado'], Nivel: ['Mestrado', 'Doutorado'], tituloAcademico: ['Mestre', 'Doutor'],
  trabalho: ['dissertação', 'tese'], Trabalho: ['Dissertação', 'Tese'],
  versaoGuia: ['1.2', '1.1'],
  duracaoMinimaMeses: ['12', '36'], duracaoMaximaMeses: ['24', '48'],
  creditosTotal: ['24', '38'], creditosObrigatorias: ['6', '11'], creditosOptativas: ['12', '19'], creditosAcc: ['6', '8'],
  prequalificacaoMeses: ['5', '5'], qualificacaoMeses: ['20', '40'],
  qualificacaoApresentacaoMinutosMin: ['40', '30'],
  defesaTitulares: ['3', '5'], defesaSuplentes: ['1', '2'],
  aproveitamentoMaxCreditos: ['12', '24'], aproveitamentoMaxAnos: ['4', '6'],
  artPrequalificacao: ['55', '60'], artQualificacao: ['56', '61'], artQualificacaoSolicitacao: ['57', '63'], artQualificacaoBanca: ['58', '64'], artQualificacaoReprovacao: ['59', '65'],
  instrucaoNormativaAcc: ['2/2018', '1/2018'],
};
const PROGRAMA = { email: 'ppgciam@ufac.br', documentos: 'https://www3.ufac.br/ppg/ppgciam/documentos', portal: 'https://www3.ufac.br/ppg/ppgciam/' };

// ---------- 1) une os níveis ----------
const U = unir(M, D);

// ---------- 2) troca diferenças simples por {{parâmetro}} ----------
const tok = (s) => s.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]/gu) || [];
function modelo(a, b) {
  const A = tok(a), B = tok(b), n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = '';
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { out += A[i]; i++; j++; continue; }
    const sa = [], sb = [];
    while ((i < n || j < m) && !(i < n && j < m && A[i] === B[j])) { if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) sa.push(A[i++]); else sb.push(B[j++]); }
    const [ja, jb] = [sa.join(''), sb.join('')];
    const p = Object.entries(PARAMS).find(([, v]) => v[0] === ja && v[1] === jb);
    if (!p) return null;
    out += `{{${p[0]}}}`;
  }
  return out;
}
let nTok = 0, nVar = 0;
function anda(x, pai, k) {
  if (ehVar(x)) {
    if (typeof x.mestrado === 'string' && typeof x.doutorado === 'string') { const t = modelo(x.mestrado, x.doutorado); if (t) { pai[k] = t; nTok++; return; } }
    nVar++; return;
  }
  if (Array.isArray(x)) x.forEach((y, i) => anda(y, x, i));
  else if (x && typeof x === 'object') for (const kk of Object.keys(x)) anda(x[kk], x, kk);
}
const RAIZ = { r: U }; anda(U, RAIZ, 'r');

// ---------- 3) contatos e endereços do Programa viram {{programa.*}} ----------
function troca(x) {
  if (typeof x === 'string') return x.split(PROGRAMA.documentos).join('{{programa.documentos}}').split(PROGRAMA.portal).join('{{programa.portal}}').split(PROGRAMA.email).join('{{programa.email}}');
  if (Array.isArray(x)) return x.map(troca);
  if (x && typeof x === 'object') { const o = {}; for (const k of Object.keys(x)) o[k] = troca(x[k]); return o; }
  return x;
}
const G = troca(RAIZ.r);

// ---------- 4) escreve os arquivos ----------
const dir = 'src/content';
const ident = /^[A-Za-z_$][\w$]*$/;
function ser(x, ind = 0) {
  const pad = '  '.repeat(ind), pad1 = '  '.repeat(ind + 1);
  if (x === null) return 'null';
  if (typeof x === 'string') return JSON.stringify(x);
  if (typeof x !== 'object') return String(x);
  if (Array.isArray(x)) return x.length ? '[\n' + x.map((y) => pad1 + ser(y, ind + 1)).join(',\n') + ',\n' + pad + ']' : '[]';
  const ks = Object.keys(x);
  if (ehVar(x)) return `porNivel({ mestrado: ${ser(x.mestrado, ind + 1)}, doutorado: ${ser(x.doutorado, ind + 1)} })`;
  const chave = (k) => (ident.test(k) ? k : JSON.stringify(k));
  return '{\n' + ks.map((k) => `${pad1}${chave(k)}: ${ser(x[k], ind + 1)}`).join(',\n') + ',\n' + pad + '}';
}
const escreve = (arq, cab, corpo, usaPorNivel) => {
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  let rel = path.relative(path.dirname(arq), 'src/content/por-nivel.js').split(path.sep).join('/'); if (!rel.startsWith('.')) rel = './' + rel;
  const importa = usaPorNivel ? "import { porNivel } from '" + rel + "';" + String.fromCharCode(10, 10) : '';
  fs.writeFileSync(arq, cab + importa + corpo);
};

// programa
escreve(`${dir}/programa.js`, `// Dados do Programa usados em todo o site. Para mudar um contato, mude aqui.\n// No texto dos guias, escreva {{programa.email}}, {{programa.portal}} ou {{programa.documentos}}.\n`, `export default ${ser({ nome: 'Programa de Pós-Graduação em Ciência Animal na Amazônia', sigla: 'PPGCIAM', ...PROGRAMA })};\n`);
// níveis
for (const [i, nome] of ['mestrado', 'doutorado'].entries()) {
  const o = {}; for (const [k, v] of Object.entries(PARAMS)) o[k] = v[i];
  escreve(`${dir}/niveis/${nome}.js`, `// Números e palavras que mudam de um nível para o outro (${nome}).\n// Estes valores entram nos textos dos guias no lugar de {{nome-do-parametro}}.\n// ATENÇÃO: mudou uma regra? Mude aqui e confira se a fonte (artigo da norma) continua correta.\n`, `export default ${ser(o)};\n`);
}
// página
const pag = { titulo: G.titulo, descricao: G.descricao, h1: G.h1, apresentacao: G.apresentacao, emblema: G.emblema, avisoTexto: G.avisoTexto, atualizacao: G.atualizacao, versao: G.versao };
escreve(`${dir}/guia/pagina.js`, `// Título, cabeçalho e aviso de "material informativo" dos guias.\n`, `export default ${ser(pag)};\n`, true);
escreve(`${dir}/guia/indice.js`, `// Cartões do índice "O que você quer fazer?" (cada cartão leva a uma seção ou a um endereço).\n`, `export default ${ser(G.cartoes)};\n`, true);
escreve(`${dir}/guia/duvidas.js`, `// Bloco "Dúvidas rápidas" no fim do guia.\n`, `export default ${ser(G.perguntas)};\n`, true);
escreve(`${dir}/guia/rodape.js`, `// Rodapé: lista de documentos consultados e contato.\n`, `export default ${ser(G.rodape)};\n`, true);
const ordem = [];
G.secoes.forEach((s, i) => {
  const n = String(i + 1).padStart(2, '0'), arq = `${n}-${s.id}.js`; ordem.push(arq);
  const { aria, ...resto } = s; const o = { conferido_em: '17/11/2026', ...resto };
  escreve(`${dir}/guia/secoes/${arq}`, `// Seção "${s.id}" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).\n// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).\n`, `export default ${ser(o)};\n`, true);
});
const imp = ordem.map((a, i) => `import s${i + 1} from './secoes/${a}';`).join('\n');
fs.writeFileSync(`${dir}/guia/secoes.js`, `// Ordem das seções no guia. Para mudar a ordem, mude a lista abaixo.\n${imp}\n\nexport default [${ordem.map((_, i) => 's' + (i + 1)).join(', ')}];\n`);
console.log('modelos {{...}} aplicados:', nTok, '| variantes de texto restantes:', nVar);

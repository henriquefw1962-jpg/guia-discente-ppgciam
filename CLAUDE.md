# CLAUDE.md

Site estático (Vite MPA, JavaScript puro) do PPGCIAM/Ufac. O mantenedor é secretário, não programador: responda em português do Brasil, linguagem simples, explique antes de fazer e dê os comandos.

## Regras que não mudam
- **Não invente** regra, prazo, artigo, número, nome ou contato. Na dúvida, escreva `[CONFERIR: ...]` e pergunte. Não "corrija" regra por conta própria: aponte a divergência.
- **Não altere o texto dos documentos gerados** (banca, ACC, prorrogação, aproveitamento, requerimentos) sem aprovação.
- **LGPD:** sem servidor, sem analytics, sem guardar CPF, nome ou e-mail (localStorage, cookies, logs). Nunca ponha dados reais de discentes ou docentes no repositório, em exemplos ou testes (use dados fictícios).
- Sem redesign sem aprovação; mudança visual só como proposta com capturas de antes e depois.
- Sem dependência nova sem justificativa de uma linha. Nada de React, Vue etc. sem aprovação.
- Não apague `legado/` nem `referencias/`.
- A **Resolução CONSU 308/2026** (Regimento Geral da Pós, em `referencias/`) está vigente e **revogou a CONSU 50/2009**. Ela conflita com várias regras do site: ver `docs/efeitos-resolucao-308.md`. Não altere regra por causa dela sem aprovação da Secretaria.
- A Normativa 01/2026 **vigente** (com memória de banca) não está em `referencias/`: o .docx de lá é versão anterior. Não use esse .docx para mudar regras.

## Onde fica cada coisa
- Textos e regras: `src/content/` (`niveis/` tem os números de Mestrado e Doutorado; `guia/secoes/` o texto; `guia/calculadora.js` as regras de prazo, cada uma com `fonte`; `programa.js` e-mail e portal). Marcação: `{{parametro}}`, `{{programa.email}}`, `**negrito**`, `{art:..}`.
- Contas e validações: `src/lib/prazos.js`, `src/lib/validacao.js` (puras, com testes em `tests/`).
- Páginas e geradores: `src/pages/`. Plugin que monta os guias: `src/build/conteudo-plugin.js`.
- `scripts/migracao-unica/`: uso único, **não rode de novo**.

## Antes de dizer que está pronto
Rode `npm run verificar` (build, testes, links, fumaça) e mostre o resultado. Ao mexer em cálculo de datas, mostre a conta passo a passo de pelo menos 3 casos e peça conferência. Confira em 390 px e 1280 px, sem rolagem horizontal. Mudou gerador de PDF ou de banca? Compare com o original usando `scripts/amostra-*.mjs` e `scripts/comparar-*.mjs`.

## Git
Commits pequenos, em português. Trabalhe na branch `reorganizacao-vite`. Termine as mensagens com a linha `Co-Authored-By` do assistente em uso.

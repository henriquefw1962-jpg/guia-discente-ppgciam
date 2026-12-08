# Como atualizar o site (passo a passo, sem jargão)

Este guia mostra como mudar uma **regra**, um **prazo** ou um **contato** nos Guias do Discente.
Você não precisa saber programar: basta abrir um arquivo de texto, trocar o que está entre aspas e salvar.

> **Antes de começar:** os textos dos documentos gerados (solicitação de banca, ACC, prorrogação, aproveitamento e requerimentos) **não** ficam nestes arquivos e **não devem ser alterados sem aprovação**. Eles estão em `src/pages/*.js`. Veja a seção 6.

## 1. Onde fica cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| E-mail, endereço do portal, endereço da página de documentos | `src/content/programa.js` |
| Número de créditos, duração do curso, prazo da qualificação, número dos artigos (por nível) | `src/content/niveis/mestrado.js` e `src/content/niveis/doutorado.js` |
| Prazos da **calculadora** (60, 15, 30 e 45 dias, meses da defesa) | `src/content/guia/calculadora.js` |
| Texto de uma seção do guia (pré-qualificação, ACC, defesa, trancamento...) | `src/content/guia/secoes/` (um arquivo por seção) |
| Cartões do índice "O que você quer fazer?" | `src/content/guia/indice.js` |
| Aviso de "Material informativo" e data de "Última atualização" | `src/content/guia/pagina.js` |
| Perguntas rápidas no fim do guia | `src/content/guia/duvidas.js` |
| Lista de "Documentos consultados" | `src/content/guia/rodape.js` |

Os arquivos de seção são numerados na ordem em que aparecem: `01-visao.js`, `03-prequalificacao.js`, `05-acc.js` e assim por diante.

## 2. Como mudar um contato

1. Abra `src/content/programa.js`.
2. Troque o valor entre aspas. Exemplo: `email: "ppgciam@ufac.br"` passa a ser `email: "novo@ufac.br"`.
3. Salve. O novo e-mail aparece em todas as páginas, porque elas leem este arquivo.

## 3. Como mudar um prazo ou um número de crédito

- **Número que aparece nos dois guias, mas com valor diferente em cada um** (por exemplo, 24 créditos no mestrado e 38 no doutorado): abra `src/content/niveis/mestrado.js` (ou `doutorado.js`) e troque o valor. Exemplo: `creditosTotal: "24"`.
- **Prazo da calculadora** (por exemplo, "60 dias antes"): abra `src/content/guia/calculadora.js` e troque o número.
- **Sempre** confira se a `fonte` da regra continua certa (veja a seção 5).

Depois de mudar, **abra o guia e teste a calculadora** com uma data conhecida. Se o resultado não for o esperado, volte o valor antigo (seção 7).

## 4. Como mudar o texto de uma regra

1. Abra o arquivo da seção, por exemplo `src/content/guia/secoes/01-visao.js`.
2. Procure o trecho. Cada regra é assim:

   ```
   {
     texto: "Frequência mínima de **75%** em cada disciplina.",
     fonte: "Art. 40",
   },
   ```
3. Troque só o que está **dentro das aspas**. Não apague as aspas, as vírgulas no fim das linhas nem as chaves `{ }`.
4. Salve.

**Marcas que você pode usar dentro do texto:**

| Para obter | Escreva |
|---|---|
| **negrito** | `**negrito**` |
| *itálico* | `*itálico*` |
| link | `[texto do link](https://endereco.com)` |
| link para outra página do site | `[gerador de banca](solicitacao-de-banca.html)` |
| artigo da norma em destaque | `{art:Art. 55}` |
| contato do Programa | `{{programa.email}}` |
| número do nível | `{{creditosTotal}}`, `{{trabalho}}` (dissertação ou tese) |

Se o texto precisar de **aspas dentro do texto**, use aspas curvas “assim” (não as retas).

**Quando o texto é diferente no mestrado e no doutorado**, aparece assim:
`porNivel({ mestrado: "texto do mestrado", doutorado: "texto do doutorado" })`. Mude cada lado separadamente.

## 5. Fonte e data de conferência de cada regra

- **`fonte`**: a norma e o artigo em que a regra se baseia (por exemplo `"Art. 40"` ou `"Normativa 01/2026, Art. 4º"`). **Sempre atualize a fonte quando mudar a regra.** Se mudar o texto e não souber a fonte, escreva `[CONFERIR: perguntar à Coordenação]` no lugar e avise a Coordenação.
- **`conferido_em`**: aparece no começo de cada arquivo de seção. É a data em que alguém conferiu a seção com as normas. Hoje está `17/11/2026`, que é a "Última atualização" informada no guia original. Quando você conferir uma seção, troque a data **desse arquivo**.
- A data **"Última atualização"** que aparece na página fica em `src/content/guia/pagina.js` (campo `atualizacao`). Atualize também.

## 6. O que NÃO está nesses arquivos

- **Documentos gerados** (solicitação de banca, ACC, prorrogação, aproveitamento, requerimentos): o texto e as regras de conferência estão em `src/pages/`. Mudanças de redação precisam de aprovação. Os e-mails e endereços que aparecem **dentro** desses documentos também ficam lá.
- **Página "Serviços ao Discente"** e **página inicial**: os textos ficam em `src/pages/servicos.html` e `src/pages/index.html`. Os contatos delas já leem `programa.js`.
- **Aparência (cores, fontes)**: `src/styles/`. Peça ajuda antes de mexer.

## 7. Como ver o resultado e como guardar (ou desfazer) uma mudança

1. Abra o terminal na pasta do projeto e rode: `npm run dev`
2. Abra o endereço que aparecer (normalmente `http://localhost:5173`). A página atualiza sozinha quando você salva um arquivo.
3. Se a página mostrar erro em vermelho ou ficar em branco, quase sempre faltou uma aspa ou uma vírgula no arquivo que você editou. Desfaça a última mudança (passo 6) e tente de novo.
4. Para testar a versão final: `npm run build`. Se terminar com "built in ...", está tudo certo.
5. **Para guardar a mudança** (cria um ponto de volta):
   ```
   git add -A
   git commit -m "Atualiza prazo da qualificação"
   ```
6. **Para desfazer** uma mudança que ainda não foi guardada: `git checkout -- caminho/do/arquivo.js` (troque pelo arquivo que você editou).
7. Para publicar o site, veja a Fase 4 do plano (publicação no GitHub Pages). **Ainda não está configurada.**

## 8. Em caso de dúvida

Não adivinhe uma regra. Escreva `[CONFERIR: ...]` no arquivo, guarde a mudança e pergunte à Coordenação.

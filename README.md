# Guia do Discente e Serviços do PPGCIAM

Site estático do Programa de Pós-Graduação em Ciência Animal na Amazônia (Ufac): guias do discente (Mestrado e Doutorado) e geradores de documentos (banca, ACC, aproveitamento de créditos, prorrogação, requerimentos).

Não há servidor, banco de dados nem coleta de dados. Tudo roda no navegador de quem usa. Nenhum CPF, nome ou e-mail é guardado ou enviado.

## Para quem atualiza o conteúdo

Leia **[COMO_ATUALIZAR.md](COMO_ATUALIZAR.md)**. Ele explica, sem jargão, onde fica cada texto, como ver a mudança no computador e como gravá-la.

## Comandos (precisa do Node instalado)

| Comando | Para que serve |
|---|---|
| `npm install` | Baixa o que o projeto precisa. Só na primeira vez. |
| `npm run dev` | Abre o site no computador e atualiza ao salvar um arquivo. |
| `npm run build` | Gera o site final na pasta `dist/`. |
| `npm test` | Testa as contas de data e as validações de CPF, telefone e e-mail. |
| `npm run links` | Confere se há link interno quebrado em `dist/`. |
| `npm run fumaca` | Abre todas as páginas num navegador de teste e confere o básico. |
| `npm run verificar` | Faz tudo acima, em sequência. Rode antes de publicar. |

Na primeira vez que usar `npm run fumaca`, rode antes `npx playwright install chromium`.

## Onde fica cada coisa

- `src/content/` textos dos guias, regras da calculadora e dados do Programa (e-mail, portal).
- `src/pages/` as páginas e o código de cada gerador.
- `src/lib/` contas de data e validações (as partes testadas).
- `tests/` testes automáticos.
- `legado/` os arquivos originais, mantidos até autorização para apagar.
- `referencias/` normas e documentos de apoio. **O .docx da Normativa aí é versão anterior à vigente.**
- `docs/` decisões e pontos a conferir (`divergencias-fase2.md`).

## Publicação

- Repositório: https://github.com/henriquefw1962-jpg/guia-discente-ppgciam
- Site no ar: https://henriquefw1962-jpg.github.io/guia-discente-ppgciam/

O site é publicado sozinho a cada envio para a branch `main`. O passo a passo abaixo serve para refazer a configuração em outro repositório.

### Como foi configurado

1. Crie o repositório no GitHub e envie este projeto, com a branch `main`.
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A cada envio para `main`, o arquivo `.github/workflows/publicar.yml` roda os testes, gera o site e publica. O endereço aparece em Settings → Pages.
4. Com o endereço em mãos (já preenchido neste projeto), preencha `urlSite` em `src/content/programa.js` (ativa a imagem de pré-visualização ao compartilhar o link) e rode `npm run build` de novo.

Em qualquer envio ou pull request, `.github/workflows/verificar.yml` roda os testes. Um "x" vermelho indica que algo falhou: abra o envio, veja qual passo falhou e me mostre a mensagem.

Os links do site são relativos, então ele funciona em qualquer pasta ou endereço, inclusive `usuario.github.io/nome-do-repositorio/`.

## Pontos em aberto

Estão marcados no código com `[CONFERIR]` e listados em `docs/divergencias-fase2.md`. Os principais: colocar em `referencias/` o texto da Normativa 01/2026 vigente para conferir os artigos citados, e informar o endereço final do site.

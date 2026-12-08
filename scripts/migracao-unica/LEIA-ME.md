# Scripts de uso único (migração)

Estes scripts foram usados **uma vez**, na Fase 1 e na Fase 2, para passar o site antigo (`legado/`) para a estrutura nova.
Ficam aqui só como registro. **Não rode `gerar-conteudo.mjs` de novo**: ele sobrescreve os arquivos de `src/content/` e apagaria edições feitas depois.

- `migrar.mjs`: separou CSS, JavaScript e imagens de cada página (Fase 1).
- `extrair-guia.mjs`: leu os guias antigos e gravou o texto em `extraido/*.json` (Fase 2).
- `gerar-conteudo.mjs` e `lib-unir.mjs`: uniram Mestrado e Doutorado e geraram `src/content/`.
- `extraido/`: texto original dos guias, usado por `npm run conferir-conteudo` para provar que nada se perdeu.

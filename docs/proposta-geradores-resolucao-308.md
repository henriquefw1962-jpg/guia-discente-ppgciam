# Proposta: ajustes nos geradores por causa da Resolução CONSU 308/2026

**Situação:** nenhum item abaixo foi aplicado. Os geradores produzem documentos oficiais, e a regra do projeto é não alterar o texto deles sem aprovação. Cada item mostra o texto de hoje e o texto proposto.

Os guias, a calculadora e a página de serviços já foram ajustados na branch `aplicar-res-308` (também sem publicar).

## 1. Solicitação de banca (`solicitacao-de-banca.js`, linhas 41 e 42, requisitos de Mestrado e Doutorado)

- **Hoje:** "Requerer a defesa via SEI, com no mínimo 30 dias de antecedência da data prevista (art. 68)."
- **Proposto:** "Requerer a defesa via SEI, com no mínimo 45 dias de antecedência da data prevista (Resolução CONSU nº 308/2026, art. 93, § 2º)."

As demais linhas (composição, externos, memória de banca, sessão remota síncrona) não conflitam com a 308. A 308 pede ainda que a versão final do trabalho chegue aos membros 30 dias antes da defesa (art. 93, § 3º). Proposta: acrescentar essa linha aos requisitos. Decisão sua.

## 2. Pedido de prorrogação (`pedido-prorrogacao.js`)

| Onde | Hoje | Proposto |
|---|---|---|
| Quadro "Último dia para este pedido" (linha 50) | "60 dias antes do prazo máximo da defesa (Art. 42, §§ 1º e 2º)" | "30 dias antes do prazo máximo da defesa (Resolução CONSU nº 308/2026, art. 62, § 2º)" |
| Quadro "Antecedência do seu pedido" (linha 52) | "dentro do mínimo de 60 dias" e "menos que os 60 dias exigidos" | "dentro do mínimo de 30 dias" e "menos que os 30 dias exigidos" |
| Alerta (linhas 88 e 89) | "o Regimento prevê pedidos com até 60 dias de antecedência" e "Pedido dentro da antecedência de 60 dias." | Mesmo sentido com 30 dias e citando o art. 62, § 2º. O alerta vale para antecedência menor que 30 |
| Alerta do cronograma (linha 106) | requerimento da defesa com "no mínimo 30 dias" (Art. 68) | "no mínimo 45 dias" (art. 93, § 2º) |
| **Texto do documento** (linha 237) | "nos termos do Art. 42, §§ 1º e 2º, do Regimento Interno do Programa" | "nos termos do Art. 42 do Regimento Interno do Programa e do Art. 62 da Resolução CONSU nº 308/2026" |
| **Texto do documento** (linha 338) | "o Regimento prevê, no mínimo, 60 dias (Art. 42, §§ 1º e 2º)" | "a Resolução CONSU nº 308/2026 prevê, no mínimo, 30 dias (Art. 62, § 2º)" |

Também a conferir: se o gerador limita o período pedido a 6 meses (Art. 62, § 1º). Não li essa parte do código. [CONFERIR]

## 3. Requerimentos (`requerimentos.html` e `requerimentos.js`)

**Trancamento do curso**

| Onde | Hoje | Proposto |
|---|---|---|
| Caixa de regras (html, linha 64) | "por 6 meses, sem renovação no Mestrado e com uma única renovação ... no Doutorado ... O período de trancamento conta no prazo máximo do curso, salvo licença-maternidade." | "por no máximo 180 dias, sem renovação; não é concedido durante prorrogação do prazo; o trancamento não suspende nem interrompe a contagem do prazo do curso (Res. CONSU nº 308/2026, art. 67)." |
| Caixa de ciência (html, linha 102) | "o período de trancamento conta no prazo máximo do curso, salvo licença-maternidade ... ou continuidade, sob pena de entrar em processo de jubilamento" | "o trancamento não suspende nem interrompe a contagem do prazo ... e ao final devo efetuar a matrícula no prazo do calendário acadêmico, sob pena de abandono e desligamento (art. 67, §§ 2º e 5º)" |
| Caixa "renovação" (checkbox `tRen`) e alertas (js, linhas 90 e 96) | Renovação no Doutorado, erro no Mestrado | Remover: o limite passa a ser 180 dias no total |
| **Texto do documento** (js, linha 285) | "pelo período de 6 (seis) meses, de X a Y" | "pelo período de 180 (cento e oitenta) dias, de X a Y" |
| **Texto do documento** (js, linha 289) | "contabilizado no prazo máximo ... exceto em caso de licença-maternidade ... jubilamento (Art. 36, §§ 1º e 2º)" | Texto da caixa de ciência acima |

Ponto de atenção: hoje o fim do trancamento é calculado como início + 6 meses, o que pode dar 181 a 184 dias. Com a 308, o fim precisa ser calculado em dias. Como contar os 180 dias (com ou sem o dia de início) é decisão sua. [CONFERIR]

**Trancamento de disciplina**

| Onde | Hoje | Proposto |
|---|---|---|
| Caixa de regras (html, linha 74) | "25% do desenvolvimento da disciplina ... permitido uma única vez durante o curso (Res. CONSU nº 50, Art. 28, § 2º)" | "30% da carga horária da disciplina ... em até duas disciplinas (Res. CONSU nº 308/2026, art. 60, § 3º)" |
| Nota de disciplinas intensivas (html, linha 92) | "o prazo pode ser bem mais curto (Res. CONSU nº 50, Art. 28, § 1º)" | Remover: a 308 não trata disso e a CONSU 50 foi revogada. Consultar a Secretaria vale. |
| Alertas (js, linhas 104 e 105) | "Passou de 25%", "só é permitido uma vez" | "Passou de 30%", "só é permitido em até duas disciplinas" |

## 4. Aproveitamento de créditos (`requerimento-aproveitamento-creditos.js`, linha 32)

- **Hoje no gerador:** Mestrado até 12 créditos, Doutorado até **19**. O guia do Doutorado diz **24**. Os dois já divergiam antes da 308.
- **308, art. 79, § 1º:** até 50% dos créditos exigidos **em disciplinas**.
- **Contas possíveis:**
  - Mestrado: o curso exige 24 créditos no total, dos quais 6 de ACC, ou seja, 18 em disciplinas. 50% das disciplinas dá 9. 50% de 24 dá 12.
  - Doutorado: 38 no total, dos quais 8 de ACC, ou seja, 30 em disciplinas (11 obrigatórios e 19 optativos). 50% das disciplinas dá 15. 50% de 38 dá 19.
- **Não alterei nenhum número.** Preciso que a Secretaria diga qual conta o Programa adota. [CONFERIR]

## 5. Itens da 308 sem gerador correspondente

Mudança de nível, frequência mínima de 75% e declaração do uso de IA não têm gerador. São candidatos a seções do guia, a combinar com você.

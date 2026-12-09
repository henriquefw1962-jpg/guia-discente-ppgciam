// Regras usadas pela calculadora de prazos dos guias.
// Cada regra tem o valor e a "fonte" (norma e artigo). Os valores com {{...}} vêm de src/content/niveis/.
export default {
  conferido_em: "17/11/2026",
  regras: {
    prequalificacao: { meses: "{{prequalificacaoMeses}}", fonte: "Art. {{artPrequalificacao}}" },
    qualificacao: { meses: "{{qualificacaoMeses}}", fonte: "Art. {{artQualificacao}}" },
    pedirProrrogacao: { diasAntesDoPrazoMaximo: "30", fonte: "Res. CONSU 308, Art. 62, § 2º" },
    defesaMaxima: { meses: "{{duracaoMaximaMeses}}", fonte: "Art. 42" },
    defesaMinima: { meses: "{{duracaoMinimaMeses}}", fonte: "Art. 41; Res. CONSU 308, Art. 62" },
    bancaQualificacao: { diasAntes: "15", fonte: "Art. {{artQualificacaoBanca}}" },
    requererDefesa: { diasAntes: "45", fonte: "Res. CONSU 308, Art. 93, § 2º" },
    versaoFinal: { diasDepois: "60", fonte: "Res. CONSU 308, Art. 100" },
  },
};

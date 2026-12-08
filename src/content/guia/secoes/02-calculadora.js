// Seção "calculadora" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "calculadora",
  hid: "h-calc",
  quero: "Quero calcular",
  titulo: "os meus prazos",
  resumo: "Digite a data da sua primeira matrícula e veja, em segundos, até quando você precisa fazer cada etapa.",
  blocos: [
    {
      tipo: "base",
      texto: "Como a calculadora conta: os prazos em meses são contados a partir da data de matrícula, no mesmo dia do mês (se o dia não existir no mês final, usa-se o último dia). O período de trancamento conta no prazo; só a licença-maternidade soma, e você a informa no campo próprio. O resultado é uma referência; vale o que o Regimento e o Colegiado decidirem. Base legal: Regimento Interno, Arts. 41, 42, {{artPrequalificacao}}, {{artQualificacao}}, {{artQualificacaoBanca}}, 68 e 73.",
    },
  ],
  calculadora: true,
};

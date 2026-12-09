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
      texto: "Como a calculadora conta: os prazos em meses são contados a partir da data de matrícula, no mesmo dia do mês (se o dia não existir no mês final, usa-se o último dia). O trancamento não suspende o prazo; só a prorrogação garantida por lei (parto, paternidade, adoção etc.) soma, e você a informa no campo ‘Licença ou prorrogação legal’. O resultado é uma referência; vale o que a Resolução CONSU 308/2026, o Regimento e o Colegiado decidirem. Base legal: Resolução CONSU nº 308/2026, Arts. 62, 63, 67, 93 e 100; Regimento Interno, Arts. 41, 42, {{artPrequalificacao}} e {{artQualificacao}}.",
    },
  ],
  calculadora: true,
};

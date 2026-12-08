// Seção "desligamento" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "desligamento",
  hid: "h-des",
  quero: "Quero evitar",
  titulo: "o desligamento",
  resumo: "O Colegiado pode desligar o discente nas situações abaixo. Conhecê-las ajuda a evitar o risco.",
  blocos: [
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Duas **reprovações em disciplinas** ao longo do curso.",
        },
        {
          texto: "**Não efetivar a matrícula** nos termos do Regimento (inclusive a renovação semestral).",
        },
        {
          texto: "**Não fazer a qualificação** no prazo.",
        },
        {
          texto: "**Reprovação na pré-qualificação**.",
        },
        {
          texto: "**Duas reprovações** na qualificação.",
        },
        {
          texto: "**Duas reprovações** na defesa da {{trabalho}} (ou não entregar a nova versão no prazo).",
        },
        {
          texto: "**Ultrapassar o prazo máximo** do curso ({{duracaoMaximaMeses}} meses), sem prorrogação.",
        },
        {
          texto: "**Violar princípios éticos** (plágio, omissão de informações pertinentes ao Programa, fraude e outras condutas que desabonem a conduta acadêmica e científica).",
        },
        {
          texto: "**Causar perdas ou danos** ao patrimônio da Ufac ou de instituições conveniadas.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Se isso acontecer",
    },
    {
      tipo: "lista",
      estilo: "simples",
      itens: [
        {
          texto: "O desligamento é registrado em ata e **comunicado a você pelo SEI**.",
        },
        {
          texto: "Você tem **15 dias corridos**, a partir do comunicado, para apresentar **recurso**. A falta de conhecimento do comunicado e a consequente perda do prazo não são de responsabilidade do Programa.",
        },
        {
          texto: "Quem desiste ou abandona o curso **não tem direito de retorno**: só pode voltar passando em novo processo seletivo, depois de 2 anos do abandono ou do jubilamento.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "dica",
      blocos: [
        {
          tipo: "p",
          texto: "**Dica:** acompanhe o SEI com frequência. É por lá que chegam as comunicações oficiais.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Arts. 43 e {{artPrequalificacao}}, VIII.",
    },
  ],
};

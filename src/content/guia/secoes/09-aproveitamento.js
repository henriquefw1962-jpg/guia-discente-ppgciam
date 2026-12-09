// [CONFERIR: limite de créditos aproveitados. A Res. CONSU 308/2026, Art. 79, § 1º, fala em até 50% dos créditos exigidos em disciplinas; o guia mantém 12 (Mestrado) e 24 (Doutorado). Ver docs/proposta-geradores-resolucao-308.md, item 4]
// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "aproveitamento" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "aproveitamento",
  hid: "h-apr",
  quero: "Quero pedir",
  titulo: "aproveitamento de créditos",
  resumo: "Disciplinas já cursadas em outro mestrado ou doutorado podem ser aproveitadas, até **{{aproveitamentoMaxCreditos}} créditos**, se cumprirem as condições abaixo. Quem decide é o Colegiado.",
  blocos: [
    {
      tipo: "subtitulo",
      texto: "Condições",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Disciplina de **mestrado ou doutorado** (stricto sensu) de programa do Sistema Nacional de Pós-Graduação.",
        },
        {
          texto: "O programa de origem deve ter **conceito CAPES igual ou superior** ao do nosso Programa.",
        },
        {
          texto: "Conclusão há **no máximo {{aproveitamentoMaxAnos}} anos** da data do pedido.",
        },
        {
          texto: "**Carga horária igual ou superior** à da disciplina do Programa.",
        },
        {
          texto: "**Conteúdo programático igual ou superior a 75%** da disciplina do Programa.",
        },
        {
          texto: "Conceito **A ou B** na disciplina cursada (conforme o requerimento do Programa).",
        },
        {
          texto: "Só **disciplinas** podem ser aproveitadas, até **{{aproveitamentoMaxCreditos}} créditos** no {{nivel}}. Atividades complementares não são aproveitadas.",
        },
        {
          texto: "**Não é automático.** O Colegiado analisa se a disciplina é pertinente para a sua formação, a sua linha de pesquisa e a {{trabalho}}, mesmo que o programa de origem tenha conceito igual ou superior.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Documentos",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Histórico escolar ou declaração da coordenação do programa de origem, com **conceito e frequência**.",
        },
        {
          texto: "**Ementa** de cada disciplina, assinada pelo coordenador do programa de origem.",
        },
        {
          texto: "Requerimento de **Aproveitamento de Créditos** do Programa (modelo na [página de documentos do Programa]({{programa.documentos}})), preenchido: disciplina cursada × disciplina do Programa pretendida.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Como pedir",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Reúna os documentos** e peça a anuência do orientador.",
        },
        {
          texto: "**Envie pelo SEI** à Coordenação.",
        },
        {
          texto: "**O Colegiado analisa** e dá o parecer (deferido ou indeferido) para cada disciplina.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "dica",
      blocos: [
        {
          tipo: "p",
          texto: "**Cursou como aluno especial no Programa?** Os créditos de disciplinas em que foi aprovado podem ser aproveitados, e têm validade de **2 anos** para esse fim. {art:Art. 39, §§ 1º e 2º}",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Arts. 7º, III, 39 e 54, §§ 1º e 2º; Normativa Interna PPGCIAM nº 01/2026, Art. 9º, §§ 2º a 4º e 6º.",
    },
  ],
};

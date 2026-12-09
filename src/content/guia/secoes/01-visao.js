// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "visao" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "visao",
  hid: "h-visao",
  quero: "Quero entender",
  titulo: "o {{nivel}} em uma página",
  resumo: porNivel({ mestrado: "O mestrado dura no mínimo 12 e no máximo 24 meses, contados da primeira matrícula. Você precisa de 24 créditos, passar pela pré-qualificação e pela qualificação, ser aprovado em um exame de proficiência, defender a dissertação e entregar a versão final com o comprovante de submissão de um artigo.", doutorado: "O doutorado dura no mínimo 36 e no máximo 48 meses, contados da primeira matrícula. Você precisa de 38 créditos, passar pela pré-qualificação e pela qualificação, ser aprovado em exame de proficiência em língua estrangeira, defender a tese e entregar a versão final com o comprovante de submissão de um artigo." }),
  blocos: [
    {
      tipo: "subtitulo",
      texto: "As etapas, na ordem",
    },
    {
      tipo: "linha",
      itens: [
        {
          titulo: "Matrícula",
          texto: "Começa a contagem dos prazos. Renove a matrícula todo semestre, pelo SEI.",
          fonte: "Arts. 32 a 34",
        },
        {
          prazo: "até 5 meses",
          titulo: "Pré-qualificação",
          texto: "Defesa do pré-projeto. [Ver como fazer](#prequalificacao).",
          fonte: "Art. {{artPrequalificacao}}",
        },
        {
          prazo: "até {{qualificacaoMeses}} meses",
          titulo: "Qualificação",
          texto: "Exame com a banca, depois da pré-qualificação aprovada. [Ver como fazer](#qualificacao).",
          fonte: "Art. {{artQualificacao}}",
        },
        {
          prazo: "{{duracaoMinimaMeses}} a {{duracaoMaximaMeses}} meses",
          titulo: "Defesa da {{trabalho}}",
          texto: "Não é possível defender antes de completar {{duracaoMinimaMeses}} meses de curso. [Ver como fazer](#defesa).",
          fonte: "Arts. 41, 42 e 68 a 72",
        },
        {
          prazo: "até 60 dias após a defesa",
          titulo: "Versão final",
          texto: "Com as correções da banca e o comprovante de submissão do artigo.",
          fonte: "Res. CONSU 308, Art. 100",
        },
        {
          titulo: "Diploma",
          texto: "Processo aberto por você no SEI. [Ver como fazer](#diploma).",
          fonte: "Arts. 74 a 76",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Os {{creditosTotal}} créditos",
    },
    {
      tipo: "tabela",
      empilhada: false,
      legenda: "Composição mínima para concluir o {{nivel}} (Art. 54)",
      colunas: [
        "Tipo",
        "Créditos",
        "O que é",
      ],
      linhas: [
        [
          {
            texto: "Disciplinas obrigatórias",
            cabecalho: true,
          },
          {
            texto: "{{creditosObrigatorias}}",
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Metodologia da Pesquisa e Publicação de Artigos Científicos; Modelos Matemáticos e Estatísticos Aplicados à Pesquisa Científica; Seminários de Pós-graduação (2 créditos cada, conforme a estrutura curricular cadastrada no sistema acadêmico).", doutorado: "Bem-estar e Uso de Animais em Pesquisa (2); Preparação Pedagógica (2); Metodologia da Pesquisa e Publicação de Artigos (2); Seminário de Pós-graduação II (2); Estatística Não Paramétrica e Modelos Lineares Aplicados à Pesquisa (3). Créditos conforme a estrutura curricular cadastrada no sistema acadêmico." }),
          },
        ],
        [
          {
            texto: "Disciplinas optativas",
            cabecalho: true,
          },
          {
            texto: "{{creditosOptativas}}",
            numero: true,
          },
          {
            texto: "Escolhidas com o orientador, entre as ofertadas a cada semestre. O plano de disciplinas é validado pela Coordenação ou pelo Colegiado.",
          },
        ],
        [
          {
            texto: "Atividades complementares (ACC)",
            cabecalho: true,
          },
          {
            texto: "{{creditosAcc}}",
            numero: true,
          },
          {
            texto: "Veja [as atividades que valem](#acc).",
          },
        ],
      ],
    },
    {
      tipo: "p",
      texto: porNivel({ mestrado: "Um crédito corresponde a 15 horas de atividade (Resolução CONSU nº 308/2026, Art. 75, § 1º). Além dos 24 créditos, o sistema acadêmico registra a dissertação como componente curricular (Dissertação I e II).", doutorado: "Um crédito corresponde a 15 horas de atividade (Resolução CONSU nº 308/2026, Art. 75, § 1º). Além dos 38 créditos, o sistema acadêmico registra a tese como componente curricular (Tese I a IV, 12 créditos)." }),
    },
    {
      tipo: "subtitulo",
      texto: "Regras do dia a dia",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Renovar a matrícula **todo semestre**, pelo SEI, com a assinatura do orientador no comprovante.",
          fonte: "Art. 34 e Art. 44, VI",
        },
        {
          texto: "Frequência mínima de **75%** em cada disciplina.",
          fonte: "Art. 40",
        },
        {
          texto: "Para ser aprovado em uma disciplina, o conceito deve ser **Regular (C, de 5,0 a 6,9) ou superior**, além dos 75% de frequência.",
          fonte: "Arts. 48 e 49",
        },
        {
          texto: "Participar do **Seminário Anual** de Acompanhamento Discente, que é obrigatório. [Saiba mais](#seminario).",
          fonte: "Normativa 01/2026, Art. 10",
        },
        {
          texto: "Pedido de revisão de prova: até **72 horas** depois do resultado, pelo SEI, com justificativa.",
          fonte: "Art. 51",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "O que é exigido para receber o título",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Ter todos os **créditos** integralizados.",
        },
        {
          texto: "Ter **aprovação no exame de qualificação**.",
        },
        {
          texto: porNivel({ mestrado: "Ter **aprovação em exame de proficiência** em língua estrangeira (preferencialmente inglês).", doutorado: "Ter **aprovação em exame de proficiência** em língua estrangeira, diferente da utilizada no mestrado." }),
        },
        {
          texto: "Ter a **{{trabalho}} aprovada** pela banca.",
        },
        {
          texto: "Estar em dia com as obrigações na universidade (por exemplo, livros emprestados da biblioteca).",
        },
        {
          texto: "Entregar o **comprovante de submissão do artigo** junto com a versão final, em até 60 dias corridos após a defesa.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno do Programa, Arts. 32 a 34, 40 a 42, 44, 48, 49, 51, 54 e 75; Normativa Interna PPGCIAM nº 01/2026, Arts. 9º e 10; Resolução CONSU nº 308/2026, Arts. 75, § 1º, 92, 93 e 100.",
    },
  ],
};

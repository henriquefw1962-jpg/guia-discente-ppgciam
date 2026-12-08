// Seção "acc" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "acc",
  hid: "h-acc",
  quero: "Quero cumprir",
  titulo: "as atividades complementares (ACC)",
  resumo: "Você precisa de **{{creditosAcc}} créditos** em atividades complementares, feitas **durante o curso**. Sem os {{creditosAcc}} créditos concluídos, **não é possível marcar a defesa**. O Colegiado analisa cada atividade com base nos comprovantes que você apresentar.",
  blocos: [
    {
      tipo: "caixa",
      variante: "atencao",
      blocos: [
        {
          tipo: "p",
          texto: porNivel({ mestrado: "**Importante:** as atividades precisam ter sido desenvolvidas depois do ingresso no curso. Há **dois tipos de atividade obrigatória**, e é preciso cumprir os dois: (a) participar como ouvinte de bancas de defesa (3 participações valem 1 crédito) e (b) fazer o estágio de docência, que corresponde a ministrar disciplina na graduação. Essa é a única exigência quanto aos grupos: os demais créditos, até completar os 6, podem vir de qualquer atividade, dos dois grupos. As atividades optativas não têm limite de créditos, exceto quando a norma o estabelece expressamente (veja a coluna “Limite”).", doutorado: "**Importante:** as atividades precisam ter sido desenvolvidas depois do ingresso no curso. Há **três tipos de atividade obrigatória**, e é preciso cumprir os três: (a) participar como ouvinte de bancas de defesa (3 participações valem 1 crédito); (b) publicar pelo menos um artigo (3 créditos por artigo); e (c) fazer o estágio de docência, que corresponde a ministrar disciplina na graduação. Essa é a única exigência quanto aos grupos: os demais créditos, até completar os 8, podem vir de qualquer atividade, dos dois grupos. Cumprindo o mínimo de cada tipo obrigatório, você já soma 5 créditos (1 + 3 + 1). Os limites de cada atividade estão na coluna “Limite”." }),
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: porNivel({ mestrado: "Grupo 1: atividades obrigatórias (as duas)", doutorado: "Grupo 1: atividades obrigatórias (as três)" }),
    },
    {
      tipo: "tabela",
      empilhada: true,
      legenda: "Atividades do grupo 1",
      colunas: [
        "Atividade",
        "Créditos",
        "Limite",
        "O que apresentar",
      ],
      linhas: [
        [
          {
            texto: "**Ouvinte em bancas de defesa** de mestrado ou doutorado, do Programa ou de fora",
          },
          {
            texto: "1 a cada 3 participações",
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Sem limite", doutorado: "Máximo de 1 crédito nesta modalidade" }),
          },
          {
            texto: "Relatório assinado pelo presidente da banca",
          },
        ],
        [
          {
            texto: porNivel({ mestrado: "**Estágio de docência** (ministrar disciplina na graduação), de no mínimo 30 horas, feito depois do ingresso no mestrado", doutorado: "**Publicação de artigo** em periódico especializado, nacional ou internacional, com Qualis **mínimo B2** (preferencialmente na área de Medicina Veterinária, Web Qualis/Capes), com data de publicação **posterior ao seu ingresso no doutorado**" }),
          },
          {
            texto: porNivel({ mestrado: "1 por estágio", doutorado: "3 por artigo" }),
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Até 2 créditos no total, sem acumular", doutorado: "É obrigatório publicar pelo menos 1 artigo" }),
          },
          {
            texto: porNivel({ mestrado: "Requerimento de estágio (início), Plano de estágio e Relatório do estágio de docência na graduação (ao final). Quem ministra disciplina na graduação depois do ingresso apresenta declaração com o nome da disciplina e a carga horária (30 horas)", doutorado: "Artigo publicado" }),
          },
        ],
        porNivel({ mestrado: null, doutorado: [
            {
              texto: "**Estágio de docência** (ministrar disciplina na graduação), de no mínimo 30 horas, feito depois do ingresso no doutorado",
            },
            {
              texto: "1 por estágio",
              numero: true,
            },
            {
              texto: "Até 2 créditos no total, sem acumular",
            },
            {
              texto: "Requerimento de estágio (início), Plano de estágio e Relatório do estágio de docência na graduação (ao final). Quem ministra disciplina na graduação depois do ingresso apresenta declaração com o nome da disciplina e a carga horária (30 horas)",
            },
          ] }),
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Grupo 2: atividades optativas",
    },
    {
      tipo: "tabela",
      empilhada: true,
      legenda: "Atividades do grupo 2",
      colunas: [
        "Atividade",
        "Créditos",
        "Limite",
        "O que apresentar",
      ],
      linhas: [
        [
          {
            texto: porNivel({ mestrado: "**Apresentar trabalho ou palestrar em evento** (semana acadêmica, congresso, seminário, palestra, conferência, atividade cultural), com trabalho resultante de estudos feitos durante o curso (completo, resumo expandido ou resumo simples)", doutorado: "**Apresentar trabalho ou palestrar em evento** (semana acadêmica, congresso, seminário, palestra, conferência, atividade cultural), como autor, com trabalho resultante de estudos feitos durante o curso (completo, resumo expandido ou resumo simples)" }),
          },
          {
            texto: "1 por evento",
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Sem limite", doutorado: "Até 2 créditos no total" }),
          },
          {
            texto: "Comprovante da participação e do trabalho apresentado",
          },
        ],
        [
          {
            texto: "**Estágio em instituição pública ou privada** para treinamento em técnicas da pesquisa ou para parte das atividades práticas do projeto",
          },
          {
            texto: porNivel({ mestrado: "Até 2 por estágio", doutorado: "Até 1 por estágio" }),
            numero: true,
          },
          {
            texto: "Sem acumular",
          },
          {
            texto: "Plano aprovado e relatório final detalhado, mostrando a contribuição para o projeto",
          },
        ],
        [
          {
            texto: porNivel({ mestrado: "**Artigo publicado ou aceito** em periódico com corpo editorial, como autor, na área de Medicina Veterinária", doutorado: "**Organização de evento** científico ou de extensão" }),
          },
          {
            texto: porNivel({ mestrado: "Qualis A1 ou A2: 4{br}B1: 3{br}B2: 2{br}B3 ou B4: 1", doutorado: "1 por participação" }),
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Sem limite", doutorado: "Até 2 créditos no total" }),
          },
          {
            texto: porNivel({ mestrado: "Artigo publicado ou carta de aceite", doutorado: "Plano aprovado e relatório final detalhado" }),
          },
        ],
        [
          {
            texto: porNivel({ mestrado: "**Organização de evento** científico ou de extensão", doutorado: "**Participação em banca de TCC** (de graduação)" }),
          },
          {
            texto: porNivel({ mestrado: "Até 1 por evento", doutorado: "1 por participação" }),
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "—", doutorado: "Até 2 créditos no total" }),
          },
          {
            texto: porNivel({ mestrado: "Plano aprovado e relatório final", doutorado: "Comprovante da participação" }),
          },
        ],
        [
          {
            texto: porNivel({ mestrado: "**Avaliador de trabalhos** (oral ou banner) em evento de instituição de educação", doutorado: "**Orientação de TCC** (de graduação)" }),
          },
          {
            texto: porNivel({ mestrado: "Até 1", doutorado: "2 por orientação" }),
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Máximo de 1 crédito", doutorado: "Apenas 1 orientação" }),
          },
          {
            texto: porNivel({ mestrado: "Comprovante da atuação", doutorado: "Comprovante da orientação" }),
          },
        ],
        [
          {
            texto: porNivel({ mestrado: "**Projeto de extensão** com, no mínimo, 60 horas por semestre, a pedido do orientador (docente do Programa)", doutorado: "**Avaliador de trabalhos** (oral ou banner) em evento de instituição de educação" }),
          },
          {
            texto: porNivel({ mestrado: "1 por semestre", doutorado: "1 por participação" }),
            numero: true,
          },
          {
            texto: porNivel({ mestrado: "Até 2 créditos", doutorado: "Até 2 créditos no total" }),
          },
          {
            texto: porNivel({ mestrado: "Plano aprovado e relatório final detalhado", doutorado: "Comprovante da atuação" }),
          },
        ],
      ],
    },
    porNivel({ mestrado: {
        tipo: "p",
        texto: "{peq:Os valores de crédito por Qualis seguem a Instrução Normativa nº 02/2018.}",
      }, doutorado: null }),
    {
      tipo: "subtitulo",
      texto: "Como pedir os créditos",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: porNivel({ mestrado: "**Guarde os comprovantes** durante o curso (certificados, relatórios, declarações, cartas de aceite).", doutorado: "**Guarde os comprovantes** durante o curso (certificados, relatórios, declarações, artigo publicado)." }),
        },
        {
          texto: "**Reúna tudo antes de pedir.** O pedido é feito uma única vez, com a comprovação de todas as atividades.",
        },
        {
          texto: "**Abra um processo no SEI**, endereçado ao Programa, solicitando os créditos de atividades complementares, e **anexe todos os comprovantes de uma só vez**. Toda a comprovação precisa estar no mesmo processo: o NURCA não aceita a documentação dividida em mais de um processo.",
        },
        {
          texto: "**O Colegiado analisa** as atividades com base nos comprovantes e atribui os créditos.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "dica",
      blocos: [
        {
          tipo: "p",
          texto: porNivel({ mestrado: "**Dica:** não deixe para a véspera da defesa. Como os 6 créditos são condição para marcar a defesa e o pedido é feito de uma só vez, comece a juntar os comprovantes desde o primeiro semestre e faça o pedido antes de requerer a defesa.", doutorado: "**Dica:** não deixe para a véspera da defesa. Como os 8 créditos são condição para marcar a defesa e o pedido é feito de uma só vez, comece a juntar os comprovantes desde o primeiro semestre, e lembre que o artigo publicado exige tempo de submissão e revisão. Faça o pedido antes de requerer a defesa." }),
        },
      ],
    },
    {
      tipo: "base",
      texto: porNivel({ mestrado: "Base legal: Regimento Interno, Art. 54, § 3º; Instrução Normativa nº 02/2018 do Colegiado (atividades complementares do Mestrado). O envio de todos os comprovantes em um único processo é o procedimento adotado pela Secretaria, por exigência do NURCA. Os modelos de formulário, como o requerimento de estágio de docência, estão na [página de documentos do Programa]({{programa.documentos}}).", doutorado: "Base legal: Regimento Interno, Art. 54, § 3º; Instrução Normativa nº 01/2018 do Colegiado (atividades complementares do Doutorado). O envio de todos os comprovantes em um único processo é o procedimento adotado pela Secretaria, por exigência do NURCA. Os modelos de formulário, como o requerimento de estágio de docência, estão na [página de documentos do Programa]({{programa.documentos}})." }),
    },
  ],
};

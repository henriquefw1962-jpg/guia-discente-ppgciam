// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "qualificacao" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "qualificacao",
  hid: "h-qual",
  quero: "Quero fazer",
  titulo: "o exame de qualificação",
  resumo: "É o exame em que você mostra à banca o andamento do trabalho, com resultados parciais. Só pode ser feito **depois da pré-qualificação aprovada** e em até **{{qualificacaoMeses}} meses** da matrícula.",
  blocos: [
    {
      tipo: "grade",
      blocos: [
        {
          tipo: "caixa",
          variante: "box",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "Requisitos",
            },
            {
              tipo: "lista",
              estilo: "check",
              itens: [
                {
                  texto: "Pré-qualificação **aprovada**.",
                },
                {
                  texto: "Estar dentro dos **{{qualificacaoMeses}} meses** da matrícula (ou do prazo prorrogado pelo Colegiado).",
                },
                {
                  texto: porNivel({ mestrado: "Texto de qualificação pronto: introdução, revisão de literatura, material e métodos e, no mínimo, **resultados parciais** (modelo do Programa).", doutorado: "Texto de qualificação pronto: introdução, revisão de literatura, material e métodos, **resultados parciais** e referências (modelo do Programa)." }),
                },
                {
                  texto: "Banca de **4 doutores**, com a composição aprovada pelo Colegiado.",
                },
              ],
            },
          ],
        },
        {
          tipo: "caixa",
          variante: "box",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "Prazos",
            },
            {
              tipo: "lista",
              estilo: "simples",
              itens: [
                {
                  texto: "Pedir a banca: protocolar a solicitação pelo menos **15 dias antes** da data sugerida para o exame.",
                },
                {
                  texto: "Entregar o texto aos membros da banca (PDF e Word): pelo menos **15 dias antes**.",
                },
                {
                  texto: "Se for reprovado: nova oportunidade, **em no máximo 60 dias** da reprovação.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Quem compõe a banca",
    },
    {
      tipo: "tabela",
      empilhada: false,
      legenda: "Banca de qualificação: 4 doutores (3 titulares e 1 suplente)",
      colunas: [
        "Função",
        "Quem",
      ],
      linhas: [
        [
          {
            texto: "Presidência",
          },
          {
            texto: "Orientador ou coorientador",
          },
        ],
        [
          {
            texto: "Membros titulares externos",
          },
          {
            texto: "2 doutores externos à Ufac e ao Programa, isto é, que não integram o corpo docente do Programa nem têm vínculo funcional com a Ufac",
          },
        ],
        [
          {
            texto: "Suplente",
          },
          {
            texto: "1 doutor",
          },
        ],
      ],
    },
    {
      tipo: "p",
      texto: "Todos os membros, titulares e suplente, precisam ter título de doutor e qualificação compatível com a área do trabalho. Essa exigência vale também para a pré-qualificação e para a defesa. Não é exigido membro interno ao Programa ou à Ufac, e o orientador e o coorientador não contam no mínimo de externos. {art:Normativa 01/2026, Art. 5º e Art. 7º, § 1º}",
    },
    {
      tipo: "caixa",
      variante: "dica",
      blocos: [
        {
          tipo: "p",
          texto: "**Pense já na defesa (memória de banca).** Na defesa, pelo menos 1 titular, que não seja o orientador nem o coorientador, precisa ter participado da sua banca de qualificação. Isso vale também para quem já se qualificou e ainda não defendeu. {art:Normativa 01/2026, Art. 6º}",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Passo a passo",
    },
    {
      tipo: "gerar",
      texto: "Gerar a solicitação de qualificação",
      href: "solicitacao-de-banca.html",
      nota: "O gerador monta o requerimento. O pedido continua sendo feito pelo SEI.",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Combine com o orientador** a data, o horário, o local (ou o link, se for remoto) e os nomes da banca, que deve ter pelo menos 2 titulares externos à Ufac e ao Programa.",
        },
        {
          texto: "**Gere a solicitação de qualificação** no gerador (botão acima). Ele pede: nível, seu nome, orientador, coorientador, título do trabalho, data, horário, local e, para cada membro da banca, o nome completo (sem abreviações), a instituição, a função, o CPF, o telefone e o e-mail. O gerador avisa se a antecedência ou a composição da banca parecerem fora das regras. Salve em PDF; assinam você e o orientador.",
        },
        {
          texto: "**Abra o processo no SEI** e anexe, à Coordenação, o requerimento assinado e o **texto da qualificação**, com pelo menos 15 dias de antecedência da data do exame.",
        },
        {
          texto: "**Entregue o texto à banca** (PDF e Word), também com 15 dias de antecedência.",
        },
        {
          texto: "**Apresente** em sessão pública, presencial ou remota (se remota, ao vivo): de {{qualificacaoApresentacaoMinutosMin}} a 50 minutos de fala. Cada examinador tem 30 minutos para considerações e perguntas.",
        },
        {
          texto: "**Resultado:** a banca se reúne e cada examinador dá o conceito aprovado ou reprovado. A aprovação exige que **todos** aprovem. A ata, assinada por toda a banca, é entregue à Secretaria.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Se não for aprovado",
    },
    {
      tipo: "p",
      texto: "Você tem **mais uma oportunidade**, em no máximo 60 dias a contar da reprovação. Se for reprovado de novo, é desligado do Programa.",
    },
    {
      tipo: "caixa",
      variante: "destaque",
      blocos: [
        {
          tipo: "p",
          texto: "**Atenção:** não fazer a qualificação dentro do prazo também é motivo de desligamento. Se precisar de mais tempo, veja [como pedir prorrogação](#prorrogacao).",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Arts. {{artQualificacao}} a {{artQualificacaoReprovacao}} e 43, III e IV; Normativa Interna PPGCIAM nº 01/2026, Arts. 5º a 7º.",
    },
  ],
};

// Seção "diploma" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "diploma",
  hid: "h-dip",
  quero: "Quero receber",
  titulo: "o meu diploma",
  resumo: "Terminou tudo? Depois que a {{trabalho}} foi aprovada, a versão final foi entregue e o Colegiado homologou a defesa, **você abre um processo no SEI** pedindo o diploma. A Coordenação completa o processo e o envia à Pró-Reitoria de Pós-Graduação, que o encaminha ao NURCA, o setor que emite o diploma.",
  blocos: [
    {
      tipo: "subtitulo",
      texto: "Antes de pedir, confira se está tudo cumprido",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "**Créditos** integralizados, inclusive os {{creditosAcc}} de atividades complementares.",
        },
        {
          texto: "**Qualificação** aprovada.",
        },
        {
          texto: "**Proficiência** em língua estrangeira aprovada.",
        },
        {
          texto: "**{{Trabalho}} aprovada** pela banca, com a ata de defesa assinada por todos os membros.",
        },
        {
          texto: "**Versão final** em PDF entregue pelo SEI, em até 60 dias corridos da defesa, com o **comprovante de submissão do artigo**. Sem ele, não há diploma.",
        },
        {
          texto: "**Ficha catalográfica** da Biblioteca incluída na versão final da {{trabalho}}, que também deve ter todas as assinaturas cabíveis.",
        },
        {
          texto: "**Obrigações em dia** na universidade (livros e equipamentos emprestados, por exemplo).",
        },
        {
          texto: "**Homologação** da {{trabalho}} pelo Colegiado, em reunião. A Coordenação cuida dessa etapa.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Passo a passo",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Você abre o processo no SEI**, como usuário externo, direcionado à Coordenação do curso, e anexa:",
          sub: {
            tipo: "ul",
            estilo: "simples",
            itens: [
              {
                texto: "documento de identidade ou equivalente, se houve atualização depois da matrícula;",
              },
              {
                texto: "comprovante de **nada consta** emitido pela Biblioteca Central da Ufac;",
              },
              {
                texto: "a **versão final da {{trabalho}}**, em PDF, já com **todas as assinaturas cabíveis** e com a **ficha catalográfica** emitida pela Biblioteca.",
              },
            ],
          },
        },
        {
          texto: "**A Coordenação completa o processo** com:",
          depois: "Depois, envia o processo à Pró-Reitoria de Pós-Graduação, que o encaminha ao NURCA.",
          sub: {
            tipo: "ul",
            estilo: "simples",
            itens: [
              {
                texto: "ofício descrevendo a documentação anexada;",
              },
              {
                texto: "histórico escolar integralizado, com notas, conceitos ou créditos lançados e as observações obrigatórias: registro da prova de proficiência, título da {{trabalho}}, área de concentração, nome do orientador, data da defesa, data da qualificação e membros da banca;",
              },
              {
                texto: "ata da defesa, assinada por todos os membros da banca;",
              },
              {
                texto: "ata do Colegiado que homologa a defesa ou a {{trabalho}}.",
              },
            ],
          },
        },
        {
          texto: "**Aguarde a emissão.** O diploma fica disponível em até **60 dias** depois que o processo chega à Coordenadoria de Diplomas e Certificados. Havendo necessidade, o prazo pode ser prorrogado por igual período.",
        },
        {
          texto: "**Retire o diploma** na Coordenadoria de Diplomas e Certificados, com um documento de identificação. Se não puder ir, uma pessoa autorizada pode retirar, levando uma autorização assinada por você e cópia dos documentos de identificação de vocês dois.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "atencao",
      blocos: [
        {
          tipo: "p",
          texto: "**Cuidado:** processos em desacordo com a norma do NURCA são devolvidos. Confira cada documento antes de enviar. O NURCA pode pedir documentos complementares e é **sua responsabilidade** manter seus dados pessoais atualizados no cadastro da universidade.",
        },
      ],
    },
    {
      tipo: "faq",
      pergunta: "Perdi, danifiquei ou fui roubado: como peço a segunda via?",
      blocos: [
        {
          tipo: "p",
          texto: "Abra um processo no SEI (www.ufac.br/sei) com os dados do curso (regular ou de programa de interiorização), o número de matrícula, o campus em que cursou e a data da colação de grau (ainda que aproximada). Anexe:",
        },
        {
          tipo: "lista",
          estilo: "simples",
          itens: [
            {
              texto: "a justificativa do pedido (perda, extravio, roubo etc.) com o **Boletim de Ocorrência** que indique o documento como objeto extraviado;",
            },
            {
              texto: "o comprovante de pagamento da taxa do serviço (peça a GRU por e-mail a diploma.nurca@ufac.br, informando nome completo e CPF);",
            },
            {
              texto: "se possível, cópia do diploma extraviado;",
            },
            {
              texto: "se houve alteração de dados pessoais, o RG atualizado e, no caso de diploma físico, a devolução da primeira via ao NURCA.",
            },
          ],
        },
        {
          tipo: "fonte",
          texto: "IN NURCA 03/2025, Art. 5º",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Arts. 74 a 76; Instrução Normativa NURCA nº 03/2025, Arts. 2º, 3º e 5º a 10. A exigência de assinaturas e de ficha catalográfica na versão final é o procedimento adotado pela Secretaria.",
    },
  ],
};

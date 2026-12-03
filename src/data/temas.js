import fotoSaude from '../assets/historia-saude.png'
import fotoEducacao from '../assets/historia-educacao.png'
import { misoginia } from './misoginia'
import { homofobia } from './homofobia'
import { transfobia } from './transfobia'

const fonteRenda = {
  nome: 'IBGE · PNAD Contínua 2025',
  link: 'https://agenciagov.ebc.com.br/noticias/202611/ibge-desigualdade-racial-ainda-marca-acesso-a-emprego-educacao-e-seguranca',
}

const fonteAnuario = {
  nome: 'Anuário Brasileiro de Segurança Pública 2025 · Tabela 18',
  link: 'https://forumseguranca.org.br/wp-content/uploads/2025/07/anuario-2025.pdf#page=115',
}

const fonteAtlas = {
  nome: 'Ipea e FBSP · Atlas da Violência 2024',
  link: 'https://repositorio.ipea.gov.br/bitstream/11058/14031/3/AtlasViolencia2024_Infografico.pdf',
}

export const temas = {
  racismo: {
    titulo: 'Racismo',
    resumo:
      'O racismo trata pessoas como inferiores por causa de sua raça, cor ou origem étnica. Aparece em atitudes do cotidiano e também em práticas de instituições que limitam o acesso a direitos e oportunidades.',

    abertura: {
      pergunta: 'Quem pode entrar sem ser seguido?',
      cena:
        'Você só queria comprar alguma coisa. Mas, desde que entrou, alguém vigia cada passo seu.',
      contexto:
        'Quando a cor da pele decide quem é visto como suspeito, até uma ida ao mercado pode virar uma situação de constrangimento.',
    },

    explicacao:
      'O racismo pode aparecer como uma ofensa, uma suspeita ou uma oportunidade negada.',

    manifestacoes: [
      {
        titulo: 'No comércio',
        texto:
          'O segurança segue um cliente negro pela loja por causa da cor da pele.',
      },
      {
        titulo: 'No trabalho',
        texto:
          'Uma candidata ouve que só vai conseguir a vaga se alisar o cabelo crespo.',
      },
      {
        titulo: 'Na escola',
        texto: 'Colegas fazem piadas sobre a cor da pele de um aluno.',
      },
      {
        titulo: 'Na saúde',
        texto: 'A equipe minimiza a dor de uma paciente negra por preconceito.',
      },
      {
        titulo: 'Nas redes sociais',
        texto: 'Uma pessoa publica uma foto e recebe comentários racistas.',
      },
      {
        titulo: 'Na moradia',
        texto:
          'Um proprietário se recusa a alugar o imóvel por causa da cor da pele do interessado.',
      },
    ],

    renda: {
      titulo: 'Rendimento médio mensal no trabalho principal · Brasil, 2025',
      valores: [
        { grupo: 'Pessoas brancas', valor: 'R$ 4.425' },
        { grupo: 'Pessoas pretas', valor: 'R$ 2.585' },
        { grupo: 'Pessoas pardas', valor: 'R$ 2.672' },
      ],
      fonte: fonteRenda,
    },

    dado: {
      numero: '+26,3%',
      descricao:
        'de aumento na taxa de registros de racismo por 100 mil habitantes no Brasil entre 2023 e 2024.',
      fonte: fonteAnuario,
    },

    impacto: {
      numero: '76,5%',
      descricao:
        'das vítimas de homicídio no Brasil em 2022 eram pessoas negras.',
      fonte: fonteAtlas,
    },

    direitos: {
      resumo:
        'No Brasil, a Constituição estabelece que o racismo é crime inafiançável e imprescritível.',
      itens: [
        {
          titulo: 'Acesso a espaços e serviços',
          texto:
            'Impedir a entrada em uma loja, recusar atendimento ou negar matrícula por discriminação racial é crime.',
        },
        {
          titulo: 'Igualdade no trabalho',
          texto:
            'A lei pune quem nega emprego ou impede uma promoção por discriminação racial.',
        },
        {
          titulo: 'Proteção contra ofensas racistas',
          texto:
            'Ofender alguém em razão de raça, cor, etnia ou procedência nacional pode configurar injúria racial, que é crime de racismo.',
        },
      ],
      fontes: [
        {
          nome: 'Constituição Federal · Art. 5º, XLII',
          link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5',
        },
        {
          nome: 'Lei nº 7.716/1989',
          link: 'https://www.planalto.gov.br/ccivil_03/leis/l7716compilado.htm',
        },
        {
          nome: 'Lei nº 14.532/2023',
          link: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm',
        },
      ],
    },

    canais: [
      {
        titulo: 'Emergência',
        telefone: '190',
        texto:
          'Se houver risco imediato ou a violência estiver acontecendo, acione a Polícia Militar.',
      },
      {
        titulo: 'Polícia Civil',
        texto:
          'Procure uma delegacia para registrar um boletim de ocorrência e peça uma cópia.',
      },
      {
        titulo: 'Disque Direitos Humanos',
        telefone: '100',
        texto:
          'O Disque 100 é nacional, gratuito e funciona 24 horas. Você pode denunciar de forma anônima.',
      },
      {
        titulo: 'Defensoria Pública',
        texto:
          'Procure a Defensoria do seu estado para saber como receber orientação jurídica gratuita.',
      },
    ],

    orientacoes: [
      'Se for seguro, anote a data, o horário e o local. Guarde os contatos de testemunhas, se tiver.',
      'Guarde mensagens, imagens, vídeos, links e outros registros que possam ajudar na apuração.',
      'Se você presenciou a situação, pergunte como a pessoa quer ser apoiada e ofereça seu contato como testemunha.',
    ],

    historias: [
      {
        titulo: 'Quando o racismo aparece na saúde',
        imagem: fotoSaude,
        imagemAlt: 'Mulher negra conversa com uma profissional de saúde em um consultório.',
        texto:
          'Relatos de mulheres mostram como preconceitos podem levar profissionais a subestimar dores, ignorar queixas e dificultar o acesso a um atendimento digno.',
        fonte: 'Geledés / AzMina',
        link: 'https://www.geledes.org.br/sua-raca-e-resistente-a-dor-mulheres-relatam-racismo-em-atendimentos-medicos/',
      },
      {
        titulo: 'Estudar também pode ser resistir',
        imagem: fotoEducacao,
        imagemAlt: 'Pesquisadora negra sentada com um caderno em uma biblioteca.',
        texto:
          'Uma pesquisadora negra relata ter vivido isolamento na escola. Sua trajetória mostra como representatividade e acesso à educação podem transformar caminhos.',
        fonte: 'CAPES',
        link: 'https://www.gov.br/capes/pt-br/assuntos/noticias/consciencia-negra-bolsistas-da-capes-contam-suas-historias',
      },
    ],

    fontes: [
      fonteRenda,
      fonteAnuario,
      fonteAtlas,
      {
        nome: 'Ministério dos Direitos Humanos e da Cidadania · Disque 100',
        link: 'https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos',
      },
      {
        nome: 'Ministério da Igualdade Racial · Guia de denúncias',
        link: 'https://www.gov.br/igualdaderacial/pt-br/assuntos/guia-denuncias-racismo-religioso/DIGITAL_GUIA_DE_DENNCIAS.pdf',
      },
    ],
  },

  misoginia,

  homofobia,

  transfobia,
   }
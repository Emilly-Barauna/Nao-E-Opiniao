import fotoAbertura from '../assets/homofobia-abertura.png'
import fotoFutebol from '../assets/homofobia-futebol.png'
import fotoEducacao from '../assets/homofobia-educacao.png'

const fonteAtlas = {
  nome: 'Atlas da Violência 2026 · Ipea e FBSP · Tabela 7.1',
  link: 'https://www.gov.br/planejamento/pt-br/assuntos/noticias/2026/maio/atlas-da-violencia-brasil-registrou-42-590-homicidios-em-2024-menor-resultado-da-serie-historica-mas-subnotificacao-preocupa/atlas-violencia-2026-vfinal_21-05.pdf/%40%40display-file/file#page=95',
}

const fonteDisque100 = {
  nome: 'Ministério dos Direitos Humanos e da Cidadania · Disque 100',
  link: 'https://www.gov.br/mdh/pt-br/acesso-a-informacao/disque-100/disque-100',
}

export const homofobia = {
  titulo: 'Homofobia',
  tituloManifestacoes: 'Onde a homofobia aparece',
  textoAjuda: 'Veja a quem recorrer se você sofreu ou presenciou discriminação por orientação sexual.',

  resumo:
    'Homofobia é o preconceito, a hostilidade ou a discriminação por causa da homossexualidade real ou presumida de uma pessoa. Lésbicas e pessoas bissexuais também podem enfrentar formas específicas de preconceito, chamadas lesbofobia e bifobia.',

  abertura: {
    pergunta: 'Quem pode andar de mãos dadas sem pensar duas vezes?',
    cena:
      'Você está na rua com quem ama. Antes de dar a mão, olha ao redor e se pergunta como as pessoas vão reagir.',
    contexto:
      'O medo de receber olhares hostis, insultos ou ameaças pode fazer um gesto simples de afeto virar uma decisão de segurança.',
    imagem: fotoAbertura,
    imagemAlt: 'Cena ilustrativa de dois homens caminhando de mãos dadas na rua.',
  },

  explicacao:
    'A discriminação por orientação sexual pode aparecer em diferentes situações. Veja alguns exemplos ilustrativos.',

  manifestacoes: [
    {
      titulo: 'Na escola',
      texto: 'Colegas excluem um aluno do grupo e usam sua orientação sexual como motivo de piada.',
    },
    {
      titulo: 'No trabalho',
      texto: 'Uma funcionária ouve comentários depreciativos depois de mencionar a namorada.',
    },
    {
      titulo: 'Em família',
      texto: 'Um jovem é ameaçado de ser expulso de casa depois de contar que é gay.',
    },
    {
      titulo: 'Em espaços públicos',
      texto: 'Um casal de mulheres recebe insultos ao andar de mãos dadas.',
    },
    {
      titulo: 'Nos esportes',
      texto: 'Uma torcida usa insultos homofóbicos para humilhar jogadores ou torcedores adversários.',
    },
    {
      titulo: 'Nas redes sociais',
      texto: 'Uma pessoa recebe mensagens de ameaça depois de postar uma foto com alguém do mesmo sexo.',
    },
  ],

  renda: {
    titulo: 'Notificações de violência interpessoal no Sinan · Brasil, 2024',
    valores: [
      { grupo: 'Pessoas gays e lésbicas', valor: '7.378' },
      { grupo: 'Pessoas bissexuais', valor: '2.872' },
    ],
    fonte: fonteAtlas,
  },

  dado: {
    numero: '+5,5%',
    descricao:
      'nas notificações de violência contra pessoas gays, lésbicas e bissexuais entre 2023 e 2024. Os dados do Sinan são preliminares.',
    fonte: fonteAtlas,
  },

  impacto: {
    numero: '10.250',
    descricao:
      'notificações de violência contra pessoas gays, lésbicas e bissexuais em 2024. O total inclui registros sem confirmação de motivação homofóbica ou bifóbica.',
    fonte: fonteAtlas,
  },

  direitos: {
    resumo:
      'No Brasil, decisões do STF e normas do CNJ protegem direitos relacionados à orientação sexual.',

    itens: [
      {
        titulo: 'Proteção contra discriminação',
        texto:
          'Em 2019, o STF decidiu enquadrar condutas homofóbicas e transfóbicas na Lei nº 7.716/1989, até que o Congresso aprove legislação específica.',
      },
      {
        titulo: 'Proteção contra ofensas',
        texto:
          'Em 2023, o STF reconheceu que ofensas motivadas por homofobia ou transfobia podem ser enquadradas como injúria racial.',
      },
      {
        titulo: 'Casamento civil',
        texto:
          'A Resolução nº 175 do CNJ veda a recusa de casamento civil ou de conversão de união estável em casamento entre pessoas do mesmo sexo.',
      },
    ],

    fontes: [
      {
        nome: 'STF · ADO 26',
        link: 'https://portal.stf.jus.br/peticaoInicial/verPeticaoInicial.asp?base=ADO&numProcesso=26',
      },
      {
        nome: 'STF · Decisão sobre injúria racial',
        link: 'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=512663',
      },
      {
        nome: 'CNJ · Resolução nº 175/2013',
        link: 'https://atos.cnj.jus.br/atos/detalhar/1754',
      },
    ],
  },

  canais: [
    {
      titulo: 'Emergência',
      telefone: '190',
      texto: 'Se houver risco imediato, acione a Polícia Militar.',
    },
    {
      titulo: 'Disque Direitos Humanos',
      telefone: '100',
      texto:
        'Canal nacional gratuito que funciona 24 horas e recebe denúncias de violações de direitos humanos, inclusive contra pessoas LGBTQIA+.',
    },
    {
      titulo: 'Polícia Civil',
      texto: 'Uma delegacia pode registrar o boletim de ocorrência.',
    },
    {
      titulo: 'Defensoria Pública',
      texto:
        'Procure a Defensoria do seu estado para saber como receber orientação jurídica gratuita.',
    },
  ],

  orientacoes: [
    'Se for seguro, anote a data, o horário e o local. Guarde mensagens, links, capturas de tela ou contatos de testemunhas que ajudem a registrar o ocorrido.',
    'Se você presenciou a situação, pergunte como a pessoa quer ser apoiada. Preserve a privacidade dela.',
  ],

  historias: [
    {
      titulo: 'Richarlyson fala sobre homofobia no futebol',
      texto:
        'Em entrevista ao podcast Nos Armários dos Vestiários, o ex-jogador falou publicamente sobre ser bissexual e discutiu a discriminação no futebol brasileiro.',
      fonte: 'ge · Nos Armários dos Vestiários',
      link: 'https://ge.globo.com/futebol/noticia/2022/06/24/pelo-direito-de-ser-quem-e.ghtml',
      imagem: fotoFutebol,
      imagemAlt: 'Imagem ilustrativa de um jogador sentado no banco ao lado de um campo.',
    },
    {
      titulo: 'O que lésbicas relatam sobre educação e pertencimento',
      texto:
        'O LesboCenso Nacional reuniu entrevistas com mulheres lésbicas de todos os estados. Entre os temas abordados estão a discriminação e as barreiras em ambientes educacionais.',
      fonte: 'Ministério das Mulheres · LesboCenso Nacional',
      link: 'https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2025/maio/lesbocenso-pesquisa-inedita-mapeia-os-principais-desafios-enfrentados-por-lesbicas-no-brasil-nas-areas-de-violencia-saude-e-educacao',
      imagem: fotoEducacao,
      imagemAlt: 'Imagem ilustrativa de duas estudantes conversando em um corredor universitário.',
    },
  ],

  fontes: [fonteAtlas, fonteDisque100],
}
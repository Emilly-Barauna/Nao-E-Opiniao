import fotoAbertura from '../assets/misoginia-abertura.png'
import fotoFutebol from '../assets/misoginia-futebol.png'
import fotoJogos from '../assets/misoginia-jogos.png'

const fonteRenda = {
  nome: 'IBGE · PNAD Contínua 2024',
  link: 'https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/71016b2eb0a5feb8f7685271b1233db7.pdf#page=13',
}

const fonteCuidados = {
  nome: 'IBGE · PNAD Contínua 2022',
  link: 'https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/9ac298aaf1203418036ae00bf1272e92.pdf#page=15',
}

const fonteLigue180 = {
  nome: 'Ministério das Mulheres · Ligue 180',
  link: 'https://www.gov.br/mulheres/pt-br/assuntos/ligue180',
}

export const misoginia = {
  titulo: 'Misoginia',
    tituloManifestacoes: 'Onde a misoginia aparece',
  textoAjuda: 'Veja onde buscar orientação e apoio em situações de violência contra mulheres.',

  resumo:
    'Misoginia é a hostilidade ou o desprezo contra mulheres e meninas por serem mulheres. Pode aparecer em humilhações, exclusões e atitudes que desvalorizam suas capacidades ou tentam controlar suas escolhas.',

  abertura: {
    pergunta: 'Quem consegue terminar uma frase?',
    cena:
      'Você começa a explicar sua ideia numa reunião. Um colega fala por cima. Minutos depois, ele repete a mesma ideia e recebe o crédito.',
    contexto:
      'Quando a fala das mulheres é interrompida ou desvalorizada de forma recorrente por serem mulheres, isso afeta quem é ouvido, reconhecido e levado a sério.',
    imagem: fotoAbertura,
    imagemAlt:
      'Cena ilustrativa de uma mulher durante uma reunião, diante de um colega que gesticula enquanto fala.',
  },

  explicacao:
    'Estas situações ilustram como a misoginia pode aparecer em diferentes espaços do cotidiano.',

  manifestacoes: [
    {
      titulo: 'No trabalho',
      texto:
        'Uma profissional é descartada para uma promoção porque a chefia acredita que mulheres não sabem liderar.',
    },
    {
      titulo: 'Na escola',
      texto:
        'Uma aluna é ridicularizada ao se interessar por robótica porque colegas dizem que a área é para meninos.',
    },
    {
      titulo: 'Nos esportes',
      texto:
        'Uma jogadora ouve que não deveria estar em campo porque futebol seria coisa de homem.',
    },
    {
      titulo: 'Nos jogos online',
      texto:
        'Uma jogadora recebe insultos quando liga o microfone e os outros participantes percebem que ela é mulher.',
    },
    {
      titulo: 'Nos relacionamentos',
      texto:
        'Um parceiro tenta controlar a roupa, as amizades ou as saídas de uma mulher e reage com humilhações quando ela decide por si.',
    },
    {
      titulo: 'Na política',
      texto:
        'Uma candidata recebe ataques sobre sua aparência e sua vida pessoal por ser mulher.',
    },
  ],

  renda: {
    titulo: 'Rendimento médio mensal de todos os trabalhos · Brasil, 2024',
    valores: [
      { grupo: 'Mulheres', valor: 'R$ 2.778' },
      { grupo: 'Homens', valor: 'R$ 3.533' },
    ],
    fonte: fonteRenda,
  },

  dado: {
    numero: '78,6%',
    descricao:
      'era a proporção do rendimento médio do trabalho das mulheres em relação ao dos homens no Brasil, em 2024.',
    fonte: fonteRenda,
  },

  impacto: {
    numero: '9,6 horas',
    descricao:
      'a mais por semana, em média, foram dedicadas por mulheres a afazeres domésticos e cuidados de pessoas, em comparação com os homens, no Brasil em 2022.',
    fonte: fonteCuidados,
  },

  direitos: {
    resumo:
      'A legislação brasileira prevê proteção contra a discriminação no trabalho e contra a violência doméstica e familiar.',

    itens: [
      {
        titulo: 'Acesso e permanência no emprego',
        texto:
          'A Lei nº 9.029/1995 proíbe práticas discriminatórias por motivo de sexo no acesso ao emprego e na sua manutenção.',
      },
      {
        titulo: 'Igualdade salarial',
        texto:
          'A Lei nº 14.611/2023 prevê igualdade salarial e de critérios de remuneração entre mulheres e homens para trabalho de igual valor ou no exercício da mesma função.',
      },
      {
        titulo: 'Proteção contra violência doméstica e familiar',
        texto:
          'A Lei Maria da Penha prevê medidas de proteção e reconhece formas de violência física, psicológica, sexual, patrimonial e moral no contexto doméstico e familiar.',
      },
    ],

    fontes: [
      {
        nome: 'Lei nº 9.029/1995',
        link: 'https://www.planalto.gov.br/ccivil_03/leis/l9029.htm',
      },
      {
        nome: 'Lei nº 14.611/2023',
        link: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm',
      },
      {
        nome: 'Lei Maria da Penha · Lei nº 11.340/2006',
        link: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm',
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
      titulo: 'Ligue 180',
      telefone: '180',
      texto:
        'Canal gratuito, disponível 24 horas, para orientação, informações sobre a rede de atendimento e encaminhamento de denúncias de violência contra mulheres.',
    },
    {
      titulo: 'Delegacia de Atendimento à Mulher',
      texto:
        'O Ligue 180 pode informar os serviços especializados disponíveis perto de você.',
    },
    {
      titulo: 'Defensoria Pública',
      texto:
        'Procure a Defensoria do seu estado para saber como receber orientação jurídica e acessar serviços de proteção.',
    },
  ],

  orientacoes: [
    'Se for seguro, guarde mensagens, links e capturas de tela que ajudem a registrar o ocorrido.',
    'Em ataques online, você também pode usar as ferramentas de denúncia da plataforma.',
    'Se uma pessoa te contar o que aconteceu, escute e pergunte de que apoio ela precisa.',
  ],

  historias: [
    {
      titulo: 'Mulheres enfrentam preconceito no futebol',
      texto:
        'A Agência Brasil ouviu atletas, narradoras e meninas que estão começando no futebol sobre as barreiras para entrar e permanecer no esporte.',
      fonte: 'Agência Brasil',
      link: 'https://agenciabrasil.ebc.com.br/esportes/noticia/2026-03/mulheres-no-futebol-coragem-e-pol%C3%ADtica-publica-confrontam-preconceito',
      imagem: fotoFutebol,
      imagemAlt: 'Imagem ilustrativa de uma jogadora com uma bola em um campo de futebol.',
    },
    {
      titulo: 'Quando abrir o microfone vira motivo de ataque',
      texto:
        'Jogadoras entrevistadas pelo Folha Vitória relatam insultos e assédio durante partidas online. A reportagem mostra como algumas passam a evitar o microfone ou a interação com outros jogadores.',
      fonte: 'Folha Vitória',
      link: 'https://www.folhavitoria.com.br/games/jogos-online-meninas-sao-alvos-de-ataques-de-misoginia-em-ambiente-virtual/',
      imagem: fotoJogos,
      imagemAlt: 'Imagem ilustrativa de uma mulher com fones ao pescoço diante de um monitor.',
    },
  ],

  fontes: [fonteRenda, fonteCuidados, fonteLigue180],
}
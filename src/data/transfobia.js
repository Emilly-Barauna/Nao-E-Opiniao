import fotoAbertura from '../assets/transfobia-abertura.png'
import fotoEducacao from '../assets/transfobia-educacao.png'
import fotoTrabalho from '../assets/transfobia-trabalho.png'

const fonteAtlas = {
  nome: 'Atlas da Violência 2026 · Ipea e FBSP · Tabela 7.2',
  link: 'https://www.gov.br/planejamento/pt-br/assuntos/noticias/2026/maio/atlas-da-violencia-brasil-registrou-42-590-homicidios-em-2024-menor-resultado-da-serie-historica-mas-subnotificacao-preocupa/atlas-violencia-2026-vfinal_21-05.pdf/%40%40display-file/file#page=97',
}

const fonteDisque100 = {
  nome: 'Ministério dos Direitos Humanos e da Cidadania · Disque 100',
  link: 'https://www.gov.br/mdh/pt-br/acesso-a-informacao/disque-100/disque-100',
}

export const transfobia = {
  titulo: 'Transfobia',
  tituloManifestacoes: 'Onde a transfobia aparece',
  textoAjuda:
    'Veja onde buscar orientação e apoio se você sofreu ou presenciou transfobia.',

  resumo:
    'Transfobia é o preconceito, a hostilidade ou a discriminação contra pessoas trans e travestis por causa de sua identidade ou expressão de gênero.',

  abertura: {
    pergunta: 'Quantas vezes você precisa corrigir o seu nome?',
    cena:
      'Você chega para ser atendida, diz seu nome e entrega o documento. Mesmo depois de você explicar como quer ser chamada, a pessoa no balcão insiste em usar outro nome em voz alta.',
    contexto:
      'Em um atendimento comum, insistir em usar um nome que a pessoa já pediu para evitar pode expô-la e causar constrangimento.',
    imagem: fotoAbertura,
    imagemAlt:
      'Cena ilustrativa de uma mulher com um documento na mão diante de um balcão de atendimento.',
  },

  explicacao:
    'A transfobia pode aparecer em ofensas, exclusões e barreiras de acesso. Veja algumas situações ilustrativas.',

  manifestacoes: [
    {
      titulo: 'Na escola',
      texto:
        'Colegas usam de propósito o nome anterior de um estudante trans para constrangê-lo na frente da turma.',
    },
    {
      titulo: 'No trabalho',
      texto:
        'Uma candidata tem sua entrevista encerrada quando a pessoa recrutadora descobre que ela é trans.',
    },
    {
      titulo: 'Na saúde',
      texto:
        'Durante a consulta, a equipe faz perguntas invasivas sobre o corpo de uma pessoa trans que não têm relação com o motivo do atendimento.',
    },
    {
      titulo: 'No atendimento público',
      texto:
        'Uma atendente se recusa a usar o nome social mesmo depois de a pessoa informar como quer ser chamada.',
    },
    {
      titulo: 'Em família',
      texto:
        'Uma pessoa é ameaçada de ser expulsa de casa depois de contar à família que é trans.',
    },
    {
      titulo: 'Nas redes sociais',
      texto:
        'Uma criadora de conteúdo recebe insultos e ameaças depois de falar sobre ser travesti.',
    },
  ],

  renda: {
    titulo: 'Notificações de violência no Sinan por identidade de gênero · Brasil, 2024',
    valores: [
      { grupo: 'Mulheres trans', valor: '3.594' },
      { grupo: 'Homens trans', valor: '1.299' },
      { grupo: 'Travestis', valor: '682' },
    ],
    fonte: fonteAtlas,
  },

  dado: {
    numero: '+2,6%',
    descricao:
      'nas notificações de violência contra pessoas trans e travestis entre 2023 e 2024. Os dados do Sinan são preliminares.',
    fonte: fonteAtlas,
  },

  impacto: {
    numero: '5.575',
    descricao:
      'notificações de violência contra pessoas trans e travestis em 2024. O total inclui registros sem confirmação de motivação transfóbica.',
    fonte: fonteAtlas,
  },

  direitos: {
    resumo:
      'No Brasil, normas e decisões judiciais protegem o reconhecimento da identidade de gênero e o direito à não discriminação.',

    itens: [
      {
        titulo: 'Uso do nome social',
        texto:
          'O Decreto nº 8.727/2016 prevê o uso do nome social de pessoas trans e travestis na administração pública federal direta, autárquica e fundacional.',
      },
      {
        titulo: 'Alteração do registro civil',
        texto:
          'O STF reconheceu o direito de pessoas trans alterarem o prenome e o gênero no registro civil pela via administrativa ou judicial, sem exigência de cirurgia ou tratamento hormonal.',
      },
      {
        titulo: 'Proteção contra discriminação',
        texto:
          'O STF decidiu enquadrar condutas transfóbicas na Lei nº 7.716/1989 até que o Congresso edite legislação específica.',
      },
    ],

    fontes: [
      {
        nome: 'Decreto nº 8.727/2016 · Nome social',
        link: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8727.htm',
      },
      {
        nome: 'STF · ADI 4275 · Registro civil',
        link: 'https://portal.stf.jus.br/peticaoInicial/verPeticaoInicial.asp?base=ADI&numProcesso=4275',
      },
      {
        nome: 'STF · ADO 26 · Discriminação',
        link: 'https://portal.stf.jus.br/peticaoInicial/verPeticaoInicial.asp?base=ADO&numProcesso=26',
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
        'Canal nacional gratuito e disponível 24 horas para denúncias de violações de direitos humanos, inclusive contra pessoas LGBTQIA+.',
    },
    {
      titulo: 'Polícia Civil',
      texto: 'Procure uma delegacia para registrar um boletim de ocorrência.',
    },
    {
      titulo: 'Defensoria Pública',
      texto:
        'Procure a Defensoria do seu estado para saber como receber orientação jurídica gratuita.',
    },
  ],

  orientacoes: [
    'Se for seguro, anote o horário, a data e o local do ocorrido. Guarde mensagens, capturas de tela ou contatos de testemunhas, se tiver.',
    'Se você presenciou a situação, pergunte como a pessoa quer ser apoiada e preserve a privacidade dela.',
  ],

  historias: [
    {
      titulo: 'O caminho de Flávia Araújo até a graduação',
      texto:
        'Em entrevista à Prefeitura de São Paulo, Flávia Araújo conta como o apoio de um programa de trabalho ajudou a dar continuidade à sua formação em Letras.',
      fonte: 'Prefeitura de São Paulo',
      link: 'https://prefeitura.sp.gov.br/web/direitos_humanos/w/noticias/307853',
      imagem: fotoEducacao,
      imagemAlt: 'Imagem ilustrativa de uma estudante com cadernos no corredor de uma universidade.',
    },
    {
      titulo: 'Brendo Christian e a conquista do emprego formal',
      texto:
        'Em entrevista ao Me Salte, Brendo Christian conta como conseguiu uma vaga de operador de caixa e fala sobre experiências difíceis em empregos anteriores.',
      fonte: 'Correio · Me Salte',
      link: 'https://blogs.correio24horas.com.br/mesalte/brendo-christian-homem-trans-conta-como-saiu-da-informalidade-e-conquistou-emprego-de-carteira-assinada-veja-video/',
      imagem: fotoTrabalho,
      imagemAlt: 'Imagem ilustrativa de um homem conversando com uma orientadora em uma mesa.',
    },
  ],

  fontes: [fonteAtlas, fonteDisque100],
}
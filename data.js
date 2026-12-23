window.CARNAVAL_DATA = (function () {
  const UPDATED_AT = '23/12/2026 14:15';

  const GROUPS = {
  "especial": {
    "nome": "Grupo Especial",
    "curto": "Especial",
    "data": "05 e 06/02/2027"
  },
  "acesso1": {
    "nome": "Grupo de Acesso I",
    "curto": "Acesso I",
    "data": "07/02/2027"
  },
  "acesso2": {
    "nome": "Grupo de Acesso II",
    "curto": "Acesso II",
    "data": "30/01/2027"
  }
};

  const MANUAL_2027 = [
  {
    "id": "bateria",
    "nome": "Bateria",
    "modulo": "musica",
    "resumo": "Avalia sustentação musical, cadência, precisão rítmica, afinação dos instrumentos, bossas e interatividade.",
    "criterios": [
      "Manutenção regular e sustentação da cadência (andamento)",
      "Precisão rítmica e conjugação entre os naipes de instrumentos",
      "Criatividade nas bossas sem perda de ritmo",
      "Afinação geral de surdos, caixas, tamborins e chocalhos"
    ],
    "penalizacoes": {
      "leve": "Pequenos descompassos isolados ou leve oscilação de andamento (-0,1)",
      "media": "Desequilíbrio entre naipes ou erro perceptível em bossa (-0,2)",
      "grave": "Quebra de ritmo sustentada ou desalinhamento com o carro de som (-0,3 a -0,4)"
    },
    "focoEnsaio": "Observar entrada e saída do recuo, casamento com o carro de som e sustentação do andamento.",
    "visibilidadePadrao": "ensaio"
  },
  {
    "id": "samba-enredo",
    "nome": "Samba-Enredo",
    "modulo": "musica",
    "resumo": "Analisa letra e melodia em consonância com o enredo, riqueza poética, fluência melódica e facilidade de canto.",
    "criterios": [
      "Adequação da letra ao enredo e fidelidade à sinopse oficial",
      "Riqueza poética e clareza narrativa",
      "Riqueza melódica e poder de comunicação",
      "Facilidade de canto pela comunidade na avenida"
    ],
    "penalizacoes": {
      "leve": "Pequena imprecisão narrativa ou trecho menos fluente (-0,1)",
      "media": "Desconexão parcial entre letra e desenvolvimento do enredo (-0,2)",
      "grave": "Inadequação grave ao tema ou melodia que trava o canto (-0,3+)"
    },
    "focoEnsaio": "Avaliar o rendimento real do samba na pista do Anhembi e a força dos refrões.",
    "visibilidadePadrao": "ensaio"
  },
  {
    "id": "harmonia",
    "nome": "Harmonia",
    "modulo": "musica",
    "resumo": "Julga a perfeita adaptação e o canto uníssono entre os componentes das alas, a bateria e o carro de som.",
    "criterios": [
      "Canto uniforme e vigoroso de todas as alas do início ao fim",
      "Sincronismo perfeito entre canto, intérpretes e bateria",
      "Domínio completo da letra pelos componentes",
      "Equilíbrio sonoro em todos os setores da pista"
    ],
    "penalizacoes": {
      "leve": "Alas pontuais com canto menos intenso (-0,1)",
      "media": "Descompasso perceptível ou múltiplas alas caladas (-0,2)",
      "grave": "Atravessamento (canto fora do tempo) ou apatia generalizada (-0,3+)"
    },
    "focoEnsaio": "Principal termômetro dos ensaios técnicos: verificar se o canto sustenta longe do carro de som.",
    "visibilidadePadrao": "ensaio"
  },
  {
    "id": "enredo",
    "nome": "Enredo",
    "modulo": "visual",
    "resumo": "Avalia concepção, roteiro e clareza da história apresentada na Avenida, com começo, meio e fim compreensíveis.",
    "criterios": [
      "Clareza narrativa e encadeamento lógico dos setores",
      "Criatividade e pertinência na abordagem do tema",
      "Fidelidade à sinopse e pasta técnica da Liga-SP",
      "Leitura visual imediata da história por alas e alegorias"
    ],
    "penalizacoes": {
      "leve": "Pequena lacuna de transição entre setores (-0,1)",
      "media": "Falta de clareza que dificulta a leitura do tema (-0,2)",
      "grave": "Desconexão estrutural com a pasta técnica (-0,3+)"
    },
    "focoEnsaio": "Avaliar coerência da sinopse, divisão de setores e comunicação da proposta.",
    "visibilidadePadrao": "fontes"
  },
  {
    "id": "alegoria",
    "nome": "Alegoria",
    "modulo": "visual",
    "resumo": "Julga concepção artística, plástica, acabamento e fidelidade à pasta técnica dos carros alegóricos e tripés.",
    "criterios": [
      "Fidelidade ao projeto entregue na pasta técnica",
      "Acabamento (pintura, esculturas, iluminação, ausência de ferragens expostas)",
      "Impacto visual, criatividade e integração ao enredo",
      "Fantasias dos destaques e composições acopladas ao carro"
    ],
    "penalizacoes": {
      "leve": "Pequenos deslizes de acabamento ou iluminação (-0,1)",
      "media": "Elementos ausentes/diferentes da pasta ou falhas em esculturas (-0,2)",
      "grave": "Problemas estruturais severos, falhas em LED ou carro incompleto (-0,3 a -0,4)"
    },
    "focoEnsaio": "Carros alegóricos só são vistos na noite do desfile; antes disso, acompanha-se apenas o histórico do carnavalesco e divulgações de barracão.",
    "visibilidadePadrao": "desfile"
  },
  {
    "id": "fantasia",
    "nome": "Fantasia",
    "modulo": "visual",
    "resumo": "Analisa concepção estética, qualidade de confecção, acabamento, uniformidade e adequação ao enredo.",
    "criterios": [
      "Uniformidade e fidelidade aos protótipos da pasta técnica",
      "Qualidade de materiais, acabamento e leitura em conjunto",
      "Adequação ao enredo e conforto para evolução",
      "Presença completa de adereços de mão, cabeça e calçados"
    ],
    "penalizacoes": {
      "leve": "Peças pontuais faltando ou pequenos defeitos de costura (-0,1)",
      "media": "Falta recorrente de adereços ou divergência do protótipo (-0,2)",
      "grave": "Ala incompleta ou acabamento precário generalizado (-0,3+)"
    },
    "focoEnsaio": "Acompanhar pilotos divulgados pela escola; o acabamento real das alas só se confirma na avenida.",
    "visibilidadePadrao": "desfile"
  },
  {
    "id": "comissao-de-frente",
    "nome": "Comissão de Frente",
    "modulo": "visual",
    "resumo": "Cartão de visitas da escola: avalia plástica artística, coreografia, sincronismo, indumentária e fundamento.",
    "criterios": [
      "Coreografia criativa, sincronizada e integrada ao enredo",
      "Fundamento: saudação ao público e apresentação da escola",
      "Indumentária, maquiagem e elemento cenográfico (tripé)",
      "Impacto e comunicação frente às cabines de julgamento"
    ],
    "penalizacoes": {
      "leve": "Pequeno desalinhamento coreográfico (-0,1)",
      "media": "Falta de sincronismo evidente ou falha em efeito cênico (-0,2)",
      "grave": "Descaracterização do fundamento ou erro grave na cabine (-0,3+)"
    },
    "focoEnsaio": "Nos ensaios técnicos observa-se marcação de tempo e energia; coreografia e figurino oficiais costumam ser guardados para o desfile.",
    "visibilidadePadrao": "desfile"
  },
  {
    "id": "mestre-sala-porta-bandeira",
    "nome": "Mestre-Sala e Porta-Bandeira",
    "modulo": "visual",
    "resumo": "Julga a dança tradicional do casal, elegância, passos clássicos, domínio do pavilhão e indumentária.",
    "criterios": [
      "Dança tradicional com cortesias, giros e proteção ao pavilhão",
      "Sincronismo, cumplicidade, leveza e postura do casal",
      "Domínio do pavilhão (evitando enrolar a bandeira no mastro)",
      "Acabamento e adequação da fantasia típica do casal"
    ],
    "penalizacoes": {
      "leve": "Pequeno deslize de giro ou leve perda de sincronia (-0,1)",
      "media": "Bandeira enrolada por alguns segundos ou desequilíbrio (-0,2)",
      "grave": "Queda, perda do pavilhão ou falha grave na cabine (-0,3+)"
    },
    "focoEnsaio": "Testar o giro contra o vento característico do Anhembi e o tempo de apresentação nas cabines.",
    "visibilidadePadrao": "ensaio"
  },
  {
    "id": "evolucao",
    "nome": "Evolução",
    "modulo": "visual",
    "resumo": "Avalia o deslocamento da escola pela pista, fluidez, compactação, alinhamento, espontaneidade e cronômetro.",
    "criterios": [
      "Fluidez e regularidade sem correrias ou paradas bruscas",
      "Ausência de buracos (clarões entre alas) e embolamentos",
      "Espontaneidade, alegria e dança dos componentes",
      "Cumprimento rigoroso do tempo regulamentar de desfile"
    ],
    "penalizacoes": {
      "leve": "Pequeno espaçamento rapidamente corrigido (-0,1)",
      "media": "Clarão perceptível ou correria/desaceleração evidente (-0,2)",
      "grave": "Buraco grande, embolamento grave ou estouro de tempo (-0,3+)"
    },
    "focoEnsaio": "Essencial nos ensaios técnicos: medir tempo real de pista, passagens de recuo e compactação entre alas.",
    "visibilidadePadrao": "ensaio"
  }
];

  const REHEARSALS = [
  {
    "id": "2026-12-19-1",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "18h25",
    "slug": "unidos-de-santa-barbara",
    "nome": "Unidos de Santa Bárbara",
    "grupo": "acesso2"
  },
  {
    "id": "2026-12-19-2",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "19h20",
    "slug": "x9-paulistana",
    "nome": "X-9 Paulistana",
    "grupo": "acesso1"
  },
  {
    "id": "2026-12-19-3",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "20h15",
    "slug": "unidos-de-sao-lucas",
    "nome": "Unidos de São Lucas",
    "grupo": "acesso2"
  },
  {
    "id": "2026-12-19-4",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "21h10",
    "slug": "unidos-de-vila-maria",
    "nome": "Unidos de Vila Maria",
    "grupo": "acesso1"
  },
  {
    "id": "2026-12-19-5",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "22h10",
    "slug": "nene-de-vila-matilde",
    "nome": "Nenê de Vila Matilde",
    "grupo": "acesso2"
  },
  {
    "id": "2026-12-19-6",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "23h05",
    "slug": "unidos-do-peruche",
    "nome": "Unidos do Peruche",
    "grupo": "acesso2"
  },
  {
    "id": "2026-12-19-7",
    "data": "2026-12-19",
    "dia": "Sábado",
    "horario": "00h00",
    "slug": "brinco-da-marquesa",
    "nome": "Brinco da Marquesa",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-08-1",
    "data": "2027-01-08",
    "dia": "Sexta-feira",
    "horario": "20h30",
    "slug": "imperatriz-da-pauliceia",
    "nome": "Imperatriz da Paulicéia",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-08-2",
    "data": "2027-01-08",
    "dia": "Sexta-feira",
    "horario": "21h30",
    "slug": "mancha-verde",
    "nome": "Mancha Verde",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-08-3",
    "data": "2027-01-08",
    "dia": "Sexta-feira",
    "horario": "22h30",
    "slug": "primeira-da-cidade-lider",
    "nome": "Primeira da Cidade Líder",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-09-1",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "17h30",
    "slug": "dom-bosco-de-itaquera",
    "nome": "Dom Bosco de Itaquera",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-09-2",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "18h35",
    "slug": "colorado-do-bras",
    "nome": "Colorado do Brás",
    "grupo": "especial"
  },
  {
    "id": "2027-01-09-3",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "19h40",
    "slug": "imperio-de-casa-verde",
    "nome": "Império de Casa Verde",
    "grupo": "especial"
  },
  {
    "id": "2027-01-09-4",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "20h45",
    "slug": "mocidade-alegre",
    "nome": "Mocidade Alegre",
    "grupo": "especial"
  },
  {
    "id": "2027-01-09-5",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "21h50",
    "slug": "gavioes-da-fiel",
    "nome": "Gaviões da Fiel",
    "grupo": "especial"
  },
  {
    "id": "2027-01-09-6",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "22h55",
    "slug": "barroca-zona-sul",
    "nome": "Barroca Zona Sul",
    "grupo": "especial"
  },
  {
    "id": "2027-01-09-7",
    "data": "2027-01-09",
    "dia": "Sábado",
    "horario": "00h00",
    "slug": "rosas-de-ouro",
    "nome": "Rosas de Ouro",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-10-1",
    "data": "2027-01-10",
    "dia": "Domingo",
    "horario": "17h30",
    "slug": "aguia-de-ouro",
    "nome": "Águia de Ouro",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-10-2",
    "data": "2027-01-10",
    "dia": "Domingo",
    "horario": "18h35",
    "slug": "academicos-do-tucuruvi",
    "nome": "Acadêmicos do Tucuruvi",
    "grupo": "especial"
  },
  {
    "id": "2027-01-10-3",
    "data": "2027-01-10",
    "dia": "Domingo",
    "horario": "19h40",
    "slug": "vai-vai",
    "nome": "Vai-Vai",
    "grupo": "especial"
  },
  {
    "id": "2027-01-10-4",
    "data": "2027-01-10",
    "dia": "Domingo",
    "horario": "20h45",
    "slug": "independente-tricolor",
    "nome": "Independente Tricolor",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-10-5",
    "data": "2027-01-10",
    "dia": "Domingo",
    "horario": "21h45",
    "slug": "camisa-12",
    "nome": "Camisa 12",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-15-1",
    "data": "2027-01-15",
    "dia": "Sexta-feira",
    "horario": "20h30",
    "slug": "torcida-jovem",
    "nome": "Torcida Jovem",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-15-2",
    "data": "2027-01-15",
    "dia": "Sexta-feira",
    "horario": "21h30",
    "slug": "x9-paulistana",
    "nome": "X-9 Paulistana",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-15-3",
    "data": "2027-01-15",
    "dia": "Sexta-feira",
    "horario": "22h30",
    "slug": "imperador-do-ipiranga",
    "nome": "Imperador do Ipiranga",
    "grupo": "acesso2"
  },
  {
    "id": "2027-01-16-1",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "17h30",
    "slug": "unidos-de-vila-maria",
    "nome": "Unidos de Vila Maria",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-16-2",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "18h30",
    "slug": "independente-tricolor",
    "nome": "Independente Tricolor",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-16-3",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "19h40",
    "slug": "mancha-verde",
    "nome": "Mancha Verde",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-16-4",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "20h45",
    "slug": "estrela-do-terceiro-milenio",
    "nome": "Estrela do Terceiro Milênio",
    "grupo": "especial"
  },
  {
    "id": "2027-01-16-5",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "21h50",
    "slug": "tom-maior",
    "nome": "Tom Maior",
    "grupo": "especial"
  },
  {
    "id": "2027-01-16-6",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "22h55",
    "slug": "rosas-de-ouro",
    "nome": "Rosas de Ouro",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-16-7",
    "data": "2027-01-16",
    "dia": "Sábado",
    "horario": "00h00",
    "slug": "camisa-verde-e-branco",
    "nome": "Camisa Verde e Branco",
    "grupo": "especial"
  },
  {
    "id": "2027-01-17-1",
    "data": "2027-01-17",
    "dia": "Domingo",
    "horario": "17h30",
    "slug": "perola-negra",
    "nome": "Pérola Negra",
    "grupo": "especial"
  },
  {
    "id": "2027-01-17-2",
    "data": "2027-01-17",
    "dia": "Domingo",
    "horario": "18h35",
    "slug": "academicos-do-tatuape",
    "nome": "Acadêmicos do Tatuapé",
    "grupo": "especial"
  },
  {
    "id": "2027-01-17-3",
    "data": "2027-01-17",
    "dia": "Domingo",
    "horario": "19h40",
    "slug": "dragoes-da-real",
    "nome": "Dragões da Real",
    "grupo": "especial"
  },
  {
    "id": "2027-01-17-4",
    "data": "2027-01-17",
    "dia": "Domingo",
    "horario": "20h45",
    "slug": "mocidade-unida-da-mooca",
    "nome": "Mocidade Unida da Mooca",
    "grupo": "especial"
  },
  {
    "id": "2027-01-17-5",
    "data": "2027-01-17",
    "dia": "Domingo",
    "horario": "21h50",
    "slug": "morro-da-casa-verde",
    "nome": "Morro da Casa Verde",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-22-1",
    "data": "2027-01-22",
    "dia": "Sexta-feira",
    "horario": "20h30",
    "slug": "dom-bosco-de-itaquera",
    "nome": "Dom Bosco de Itaquera",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-22-2",
    "data": "2027-01-22",
    "dia": "Sexta-feira",
    "horario": "21h30",
    "slug": "vai-vai",
    "nome": "Vai-Vai",
    "grupo": "especial"
  },
  {
    "id": "2027-01-22-3",
    "data": "2027-01-22",
    "dia": "Sexta-feira",
    "horario": "22h35",
    "slug": "camisa-verde-e-branco",
    "nome": "Camisa Verde e Branco",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-1",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "17h30",
    "slug": "aguia-de-ouro",
    "nome": "Águia de Ouro",
    "grupo": "acesso1"
  },
  {
    "id": "2027-01-23-2",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "18h35",
    "slug": "academicos-do-tucuruvi",
    "nome": "Acadêmicos do Tucuruvi",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-3",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "19h40",
    "slug": "imperio-de-casa-verde",
    "nome": "Império de Casa Verde",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-4",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "20h45",
    "slug": "mocidade-alegre",
    "nome": "Mocidade Alegre",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-5",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "21h50",
    "slug": "gavioes-da-fiel",
    "nome": "Gaviões da Fiel",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-6",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "22h55",
    "slug": "barroca-zona-sul",
    "nome": "Barroca Zona Sul",
    "grupo": "especial"
  },
  {
    "id": "2027-01-23-7",
    "data": "2027-01-23",
    "dia": "Sábado",
    "horario": "00h00",
    "slug": "mocidade-unida-da-mooca",
    "nome": "Mocidade Unida da Mooca",
    "grupo": "especial"
  },
  {
    "id": "2027-01-24-1",
    "data": "2027-01-24",
    "dia": "Domingo",
    "horario": "17h30",
    "slug": "colorado-do-bras",
    "nome": "Colorado do Brás",
    "grupo": "especial"
  },
  {
    "id": "2027-01-24-2",
    "data": "2027-01-24",
    "dia": "Domingo",
    "horario": "18h35",
    "slug": "academicos-do-tatuape",
    "nome": "Acadêmicos do Tatuapé",
    "grupo": "especial"
  },
  {
    "id": "2027-01-24-3",
    "data": "2027-01-24",
    "dia": "Domingo",
    "horario": "19h40",
    "slug": "dragoes-da-real",
    "nome": "Dragões da Real",
    "grupo": "especial"
  },
  {
    "id": "2027-01-24-4",
    "data": "2027-01-24",
    "dia": "Domingo",
    "horario": "20h45",
    "slug": "tom-maior",
    "nome": "Tom Maior",
    "grupo": "especial"
  },
  {
    "id": "2027-01-24-5",
    "data": "2027-01-24",
    "dia": "Domingo",
    "horario": "21h50",
    "slug": "estrela-do-terceiro-milenio",
    "nome": "Estrela do Terceiro Milênio",
    "grupo": "especial"
  }
];

  const DEFAULT_ORDER = ['harmonia', 'bateria', 'enredo', 'samba-enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'];

  const RAW_SCHOOLS = [
  {
    "slug": "mocidade-alegre",
    "nome": "Mocidade Alegre",
    "sigla": "MOC",
    "grupo": "especial",
    "cores": [
      "#dc2626",
      "#16a34a"
    ],
    "carnavalesco": "Caio Araújo (com enredista Leonardo Antan)",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 3,
    "enredo": "Sete Anos de Mar, Sete Léguas de Encanto: A Nau que venceu o Diabo sob a benção do sagrado manto",
    "explicacaoEnredo": "Homenageia o centenário de Ariano Suassuna e o Movimento Armorial, levando ao Anhembi a lenda da Nau Catarineta: embarcação perdida em alto-mar que vence a tentação do diabo pela fé e pela proteção de Nossa Senhora.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "Site Oficial Mocidade Alegre (Texto de Leonardo Antan)",
      "url": "https://www.mocidadealegre.com.br/post/resumo-do-enredo",
      "topicos": [
        "Adapta a lenda popular da Nau Catarineta — embarcação à deriva por sete anos e um dia — como metáfora da fragilidade humana, da coragem e da fé como porto seguro.",
        "Foge intencionalmente dos estereótipos de seca e cangaço ao retratar um Nordeste marítimo, lírico e festivo, dialogando com o Movimento Armorial de Ariano Suassuna (centenário em 2027), Antônio Nóbrega e os registros de Mário de Andrade em Cabedelo (PB).",
        "Estrutura a narrativa em quatro atos rimados inspirados nas cheganças, marujadas e fandangos: a partida e a tormenta no Equador; a fome extrema e a tentação do gajeiro/diabo; a recusa do capitão e a súplica a Nossa Senhora da Guia; e o desembarque vitorioso transformado em folguedo popular nordestino."
      ]
    },
    "resumoIA": "Escola com base técnica muito consolidada nos quesitos de chão (Mestre Sombra na Ritmo Puro, Igor Sorriso no carro de som e comunidade forte). Nos ensaios técnicos de 09/01 e 23/01, o foco é validar o rendimento do samba na pista e o entrosamento do 1º casal.",
    "site": "https://mocidadealegre.com.br",
    "ligaUrl": "https://ligasp.com.br/mocidade-alegre-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=hRTgiK5rooY",
    "instagram": "https://www.instagram.com/mocidadealegre",
    "ficha": {
      "carnavalesco": "Caio Araújo",
      "mestreBateria": "Mestre Sombra",
      "interprete": "Igor Sorriso",
      "rainhaBateria": "Aline Oliveira",
      "casal": "Emerson Ramires e Graci Araújo",
      "harmonia": "Daniel Sena e Fábio Cruz",
      "carnaval": "Junior Dentista",
      "comissaoFrente": "Jhean Alex"
    },
    "wiki": "Mocidade_Alegre",
    "ordemDestaque": [
      "bateria",
      "harmonia",
      "enredo",
      "mestre-sala-porta-bandeira",
      "evolucao",
      "samba-enredo",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Gui Cruz, Nikimba, Imperial, Rodrigo Minuetto, Rodolfo Minuetto, Portuga, Ratinho, Darlan, Reinaldo, Luciano, Rapha Moreira, Ayr Júnior, Mala, Fal, Rafa Cria, Jorge Diego, Mario Presida, Marçal, Thiaguinho, Willian Tadeu e Vitor Gabriel",
        "interprete": "Igor Sorriso",
        "letra": "Se acomode, que agora eu vou contar\nUma história de bravura pelo mar\nUm lindo céu, cordel de estrelas a guiar\nNum oceano de tormentas\nNa Catarineta, foi preciso navegar\nPor sete anos e um dia\nFome doía, aperreava\nO marinheiro veio sobre as velas\nAvistou as terras, pura tentação\nE no convés, tanto desespero\nEra o gajeiro virado no cão\n\n(Mas eu digo que sai)\nSai pra lá! Se tu queres minha alma, não levarás!\nO capitão deu de cara com o Tinhoso\nFoi aquele alvoroço... Vade Retro Satanás!!\n(Sai, sai, sai, sai)\n\nNossa Senhora da Guia\nSeu manto alumia\nE ampara essa gente\nClareia a redenção\nDe um anjo, a proteção\nA flutuar... pra encontrar...\nUm novo cais, desembarcar\nE a história se fez poesia\nDe gente arretada que faz cantoria:\n\nCanta forte marinheiro, não deixa o barco virar\nDança meu povo festeiro, na chegança à beira-mar\nA maré me levou... marejou\nSeu olhar, na areia, me encontrou\nSó por você, cruzei mares de saudade\nMeu porto seguro é a minha Mocidade",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/mocidade-alegre-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/mocidade-alegre/samba-enredo-2027-sete-anos-de-mar-sete-leguas-de-encanto-a-nau-que-venceu-o-diabo-sob-a-bencao-do-sagrado-manto/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=hRTgiK5rooY"
          }
        ],
        "fontesTexto": "Escolhido de forma praticamente unânime na Arena Morada (Samba 10, de grande parceria encabeçada por Gui Cruz, Imperial, Darlan Alves e os gêmeos Minuetto), o samba-enredo combina narrativa clara de cordel marítimo com apelo dramático e comunicativo. Na crítica do Sambarío (Patrick Anderson, nota 9,8), a obra é defendida contra resistências iniciais por entregar boas variações melódicas — especialmente em \"Por sete anos e um dia / Fome doía, aperreava\" — e um refrão do meio muito funcional na brincadeira rítmica do \"sai, sai\" no embate com o diabo (\"Vade retro, Satanás!\"). Igor Sorriso imprime tom terno e envolvente, enquanto o desfecho \"Meu porto seguro é a minha Mocidade\" cria identificação imediata com a comunidade.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Escolha Unânime e Análise da Final)",
            "url": "https://carnavalesco.com.br/a-mare-me-levou-com-escolha-unanime-mocidade-alegre-define-samba-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=hRTgiK5rooY"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado pelo carnavalesco Caio Araújo e pelo enredista Leonardo Antan, o enredo leva pela primeira vez à história da Mocidade Alegre uma temática integralmente nordestina, mas deslocada do sertão para o alto-mar. Inspirada nos registros de Mário de Andrade sobre a marujada da Nau Catarineta e no universo armorial no ano do centenário de Ariano Suassuna, a proposta constrói um embate teatral entre o sagrado e o profano, o medo e a fé. Visualmente, o projeto abre em preto e branco com estética de xilogravura inspirada em Gilvan Samico (remetendo à matriz de madeira que se multiplica em folguedos pelo país) e, após o abre-alas e a terceira ala, explode em cores contrastantes organizadas por paletas encadeadas entre os setores.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Site Oficial Mocidade Alegre (Sinopse em 4 Atos)",
            "url": "https://www.mocidadealegre.com.br/post/resumo-do-enredo"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Caio Araújo e Léo Antan)",
            "url": "https://carnavalesco.com.br/nao-queremos-mais-um-nordeste-de-estereotipos-diz-enredista-da-mocidade-alegre/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse Completa 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/leia-a-sinopse-do-enredo-da-mocidade-alegre-para-o-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Atos / Estrutura Narrativa da Sinopse Oficial",
            "itens": [
              "I. \"Nós somos marinheiros dessa Nau Catarineta\" — Apresentação do mestre da chegança, partida da embarcação, tempestade na linha do Equador e início dos sete anos e um dia à deriva.",
              "II. \"A vida do marinheiro é uma vida de labor\" — O convés com a Saloia, o cozinheiro Ração e o zelador Vassoura; a fome extrema, o sorteio do capitão e o gajeiro tomado pelo diabo oferecendo terra e ouro em troca da alma.",
              "III. \"Fazemos oração pra em nossa viagem termos a proteção\" — O confronto direto com o Tinhoso, a recusa do capitão, o clamor da tripulação a Nossa Senhora da Guia e o resgate milagroso por um anjo e pelo Sagrado Manto.",
              "IV. \"Gritemos todos vitória, vitória meu capitão\" — A chegada ao porto e a transmutação da lenda em poesia viva no Nordeste através de cheganças, marujadas, fandangos e da própria travessia vitoriosa da Morada do Samba."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando de Mestre Sombra, a bateria \"Ritmo Puro\" mantém sua assinatura de precisão técnica e leitura dramática do samba-enredo desde a antecipação dos ensaios de rua em outubro (inclusive sob forte chuva) até o minidesfile na Fábrica do Samba. A orquestra vem executando bossas desenhadas para o enredo nordestino-marítimo e paradões/apagões extensos — chegando a sustentar passagens inteiras do samba — que testam o entrosamento com o canto das alas e reforçam a pressão rítmica no refrão central.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise 2º Ensaio de Rua e Mestre Sombra)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-realiza-ensaio-de-rua-com-destaque-para-o-casal-de-mestre-sala-e-porta-bandeira/"
          },
          {
            "tipo": "youtube",
            "nome": "Troféu Bateria (Bateria da Mocidade no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=iGX3nNcW7Ro"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile Áudio ao Vivo e Breques)",
            "url": "https://www.youtube.com/watch?v=b6lLSO8PkJM"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A comunidade da Morada do Samba já domina a letra com vigor nos ensaios de rua semanais (da Rua Madalena Madureira à Caetano Álvares) e no minidesfile com Igor Sorriso, com menção especial à ala das baianas cantando do início ao fim. As análises de rua apontam um ponto técnico valioso observado no segundo treino sem carro de som: após o primeiro apagão da Ritmo Puro, houve dessincronia momentânea entre as alas da frente e do fundo em razão dos espaços maiores na região do casal e das baianas — falha rapidamente corrigida pela direção de harmonia ainda no ensaio e retomada com precisão no segundo apagão.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise 2º Ensaio de Rua — Harmonia e Dudu Teixeira)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-realiza-ensaio-de-rua-com-destaque-para-o-casal-de-mestre-sala-e-porta-bandeira/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=oOhF5WU1g28"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=JK-F5EkNRC8"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Na Festa dos Pilotos de 2027, Caio Araújo apresentou um projeto cromático muito organizado que resgata a veia lúdica da Mocidade Alegre do início dos anos 2000 sem cair nos clichês nordestinos de seca e cangaço. A abertura da escola virá totalmente em preto e branco inspirada nas xilogravuras de Gilvan Samico; a partir da quarta ala (logo após o abre-alas), o desfile explode em cores de alto contraste (bem x mal, sagrado x profano), estruturado por uma cor-espinha dorsal em cada setor e por transições graduais em que uma ala antecipa um detalhe cromático da ala seguinte.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Protótipos: Xilogravura e Explosão de Cores)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-investe-em-explosao-de-cores-e-fantasias-originais-para-buscar-o-bicampeonato/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Liderada por Jhean Allex com elenco renovado de bailarinos, a comissão de frente prepara uma proposta que une ludicidade e movimentos viscerais, combinando dança intensa e interpretação teatral. A apresentação diante dos jurados é estruturada em dois atos distribuídos em duas passadas do samba (com ajustes de dinâmica para 2027); nos treinos de rua, destacou-se a cena do anjo erguido pelos bailarinos nos versos \"Clareia a redenção, de um anjo a proteção, a flutuar pra encontrar um novo cais desembarcar\", enquanto o tripé e surpresas cenográficas ficam guardados para os ensaios técnicos e o desfile oficial.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da Comissão e Entrevista Jhean Allex)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-realiza-ensaio-de-rua-com-destaque-para-o-casal-de-mestre-sala-e-porta-bandeira/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "A nova parceria entre o mestre-sala Emerson Ramires (de volta à escola) e a porta-bandeira Graci Araújo foi apontada como o maior destaque técnico do segundo ensaio de rua da Mocidade Alegre. Mesmo no início do entrosamento, a dupla exibiu limpeza nos giros horários e anti-horários, sintonia com os guardiões e preparo físico rigoroso: treinou com pesos presos ao tórax e às costas para simular a gravidade da fantasia oficial e já enxugou 15 segundos da coreografia para garantir precisão máxima diante das quatro cabines de jurados.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Destaque do Casal Emerson Ramires e Graci Araújo)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-realiza-ensaio-de-rua-com-destaque-para-o-casal-de-mestre-sala-e-porta-bandeira/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "A presidente Solange Cruz antecipou os ensaios de rua para outubro justamente para condicionar o andamento e treinar exaustivamente entrada e saída do recuo da bateria — diferencial histórico da escola no quesito. Nas passagens pela Rua Madalena Madureira e curva da Av. Engenheiro Caetano Álvares, as alas mantiveram alinhamento e preenchimento de pista sem buracos, apoiadas por adereços de mão com LEDs e duas alas coreografadas (no início e no fim do cortejo). O único alerta de pista observado no segundo ensaio foi a aceleração do passo diante de um contingente atipicamente menor.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (1º Ensaio de Rua sob Chuva e Solange Cruz)",
            "url": "https://carnavalesco.com.br/sob-forte-chuva-mocidade-alegre-inicia-temporada-de-ensaios-de-rua-visando-a-preparacao-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise de Evolução no 2º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/mocidade-alegre-realiza-ensaio-de-rua-com-destaque-para-o-casal-de-mestre-sala-e-porta-bandeira/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Ensaio de Rua Completo 4K)",
            "url": "https://www.youtube.com/watch?v=E_t0Ay51Hig"
          },
          {
            "tipo": "youtube",
            "nome": "CARNAVALESCO (Ala a Ala no Ensaio de Rua)",
            "url": "https://www.youtube.com/watch?v=8Vf-yQFfbkE"
          }
        ]
      }
    }
  },
  {
    "slug": "dragoes-da-real",
    "nome": "Dragões da Real",
    "sigla": "DRG",
    "grupo": "especial",
    "cores": [
      "#dc2626",
      "#111827"
    ],
    "carnavalesco": "Jorge Freitas",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 4,
    "enredo": "Sob As Bençãos de Xangô a Coroação do Príncipe Reinaldo",
    "explicacaoEnredo": "Homenageia Reinaldo Gonçalves Zacaria (1954-2019), o Príncipe do Pagode, mesclando sua trajetória musical no samba de raiz e romântico com a ancestralidade e a proteção de Xangô.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "A presença de Jorge Freitas coloca atenção especial nos quesitos plásticos no dia do desfile (Alegoria e Fantasia). Antes disso, os ensaios técnicos de 17/01 e 24/01 servirão para medir Harmonia e Evolução.",
    "site": "https://escoladesambadragoes.com.br",
    "ligaUrl": "https://ligasp.com.br/dragoes-da-real-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=zL54AvhXz3E",
    "instagram": "https://www.instagram.com/dragoescarnaval",
    "ficha": {
      "carnavalesco": "Jorge Marcos Freitas",
      "mestreBateria": "Klemen Lute Gioz Bernardo",
      "interprete": "Emerson Luiz de Castro",
      "rainhaBateria": "Karine Fernanda Soares Grun",
      "casal": "Rubens José Gentil de Castro e Jessica Lucy Gioz Bernardo",
      "comissaoFrente": "Ricardo Fernandes de Negreiros"
    },
    "wiki": "Drag%C3%B5es_da_Real",
    "ordemDestaque": [
      "enredo",
      "samba-enredo",
      "alegoria",
      "fantasia",
      "harmonia",
      "bateria",
      "evolucao",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Pedroca, Chanel Rigolon, Ailson Picanço, Daniel e Wagner Forte",
        "interprete": "Emerson Dias",
        "letra": "Vem que o samba começou agora\nBatucada que vem lá de Angola\nNo balanço do trem, eu vou viajar (oi)\nAbre a roda, Dragões mandou me chamar!\n\nAxé, Odoyá!\nLave toda a avenida\nMinha escola vai passar na Barra Funda\nGuiei meu destino, clareia...\nSanta Luzia, meu caminho em noite de lua cheia\nPedi ao céu e me fiz sonhador\nEnvolvido no batuque de terreiro\nDefumo, erva de cheiro, pra saudar meu protetor\nSou de arerê, boto pra quebrar\nIsso é escola de samba, quero ver sambar!\nSou de arerê, pode acreditar\nEcoou o tambor no ilê de Orixá!\n\nRemexe no balaio da morena\nDeusa pequena, na linda Itapuã\nUm retrato cantado da vida\nÉ festa de bamba até de manhã\nAcendi vela ao grande rei nagô\nKaô... kaô... Kabecilê, Xangô!\n\nMais um verso em forma de amor\nEncontrei o meu lugar:\nSão Paulo me fez príncipe no palco\nPrazer, me chamo Reinaldo!\nVoltei pra cantar de novo,\nCoroado nos braços do povo",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/dragoes-da-real-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/dragoes-da-real/samba-enredo-2027-sob-as-bencaos-de-xango-a-coroacao-do-principe-reinaldo/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=zL54AvhXz3E"
          }
        ],
        "fontesTexto": "Composto por Pedroca, Chanel Rigolon, Ailson Picanço, Daniel e Wagner Forte, o samba aposta em melodia alegre, cadenciada e de rápida assimilação, transitando entre o batuque de terreiro e a crônica festiva do pagode. Na análise do Sambarío (Patrick Anderson, nota 9,8), a obra cresce a cada audição e acerta em cheio no clímax identitário \"São Paulo me fez príncipe no palco / Prazer, me chamo Reinaldo\", embora faça ressalva à rima \"agora/Angola\" no refrão principal e ao período natural de adaptação à saída de Rene Sobral. Na pista (minidesfile e 1º ensaio de rua), o estreante Emerson Dias — apoiado por Jorginho Soares, Elci Souza e Hélber Medeiros — fez o samba explodir, e a escola confirmou que manterá no desfile do Anhembi a introdução especial com o clássico \"Retrato Cantado de um Amor\", de Reinaldo (barrada no álbum da Liga-SP por direitos autorais).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Arranjo de Pagode e Introdução para a Avenida)",
            "url": "https://carnavalesco.com.br/com-elementos-de-pagode-dragoes-da-real-exala-energia-na-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=zL54AvhXz3E"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu quinto carnaval consecutivo na Dragões da Real, o carnavalesco Jorge Freitas propõe uma homenagem de forte apelo emotivo e popular a Reinaldo, o \"Príncipe do Pagode\", estruturada em primeira pessoa: como filho de Xangô, é o próprio sambista quem narra sua trajetória na avenida por meio de suas obras e de seu legado. O fio condutor une ancestralidade afro-religiosa (bênçãos e justiça de Xangô e proteção de Santa Luzia), a infância no bairro ferroviário de Cavalcanti (Zona Norte do Rio) — já simbolizado no minidesfile por um grande trem alegórico — e a consagração definitiva nos palcos, rodas e bares de São Paulo (Barra Funda e o samba paulistano).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Jorge Freitas sobre o Enredo)",
            "url": "https://carnavalesco.com.br/jorge-freitas-exalta-tributo-da-dragoes-a-reinaldo-no-carnaval-2027-enredo-essencial/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Lançamento do Enredo Reinaldo e Xangô)",
            "url": "https://sasp.com.br/dragoes-da-real-lanca-enredo-para-o-carnaval-2027-no-anhembi-com-homenagem-a-reinaldo-e-bencaos-de-xango/"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "A bateria \"Ritmo que Incendeia\", comandada por Mestre Klemen Gioz em sintonia estreita com o diretor musical Cicinho, vestiu o samba-enredo com uma roupagem autêntica de pagode. O arranjo explora banjo, repique, pandeiro e tantã, chegando a realizar paradas da bateria para dar protagonismo a esses instrumentos. Tanto no minidesfile quanto no primeiro ensaio de rua (considerado por Klemen o melhor já feito pela escola), a orquestra mostrou pegada \"para cima\", andamento firme e apagões de alto impacto — com destaque para a parada construída em consenso no trecho \"São Paulo me fez príncipe no palco\", que provoca explosão imediata de palmas e canto.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Cicinho e Mestre Klemen Detalham Arranjo de Pagode)",
            "url": "https://carnavalesco.com.br/com-elementos-de-pagode-dragoes-da-real-exala-energia-na-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Desempenho da Bateria no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/canto-forte-e-conjunto-musical-marcam-primeiro-ensaio-de-rua-da-dragoes-da-real/"
          },
          {
            "tipo": "youtube",
            "nome": "Diogo Lima (Bateria Dragões da Real — Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=DRKI_Ho2iqY"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile e Breques 2027)",
            "url": "https://www.youtube.com/watch?v=PQPDBnlQ6Nc"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Foi o quesito de maior destaque da Dragões da Real no minidesfile da Fábrica do Samba e no primeiro ensaio de rua na Vila Anastácio (que reuniu cerca de 90% do contingente oficial mesmo sob chuva). Comandada por Rogério Félix — que ressaltou o rigor no controle do delay acústico entre frente e fundo em vias abertas e com curvas —, a \"Comunidade de Gente Feliz\" mostrou o samba completamente na ponta da língua, com explosão no refrão de cabeça, palmas sincronizadas nos versos finais e forte protagonismo da Ala das Baianas e de alas como a Pirituba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do Minidesfile da Dragões)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-canto-da-comunidade-sao-destaques-do-minidesfile-da-dragoes-da-real/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do 1º Ensaio de Rua e Rogério Félix)",
            "url": "https://carnavalesco.com.br/canto-forte-e-conjunto-musical-marcam-primeiro-ensaio-de-rua-da-dragoes-da-real/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=_n3DJ5nG8TE"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Embora a direção artística de Jorge Freitas guarde sob sigilo as soluções plásticas dos carros principais do barracão para o Anhembi, a escola já deu uma amostra simbólica de sua narrativa alegórica no minidesfile da Fábrica do Samba ao levar um grande elemento alegórico em forma de trem logo após a comissão de frente, rodeado por crianças com bandeiras, em tributo ao bairro ferroviário de Cavalcanti (berço de Reinaldo no Rio de Janeiro).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Elemento Alegórico do Trem no Minidesfile)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-canto-da-comunidade-sao-destaques-do-minidesfile-da-dragoes-da-real/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob a direção do coreógrafo Ricardo Negreiros, a comissão de frente adotou estratégia explícita de \"esconder o jogo\" tanto no minidesfile (vestida de branco e dourado, sem encenação direta de Reinaldo) quanto no primeiro ensaio de rua (oito bailarinos em duas fileiras executando coreografia sincronizada no ritmo do samba). Em entrevista, Negreiros adiantou que a Dragões levará em 2027 uma proposta inédita para a escola no Anhembi, abrindo mão da tradicional estrutura alegórica que costumava marcar suas apresentações em favor de novos recursos cênicos incompatíveis com o espaço estreito da rua.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ricardo Negreiros Revela Mudança na Comissão)",
            "url": "https://carnavalesco.com.br/canto-forte-e-conjunto-musical-marcam-primeiro-ensaio-de-rua-da-dragoes-da-real/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Comissão de Frente no Minidesfile)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-canto-da-comunidade-sao-destaques-do-minidesfile-da-dragoes-da-real/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "A estreia da nova parceria formada pelo experiente mestre-sala Rubens de Castro e pela porta-bandeira Jéssica Gioz (de volta à passarela após ano sabático e passagem marcante pelo Império de Casa Verde) recebeu avaliações altamente positivas no minidesfile e no primeiro ensaio de rua. A dupla incorporou uma atmosfera de pagode à coreografia sem abdicar dos movimentos obrigatórios, com Jéssica exibindo giros intensos e domínio seguro do pavilhão mesmo enfrentando forte ventania na Vila Anastácio.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Nova Parceria Rubens e Jéssica)",
            "url": "https://carnavalesco.com.br/jessica-gioz-celebra-chegada-a-dragoes-da-real-e-rubens-de-castro-diz-estar-rejuvenescido-com-nova-parceria/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Desempenho do Casal no Minidesfile)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-canto-da-comunidade-sao-destaques-do-minidesfile-da-dragoes-da-real/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Casal sob Ventania no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/canto-forte-e-conjunto-musical-marcam-primeiro-ensaio-de-rua-da-dragoes-da-real/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "A evolução é um dos focos estratégicos da Dragões após a frustração com as notas do quesito em 2026 — tema debatido abertamente por Jorge Freitas, que defende preservar a espontaneidade festiva da escola em um enredo sobre samba. Nos treinos de 2027, o presidente Tomate instituiu ensaios setorizados por alas aos domingos para dar mais espaço à movimentação solta. No minidesfile, a escola passou sem erros nem buracos, chamando atenção pelo movimento coletivo de braços no refrão do meio (\"Sou de arerê, boto pra quebrar\"); na rua, mesmo limitada a desfilar em linha reta pela largura da via, manteve fluidez e espaçamento corretos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da Evolução no Minidesfile)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-canto-da-comunidade-sao-destaques-do-minidesfile-da-dragoes-da-real/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Evolução e Ensaios Setorizados no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/canto-forte-e-conjunto-musical-marcam-primeiro-ensaio-de-rua-da-dragoes-da-real/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Reflexão de Jorge Freitas sobre Evolução)",
            "url": "https://carnavalesco.com.br/jorge-freitas-exalta-tributo-da-dragoes-a-reinaldo-no-carnaval-2027-enredo-essencial/"
          }
        ]
      }
    }
  },
  {
    "slug": "academicos-do-tatuape",
    "nome": "Acadêmicos do Tatuapé",
    "sigla": "TAT",
    "grupo": "especial",
    "cores": [
      "#2563eb",
      "#f8fafc"
    ],
    "carnavalesco": "Wagner Santos",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 5,
    "enredo": "Congo Kinshasa: O Coração da África, a Herança Viva de um Povo que Resiste ao Tempo",
    "explicacaoEnredo": "Homenageia a República Democrática do Congo, destacando sua biodiversidade, musicalidade, realeza ancestral e resistência cultural.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Enredo afro de forte apelo rítmico e cromático sob assinatura de Wagner Santos. Acompanhar nos ensaios de 17/01 e 24/01 a resposta da bateria e do canto da comunidade.",
    "site": "https://academicosdotatuape.com.br",
    "ligaUrl": "https://ligasp.com.br/academicos-do-tatuape-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=OLIgafQjLJM",
    "instagram": "https://www.instagram.com/academicosdotatuape",
    "ficha": {
      "carnavalesco": "Wagner Santos",
      "mestreBateria": "Mestre Cassiano Andrade",
      "interprete": "Celsinho Mody",
      "rainhaBateria": "Muriel Quixaba",
      "casal": "Diego Campos e Jussara Souza",
      "comissaoFrente": "Leonardo Helmer"
    },
    "wiki": "Acad%C3%AAmicos_do_Tatuap%C3%A9",
    "ordemDestaque": [
      "bateria",
      "harmonia",
      "samba-enredo",
      "enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "fantasia",
      "alegoria",
      "comissao-de-frente"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Márcio André, Thiago Morganti, Thiago Meiners, Claudio Mattos, Schumacher, Wilson Mineiro, Herval Neto, André Valencio, Vitor Roblanco, Aranha Wilpz, JP Orlow e Rafael Tubino",
        "interprete": "Celsinho Mody",
        "letra": "Antes do dia nascer, Zambi estava por lá\nNo ventre da terra, o baobá\nZambiapungo na linha de Kanda\nManicongo o saber de Nganga\nCoração da África\nLivre e guiado por Dikenga\nUm reino de memórias ancestrais\nQue traz a luta pela liberdade\nForja a sua identidade\nDas belezas e riquezas naturais\n\nLegado marcado em cor... Kinshasa\nHerança vestida na alma... Kuba Kaubé\nNa rumba a energia do tambor\nBakongo revela o seu valor\n\nCongo, o teu axé me batizou\nMesma luta, mesma dor... vibra a ancestralidade\nAmor que transcende o sagrado\nNa congada e no reisado, africanidade\nKikongo, em cada preto do meu Tatuapé\nCorre o sangue Ngolo que deixou\nO tempero com mais sabor\nE o atabaque chamou\n\nSão Benedito e Mãe Senhora\nDe Aruanda, Vó Maria e Pai João\nQuem risca a pemba no terreiro de umbanda\nAcredita na escola da emoção\n\nCongo ê, Congo ê, congodiça saravá\nÊ Congo ê... pra canjira começar\nTem batuque na macaia e na mironga\nEu sou Tatuapé... kizomba",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/academicos-do-tatuape-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/gres-academicos-do-tatuape/samba-enredo-2027-congo-kinshasa-o-coracao-da-africa/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=OLIgafQjLJM"
          }
        ],
        "fontesTexto": "Composto por uma grande parceria (Marcio André, Thiago Morganti, Thiago Meiners, Claudio Mattos, Shumacker e cia.), o samba apresenta uma proposta musical diferente das últimas safras da escola e vem colhendo fortes elogios na crítica e na pista. No Sambarío (Patrick Anderson, nota 9,8), destaca-se o diálogo direto com a estética vitoriosa do samba do Zimbábue (2017), o balanço de Celsinho Mody (em seu 13º ano na escola) e o verso de clímax identitário \"Kikongo, em cada preto do meu Tatuapé\", com pequena ressalva apenas à repetição lexical de variações de \"Congo\" (congo, congodiça, manicongo, bakongo, kikongo). Na gravação do audiovisual e na rua, destacam-se a introdução executada por toda a ala musical e o jogo de canto e contracanto no refrão do meio.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Musicalidade Congolesa no Audiovisual)",
            "url": "https://carnavalesco.com.br/musicalidade-congolesa-conduz-a-gravacao-do-audiovisual-da-academicos-do-tatuape/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=OLIgafQjLJM"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado por Wagner Santos (em sua décima temporada na escola), o enredo nasceu de um contato direto da Embaixada da República Democrática do Congo com a agremiação — com apoio cultural e financeiro — e adota o título \"Congo Kinshasa\" justamente para distinguir a RDC do vizinho Congo-Brazzaville. A proposta retoma a vertente afro que marcou os títulos da escola, percorrendo a cosmologia banta (Zambi, baobá, Manicongo), tradições, festas, reservas naturais, fauna, máscaras, moda e rumba congolesa até desaguar na diáspora afro-brasileira (congada, reisado e a homenagem à Umbanda nas figuras de Pai João do Congo e Vovó Maria Conga). Wagner Santos promete renovação estética em 2027, combinando materiais rústicos, novas técnicas plásticas e reforço de coreógrafos e profissionais de dança para tornar o cortejo mais dinâmico.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Wagner Santos e Erivelto Detalham Projeto Visual)",
            "url": "https://carnavalesco.com.br/tatuape-mira-alto-com-enredo-sobre-o-congo-e-aposta-em-inovacao-visual-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Alma Preta (Análise Cultural do Enredo RD Congo)",
            "url": "https://almapreta.com.br/sessao/cultura/academicos-tatuape-rd-congo-carnaval/"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "A bateria \"Qualidade Especial\", regida por Mestre Cassiano Andrade, demonstrou grande entrosamento com a ala musical tanto na gravação do audiovisual quanto no primeiro ensaio de rua e no minidesfile. Segundo a direção musical, a sintonia nasceu de ensaios setorizados e da integração direta entre músicos de cordas e ritmistas. Na pista, a orquestra trabalha em ritmo intenso para elevar o astral da comunidade, executando bossas com clareza mas priorizando a estabilidade do andamento; o próprio Cassiano destacou após o primeiro ensaio de rua que todas as bossas previstas funcionaram, restando ajustes finos de posicionamento para os ensaios técnicos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Cassiano no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/tatuape-apresenta-desempenho-musical-eficiente-e-canto-forte-da-comunidade-em-primeiro-ensaio-de-rua/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Preparação Bateria e Ala Musical no Audiovisual)",
            "url": "https://carnavalesco.com.br/musicalidade-congolesa-conduz-a-gravacao-do-audiovisual-da-academicos-do-tatuape/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Ensaio Geral e Bateria 2027 Completo)",
            "url": "https://www.youtube.com/watch?v=w4JezgBn2Uo"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A potência vocal da comunidade do Tatuapé foi o grande cartão de visitas da escola no minidesfile da Fábrica do Samba e no primeiro ensaio de rua. Mesmo diante de falhas técnicas no sistema de som do espaço e no caminhão de som durante o minidesfile, os componentes sustentaram o canto com vigor e envolvimento sem queda de rendimento. O desempenho foi potencializado pela atuação solta e carismática de Celsinho Mody, que dominou a obra com cacos oportunos e forte comunicação com as alas, especialmente no refrão de cabeça e no contracanto central.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Canto Potente e Ala Musical no Minidesfile)",
            "url": "https://carnavalesco.com.br/canto-potente-e-ala-musical-se-destacam-no-minidesfile-da-tatuape/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do 1º Ensaio de Rua da Tatuapé)",
            "url": "https://carnavalesco.com.br/tatuape-apresenta-desempenho-musical-eficiente-e-canto-forte-da-comunidade-em-primeiro-ensaio-de-rua/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=sgAmiteX7h8"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada pelo veterano Leonardo Helmer, a comissão de frente estreou o ciclo de 2027 no minidesfile da Fábrica do Samba apostando em uma sequência vigorosa de danças afro de alta sincronia e alinhamento — marcas registradas do profissional na agremiação. Sem encenação narrativa de personagens centrais ou orixás na prévia, o grupo exaltou a República Democrática do Congo pela expressão corporal no ritmo do samba, reforçada visualmente por uma grande bandeira congolesa levada logo atrás dos bailarinos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da Comissão de Frente no Minidesfile)",
            "url": "https://carnavalesco.com.br/canto-potente-e-ala-musical-se-destacam-no-minidesfile-da-tatuape/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O consolidado primeiro casal Diego Campos e Jussara Souza confirmou regularidade e alto nível técnico no minidesfile e no primeiro ensaio de rua. A dupla combinou elementos de dança afro aos passos tradicionais do bailado com precisão, destacando-se pela sintonia de olhares e pelo contraste cênico característico entre a postura mais séria e firme de Diego e o sorriso leve e natural de Jussara.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do Casal no Minidesfile)",
            "url": "https://carnavalesco.com.br/canto-potente-e-ala-musical-se-destacam-no-minidesfile-da-tatuape/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Casal no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/tatuape-apresenta-desempenho-musical-eficiente-e-canto-forte-da-comunidade-em-primeiro-ensaio-de-rua/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Ponto forte tradicional da escola (bem pontuado na apuração de 2026), a evolução mostrou-se organizada e sem buracos durante todo o percurso do minidesfile na Fábrica do Samba, com componentes dançando e cantando de forma regular. Nos ensaios de rua no bairro — valorizados pelo presidente Erivelto Coelho como laboratório prévio aos dois ensaios técnicos no Anhembi —, a escola manteve andamento equilibrado mesmo com contingente inicial de porte médio.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Evolução no Minidesfile da Tatuapé)",
            "url": "https://carnavalesco.com.br/canto-potente-e-ala-musical-se-destacam-no-minidesfile-da-tatuape/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Evolução no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/tatuape-apresenta-desempenho-musical-eficiente-e-canto-forte-da-comunidade-em-primeiro-ensaio-de-rua/"
          }
        ]
      }
    }
  },
  {
    "slug": "gavioes-da-fiel",
    "nome": "Gaviões da Fiel",
    "sigla": "GAV",
    "grupo": "especial",
    "cores": [
      "#18181b",
      "#f8fafc"
    ],
    "carnavalesco": "Rayner Pereira e Julio Poloni",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 2,
    "enredo": "É Noite de Gira na Casa de Ogum",
    "explicacaoEnredo": "Um cortejo de fé, proteção e coragem dedicado a Ogum, celebrando os caminhos abertos, o ferro e a espiritualidade das giras.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "Site Oficial Gaviões da Fiel (Página da Sinopse e PDF Oficial)",
      "url": "https://gavioes.com.br/post/confira-a-sinopse-do-enredo-do-carnaval-2027",
      "topicos": [
        "Propõe uma imersão profunda na Umbanda como expressão legítima, viva, popular e contemporânea da espiritualidade brasileira.",
        "Abandona a estrutura de narrativa linear tradicional para conceber o desfile como um rito — uma gira de terreiro vivenciada ao vivo no Sambódromo do Anhembi transformado na \"Casa de Ogum\".",
        "Celebra a proteção guerreira de Ogum e o sincretismo com São Jorge (padroeiro da escola), percorrendo a preparação do terreiro, o xirê e as linhas de trabalho da Umbanda (caboclos, pretos-velhos, baianos, boiadeiros, marujos, exus e pombagiras) sem citar literalmente o Corinthians."
      ]
    },
    "resumoIA": "A escola mantém a linha de enredos afro-religiosos com enorme força de arquibancada. Nos ensaios de 09/01 e 23/01, Harmonia e Bateria tendem a ser os grandes destaques.",
    "site": "https://gavioes.com.br",
    "ligaUrl": "https://ligasp.com.br/gavioes-da-fiel-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=FbpjNKQFIAc",
    "instagram": "https://www.instagram.com/gavioesoficial",
    "ficha": {
      "mestreBateria": "Ciro Castilho",
      "interprete": "Ernesto Teixeira",
      "rainhaBateria": "Sabrina Sato",
      "casal": "Wagner Lima e Carolline Barbosa"
    },
    "wiki": "Gavi%C3%B5es_da_Fiel",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "samba-enredo",
      "enredo",
      "evolucao",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Grandão, José Rifai, Luciano Costa, Sukata, Fadico, Marcelo Paschoal, JB, Gabriel Lima, Alex Biro Morganti, Oliveira, Neck, Andrezinho, Cláudio Russo, Chico Poeta e Luiz Antônio Simas",
        "interprete": "Ernesto Teixeira",
        "letra": "Abre o terreiro, põe marafo na porteira\nDefuma a casa inteira, que é noite de xirê\nPode acender o candeeiro\nChama baiano, boiadeiro e a falange da Jurema\nAbre a roda, o povo do axé chegou\nNo chão que o galo canta tem morador\nSindorerê! Nessa terra de caboclo\nPreto velho mandingueiro vem benzer esse congá\nSindorerê! Invoca toda marujada\nUm \"bando de macumbeiro\" vai incorporar\n\nCorre gira! Tranca-Rua, Exu Marabô\nMeia-Noite, Sete Capas e Exu Caveira\nSeu Zé Pilintra já deixou o seu recado:\nÉ melhor andar sozinho do que mal acompanhado\nÉ Mulambo, Rosa Branca, Padilha\nSete Saias, Navalha e Dona Menina\nToda mulher é flor da encruzilhada\nQuero ver \"pombogirar\" no raiar da madrugada\n\nAs sete linhas vão baixar\nNo Bom Retiro, jacutá\nOxalá, candeia\nAtotô, Saluba ê! Okê arô, Kabecilê!\nOyá, Oxum, Mamãe Sereia...\n\nLá na ponta da espada está minha fé\nGuerreiro de Jorge, sou filho de Ogum\nProtegido do major dos orixás\nHoje vibra o toque do adarrum\nNo axé dos ancestrais\n\nA umbanda clareou, foi mandinga e oração\nCai por terra o inimigo que mexer com Gavião\nÔ saravá! É a casa de Ogum arrastando multidões\nÔ saravá, saravá! Deixa a gira girar que chegou Gaviões",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/gavioes-da-fiel-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/gavioes-da-fiel/samba-enredo-2027-e-noite-de-gira-na-casa-de-ogum/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FbpjNKQFIAc"
          }
        ],
        "fontesTexto": "Fruto de uma junção estratégica de dois sambas finalistas (reunindo Grandão, José Rifai, Sukata, Cláudio Russo, Luiz Antônio Simas, Chico Poeta e parceiros), a obra é apontada pela crítica como uma das maiores \"pedradas\" da safra paulistana de 2027. No Sambarío (Patrick Anderson, nota 10 — 2º melhor samba do ano), recebem aplausos o delicioso balanço afro, o contracanto com vozes femininas na segunda metade do falso refrão central, a sacada poética de \"bando de macumbeiro\" (aludindo com sutileza ao \"bando de loucos\") e o fecho arrebatador \"Cai por terra o inimigo que mexer com Gavião\". Na voz de Ernesto Teixeira — intérprete mais longevo ininterrupto em uma escola —, o hino exibe enorme facilidade de comunicação na pista.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 10)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Junção de Dois Sambas para 2027)",
            "url": "https://carnavalesco.com.br/gavioes-da-fiel-faz-juncao-de-dois-sambas-para-fazer-a-gira-na-casa-de-ogum-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Batuques Afro e Ernesto Teixeira no Audiovisual)",
            "url": "https://carnavalesco.com.br/batuques-afro-e-interpretacao-de-ernesto-teixeira-dao-o-tom-da-gravacao-dos-gavioes-da-fiel/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FbpjNKQFIAc"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu quarto ano consecutivo juntos e embalados pelo vice-campeonato de 2026, os carnavalescos Júlio Poloni e Rayner Pereira desenvolvem o segundo enredo afro da história dos Gaviões da Fiel. A proposta é deliberadamente atípica: em vez de contar uma história cronológica, a escola transforma o Anhembi em um grande terreiro para vivenciar uma gira de Umbanda completa na \"Casa de Ogum\" — explorando o elo espiritual com São Jorge e a identidade guerreira da Fiel sem menções literais ao futebol. O projeto foi amadurecido desde 2025 (quando concorreu internamente com o tema indígena de 2026) e conta com respaldo máximo da diretoria em seu último ano de mandato para buscar a quinta estrela.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Júlio Poloni e Rayner Detalham Formato de Gira)",
            "url": "https://carnavalesco.com.br/apos-o-vice-campeonato-gavioes-da-fiel-eleva-aposta-e-promete-desfile-ainda-maior-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Site Oficial Gaviões (Sinopse PDF 2027)",
            "url": "https://gavioes.com.br/SINOPSE2027.pdf"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Proposta do Enredo sobre Ogum e Umbanda)",
            "url": "https://sasp.com.br/gavioes-da-fiel-aposta-em-enredo-sobre-ogum-e-a-umbanda-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "CARNAVALESCO (PodCarnavalesco SP #12 — Poloni e Rayner)",
            "url": "https://www.youtube.com/watch?v=qXJJ2cwq9jg"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob a regência de Mestre Ciro Castilho, a bateria \"Ritimão\" preparou uma das concepções percussivas mais ricas da temporada, operando em andamento cravado de 142 BPM. Para abraçar a sonoridade de terreiro, a bateria substitui os habituais timbales por instrumentos de couro (congas/congá transportadas em carrinhos adaptados pelos ritmistas), mantém seu tradicional naipe feminino de xequerê (há 24 carnavais na escola) e incorpora o agogô de duas bocas especificamente para o enredo. O desenho de bossas inclui variações de levada de caixa para o toque das congas ao longo de toda a segunda passagem, convenções nos dois refrãos e uma bossa curta desafiadora com rufo no meio que zera e chama o maculelê no lugar da virada de dois tradicional.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Ciro Detalha 142 BPM, Congas e Maculelê)",
            "url": "https://carnavalesco.com.br/canto-da-fiel-e-entrosamento-musical-marcam-primeiro-ensaio-de-rua-dos-gavioes/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Agogô de Duas Bocas e Toques Afro na Gravação)",
            "url": "https://carnavalesco.com.br/batuques-afro-e-interpretacao-de-ernesto-teixeira-dao-o-tom-da-gravacao-dos-gavioes-da-fiel/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile Áudio ao Vivo e Breques)",
            "url": "https://www.youtube.com/watch?v=9pgqK8F75pE"
          },
          {
            "tipo": "youtube",
            "nome": "MARCOS360 (Bateria Ritimão no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=ZrP5rKdUstk"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Com fantasias esgotadas meses antes do desfile e cerca de 90% dos participantes dos treinos dominicais na Rua Sérgio Tomás já sendo desfilantes efetivos, a direção de harmonia (Lucas Carvalho e Rodrigo Silva) relata assimilação imediata da obra: após encarar o vocabulário iorubá complexo de 2025, a comunidade já canta o samba de 2027 espontaneamente de ponta a ponta. O entrosamento entre o carro de som de Ernesto Teixeira e a Ritimão foi destaque no primeiro ensaio de rua e no minidesfile na Fábrica do Samba, restando apenas alinhar a participação contínua da comissão de frente (Helena Figueira) e do primeiro casal (Wagner Lima e Carolline Barbosa), ausentes pontualmente no primeiro treino de rua.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do 1º Ensaio de Rua dos Gaviões)",
            "url": "https://carnavalesco.com.br/canto-da-fiel-e-entrosamento-musical-marcam-primeiro-ensaio-de-rua-dos-gavioes/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=B7bk9cwmJxw"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Largada no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=dXpJR3UXsGU"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Na festa de apresentação dos protótipos na sede do Bom Retiro — marcada por pontos de Umbanda e coreografias de entidades —, Júlio Poloni e Rayner Pereira mantiveram o patamar elevado dos últimos carnavais. A crítica destacou a inteligência plástica de intercalar fantasias volumosas e luxuosas com soluções criativas de materiais mais acessíveis sem perda de impacto, alcançando como maior virtude a leitura imediata: cada figurino permite identificar de pronto o orixá ou entidade representada na gira.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Fantasias de Fácil Leitura e Alto Nível 2027)",
            "url": "https://carnavalesco.com.br/com-facil-leitura-gavioes-da-fiel-mantem-alto-nivel-e-apresenta-fantasias-para-o-carnaval-2027/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Conhecida nos últimos desfiles pela alta volumetria e monumentalidade alegórica sob a dupla Júlio Poloni e Rayner Pereira, a escola promete elevar ainda mais a régua em 2027. Segundo Rayner, não haverá recuo no investimento plástico: com liberdade criativa e respaldo orçamentário da diretoria no último ano de gestão, o projeto de barracão busca um espetáculo ainda maior e mais impactante do que o do vice-campeonato de 2026, corrigindo detalhes pontuais identificados na temporada anterior.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Promessa de Desfile Ainda Maior e Volumetria)",
            "url": "https://carnavalesco.com.br/apos-o-vice-campeonato-gavioes-da-fiel-eleva-aposta-e-promete-desfile-ainda-maior-no-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "CARNAVALESCO (PodCarnavalesco SP #12 — Bastidores Artísticos)",
            "url": "https://www.youtube.com/watch?v=qXJJ2cwq9jg"
          }
        ]
      }
    }
  },
  {
    "slug": "imperio-de-casa-verde",
    "nome": "Império de Casa Verde",
    "sigla": "ICV",
    "grupo": "especial",
    "cores": [
      "#2563eb",
      "#f8fafc"
    ],
    "carnavalesco": "Fábio Ricardo",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 1,
    "enredo": "Sob o céu do interior, brilha o sonho caipira: Jaguariúna, a capital country do Brasil",
    "explicacaoEnredo": "Retrata a cultura sertaneja e interiorana paulista, celebrando Jaguariúna, suas tradições equestres, música e desenvolvimento.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd (Sinopse Oficial PDF — Fábio Ricardo e Roberto Vilaronga)",
      "url": "https://srzd.com/wp-content/uploads/2026/06/Sinopse-ICV-2027-Versao-Final.pdf",
      "topicos": [
        "Narrativa lírica em primeira pessoa sobre a jornada do homem caipira tendo Jaguariúna (SP) como cenário afetivo, unindo tradição rural, espiritualidade e superação.",
        "Parte das águas do Rio Jaguari e da figura mística da Onça Preta Encantada como guias ancestrais, passando pelo amanhecer na roça, o café no coador de pano, a viola, a lida tropeira e a estação ferroviária.",
        "Exalta a fé popular interiorana nas festas juninas, na marujada, na Cavalaria Antoniana e na Catedral de Santa Maria (padroeira da cidade).",
        "Culmina no sonho de infância realizado na arena do rodeio (Jaguariúna Rodeo Festival), traçando a origem histórica das montarias até o triunfo do peão como metáfora de ser campeão no Anhembi."
      ]
    },
    "resumoIA": "Abre a noite de sábado (06/02). Tradicionalmente forte em Bateria e grandiosidade alegórica com Fábio Ricardo; observar nos ensaios de 09/01 e 23/01 o ritmo de abertura de pista.",
    "site": "https://imperiodecasaverde.com.br",
    "ligaUrl": "https://ligasp.com.br/imperio-de-casa-verde-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=G86Z30LQSns",
    "instagram": "https://www.instagram.com/imperiodecasaverde",
    "ficha": {
      "carnavalesco": "Fabio Ricardo Rangel da Costa",
      "mestreBateria": "Robson Campos (Mestre Zoinho)",
      "rainhaBateria": "Renata Spallicci",
      "casal": "Jeff Anthony e Thais Paraguassu",
      "interprete": "Tinga",
      "comissaoFrente": "Sergio Lopes Cardoso"
    },
    "wiki": "Imp%C3%A9rio_de_Casa_Verde",
    "ordemDestaque": [
      "bateria",
      "alegoria",
      "fantasia",
      "harmonia",
      "enredo",
      "evolucao",
      "samba-enredo",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "André Diniz, Arlindinho, Darlan, Evandro Bocão e Fabiano Sorriso",
        "interprete": "Tinga",
        "letra": "Conta o rio que, nas águas cintilantes,\nA história de uma gente,\nSeu destino, seu amor\nA sinfonia e a margem verdejante,\nNo murmúrio imponente,\nInfinito feito flor,\nQue parece tombar e no mundo se vai,\nNa dança dos temporais... e dos milharais,\nAo florescer do café, no bico do sabiá,\nNo alvorecer do perfume mais ameno,\nAconchega o sereno\nPra noite se levantar\n\nÉ o Império da onça preta linda,\nQue mistério traz essa preta linda,\nAprumada e atraente!\nEncantada feito bruma,\nProtegeu e arrepiou... Jaguariúna,\nProtegeu e arrepiou... Jaguariúna!\n\nSobe poeira, o tropeiro ajeita o gibão\nA lida se alinha nas linhas da estação\nO aperto do casal mais abusado\nEm meio à multidão\nFogueira pra saudar cavalaria\nFé antoniana, caipira cantoria\nSinos conversando com as águas... de Santa Maria\nQuadrilhas sacolejam bandeirinhas\nCerteza que a vida vale a pena!\nO povo explodindo em euforia, delírio na arena\nSonho de menino, memória do peão\nO peito apertado, o brilho no olhar\nVou lutando pra ser campeão\nE alcançar o primeiro lugar (bis)\n\nTem festa no rodeio, cavaco e viola, sanfona, pandeiro,\nBatuqueiro, versador\nA onça e o tigre apaixonados\nÉ bailão imperiano, samba no interior",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/imperio-de-casa-verde-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/imperio-da-casa-verde-sp/samba-enredo-2027-sob-o-ceu-do-interior-brilha-o-sonho-caipira-jaguariuna-a-capital-country-do-brasil/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=G86Z30LQSns"
          }
        ],
        "fontesTexto": "Assinado por um time tarimbado de compositores (André Diniz, Arlindinho, Evandro Bocão, Darlan e Fabiano Sorriso) e defendido por Tinga (apoiado na rua por Jorginho Soares e Nega Luuh), o samba aposta em vocabulário acessível e clima festivo de arena. Na crítica do Sambarío (Patrick Anderson, nota 9,7), a faixa é definida como um \"sambanejo\" divertido, cantante e melodicamente agradável — inferior à obra de 2026, porém muito acima da de 2025 — com destaque para a rima idêntica que funciona bem musicalmente no refrão central (\"onça preta linda / essa preta linda\") e para a entrega de Tinga. Apesar de certa contestação inicial fora da escola, o primeiro ensaio de rua mostrou que a comunidade abraçou a obra com garras afiadas, explodindo nos dois refrãos e no refrão falso.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 9,7)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Rendimento do Samba no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Audiovisual no Estilo Country e Tinga)",
            "url": "https://carnavalesco.com.br/imperio-de-casa-verde-realizacao-gravacao-do-audiovisual-no-melhor-estilo-country/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=G86Z30LQSns"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Na estreia do carnavalesco Fábio Ricardo na Casa Verde, com pesquisa e texto de Roberto Vilaronga, o Império leva para a abertura da segunda noite do Grupo Especial um mergulho sensorial na cultura caipira e no universo country de Jaguariúna. Fugindo de um recorte meramente institucional, a sinopse constrói a \"jornada do herói\" interiorano guiada pelo Rio Jaguari e pela Onça Preta Encantada — criando ponte poética com o próprio Tigre imperiano — até o clímax na arena do Jaguariúna Rodeo Festival. O projeto envolve forte parceria comunitária com o município (que sediou a Festa dos Protótipos em praça pública e participa dos ensaios de rua com comitivas).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse Oficial PDF Completa)",
            "url": "https://srzd.com/wp-content/uploads/2026/06/Sinopse-ICV-2027-Versao-Final.pdf"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Apresentação da Sinopse 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/leia-a-sinopse-enredo-imperio-de-casa-verde-para-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Fábio Ricardo e Prefeitura de Jaguariúna)",
            "url": "https://carnavalesco.com.br/imperio-lota-praca-com-festa-das-fantasias-e-transforma-jaguariuna-na-casa-verde/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos Narrativos da Sinopse Oficial",
            "itens": [
              "O Rio Jaguari e a Onça Preta Encantada — Águas que contam histórias e o mito protetor que dá coragem ao menino caipira.",
              "O Amanhecer na Roça, a Lida e o Trem — Galo madrugador, café coado, viola, tropeiros, baile da roça e a estação ferroviária de partidas e reencontros.",
              "Fé Caipira e Tradições Populares — Festas juninas, marujada, Cavalaria Antoniana e os vitrais e sinos da Catedral de Santa Maria.",
              "O Sonho do Peão na Arena do Rodeio — Da origem histórica das montarias ao Jaguariúna Rodeo Festival, coroando a superação e o destino de campeão."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Atual campeã do Estrela do Carnaval de Melhor Bateria, a \"Barcelona do Samba\" — liderada há mais de duas décadas por Mestre Zoinho (desde 2005) — foi um dos maiores trunfos do primeiro ensaio de rua na Rua Brazelisa Alves de Carvalho. Com inovações rítmicas sintonizadas ao clima country e forte entrosamento com o carro de som de Tinga, a bateria apresentou salto expressivo entre a gravação na Fábrica do Samba e o treino de rua; Zoinho adiantou ainda que o projeto de avenida reserva coreografia no meio da bateria e \"ingredientes secretos\" a serem revelados nos ensaios técnicos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Destaque da Bateria e Mestre Zoinho na Rua)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Preparação da Barcelona do Samba no Audiovisual)",
            "url": "https://carnavalesco.com.br/imperio-de-casa-verde-realizacao-gravacao-do-audiovisual-no-melhor-estilo-country/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=obnmcZF8qgo"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Sob a nova direção de harmonia de Magno Oliveira, o Império adotou rotina intensa com ensaios específicos de canto todas as quintas-feiras na quadra. No primeiro ensaio de rua (com presença de cerca de 160 moradores de Jaguariúna), o canto mostrou força expressiva na cabeça da escola — puxado pela escola mirim Império do Amanhã e pelas alas Casaverdense e Imperial — e nas primeiras alas após o terceiro carro. Como pontos de atenção mapeados para correção, registraram-se queda de volume vocal na ala que fechou o cortejo após os passistas e início tímido da penúltima ala antes do segundo carro (que cresceu na metade final).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise de Harmonia no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=7cYRJdU4mFY"
          },
          {
            "tipo": "youtube",
            "nome": "Canal do Carnaval (Lançamento dos Sambas 2027)",
            "url": "https://www.youtube.com/watch?v=MdCNTXi_oW0"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Revelados em praça pública na própria cidade de Jaguariúna, os protótipos assinados por Fábio Ricardo chamaram atenção pelo resgate deliberado da cor azul da escola (em múltiplas tonalidades combinadas a marrom, amarelo e laranja) como forma de devolver identidade cromática ao Tigre. O conjunto combina alta volumetria e costeiros imponentes com fantasias cinéticas pensadas para fazer o componente interagir na avenida (como as alas do espantalho e do burrinho, que induzem movimento e galope) e uso inédito de couro dublado com franjas em todo um setor dedicado à estética country.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Festa das Fantasias em Jaguariúna — Couro, Azul e Movimento)",
            "url": "https://carnavalesco.com.br/imperio-lota-praca-com-festa-das-fantasias-e-transforma-jaguariuna-na-casa-verde/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Para sustentar a tradição de gigantismo alegórico da Casa Verde sob a nova assinatura estética de Fábio Ricardo e a direção de barracão de Nei Meirelles, a agremiação trouxe profissionais de Parintins para atuar na Fábrica do Samba. Segundo o presidente Fabinho LS, a concepção da primeira e da segunda alegorias já apresenta uma leitura plástica distinta do que a escola vinha levando nos últimos anos, mantendo impacto monumental.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Presidente Detalha Alegorias e Equipe de Parintins)",
            "url": "https://carnavalesco.com.br/imperio-lota-praca-com-festa-das-fantasias-e-transforma-jaguariuna-na-casa-verde/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Bastidores do Trabalho no Barracão 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/imperio-de-casa-verde-mostra-bastidores-trabalho-barracao/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Atual campeã do Estrela do Carnaval no quesito e coreografada por Sérgio Cardoso (capitaneada por Deny Diogo na rua), a comissão de frente traduziu o imaginário sertanejo de forma imediata no primeiro ensaio de rua. A coreografia incorporou o túnel típico de quadrilha junina e, no refrão, gestos de sanfoneiros, boiadeiros laçando e a clássica coreografia de fivela eternizada por João Paulo & Daniel (\"Eu me amarrei\"), executados sem erros relevantes mesmo sob garoa e com forte comunicação interna entre os bailarinos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da Comissão de Frente no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Recém-contratados para defender o pavilhão imperiano em 2027, Jeff Antony e Thais Paraguassu brilharam no primeiro ensaio de rua mesmo enfrentando garoa, asfalto úmido e fissuras na Rua Brazelisa. Vestidos no clima country (chapéus de cowboy, botas marrons e corselete/saia longa azul com barra marrom para a porta-bandeira), exibiram giros firmes, rigor técnico e completo entrosamento acumulado de anos de parceria.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Destaque do Casal Jeff Antony e Thais Paraguassu)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "A evolução imperiana apresentou regularidade acima do esperado para um primeiro treino de rua, sem alas emboladas nem buracos. Por decisão da direção de harmonia, o Império optou por não impor coreografias rígidas às alas em 2027, privilegiando movimentos naturais, fluidez e liberdade para brincar (reforçados visualmente por faixas e bastões de LED). O único momento que exigiu correção rápida ocorreu na saída da bateria do recuo — bem resolvida pela experiência da rainha Renata Spallicci — além de pequenos alertas dos harmonias para evitar invasões de alas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Evolução Fluida e Saída de Recuo no 1º Ensaio)",
            "url": "https://carnavalesco.com.br/sob-garoa-bateria-e-casal-inauguram-ensaios-de-rua-do-imperio-de-casa-verde-em-alto-nivel/"
          }
        ]
      }
    }
  },
  {
    "slug": "estrela-do-terceiro-milenio",
    "nome": "Estrela do Terceiro Milênio",
    "sigla": "ETM",
    "grupo": "especial",
    "cores": [
      "#2563eb",
      "#facc15"
    ],
    "carnavalesco": "Paulo Barros",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 5,
    "enredo": "Incrível, Fantástico, Extraordinário",
    "explicacaoEnredo": "Uma viagem teatral pelo universo do extraordinário, das grandes invenções, ilusões e feitos que desafiam a imaginação humana.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "A chegada de Paulo Barros concentra a maior expectativa nos quesitos visuais e cênicos (Alegoria e Comissão de Frente), que só serão revelados na noite do desfile (06/02).",
    "ligaUrl": "https://ligasp.com.br/estrela-do-terceiro-milenio-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=u9FN2EL0Spc",
    "instagram": "https://www.instagram.com/terceiro_milenio",
    "ficha": {
      "carnavalesco": "Paulo Roberto Barros Braga",
      "mestreBateria": "Vitor Cesar Robeiro Velloso",
      "rainhaBateria": "Sávia David",
      "casal": "Arthur Augusto dos Santos e Waleska Gomes Pereira",
      "comissaoFrente": "Reginaldo dos Santos Bahiano (Regis) e Marcelo Andres Misailidis"
    },
    "wiki": "Estrela_do_Terceiro_Mil%C3%AAnio",
    "ordemDestaque": [
      "alegoria",
      "comissao-de-frente",
      "fantasia",
      "enredo",
      "harmonia",
      "bateria",
      "evolucao",
      "samba-enredo",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Jorge do Milênio, Rafa Cria, Ayr Júnior, Rapha Moreira, Willian Tadeu, Mário Presidente, André Ricardo, Rubens Gordinho, Rodolfo Minuetto e Rodrigo Minuetto",
        "interprete": "",
        "letra": "Minha coruja, em teus olhos posso ver\nO impossível se torna real\nEm seu devaneio, o sonho desperta\nE o alerta atravessa o portal\nVem revelar o canto sedutor da falsidade\nE as sombras que confundem a razão\nPra nunca perder a cabeça\nNo labirinto da incerteza\nHá cura pro veneno da ambição\nO abraço ameaça, a vida anuncia\nSem o encanto não existe poesia\n\nAinda há luz, vou resistir,\nA imaginação é genial\nEm asas de sol, eu posso sentir\nE sei que o bem vencerá no final!\n\nMe ensina a caminhar na diferença\nA resistência que protege o amanhã\nPreservar a existência,\nSabedoria é guardiã\nPor isso, pegue um pouco de magia\nMisture à fantasia pra reencantar\nCurar a dor, salvar a humanidade\nRenascer e transformar\n\nÉ incrível voar com você!\nSó quem é Milênio consegue entender\nFantástico, extraordinário é sonhar\nA nossa Estrela vai brilhar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/estrela-do-terceiro-milenio-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/estrela-do-terceiro-milenio/samba-enredo-2027-incrivel-fantastico-extraordinario/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=u9FN2EL0Spc"
          }
        ],
        "fontesTexto": "Escolhido ainda em junho de 2026 (Samba 1000, da parceria liderada pelos gêmeos Rodrigo e Rodolfo Minuetto), o samba apostou em perfil mais lúdico, explosivo e alto-astral — contrastando com a linha mais cadenciada de 2026 —, com grande apelo no refrão principal e no refrão central (\"Ainda há luz, eu vou resistir / A imaginação é genial\"). Na crítica do Sambarío (Patrick Anderson, nota 9,6), aponta-se certa semelhança estrutural com sambas de outros enredos lúdicos de Paulo Barros e excesso de clichês nas rimas do refrão principal, mas o texto exalta como grande trunfo a estreia excepcional de Raquel Tobias (promovida da ala musical após seis anos) em dobradinha muito afinada com Darlan Alves. Na gravação do audiovisual, o diretor musical Shumacker introduziu teclados inéditos em estúdio para criar atmosferas mágicas alinhadas ao enredo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 9,6)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Escolha do Samba dos Gêmeos Minuetto)",
            "url": "https://carnavalesco.com.br/a-estrela-vai-brilhar-terceiro-milenio-aposta-em-refrao-forte-e-escolhe-samba-dos-gemeos-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Darlan, Raquel Tobias e Teclados no Audiovisual)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-grava-audiovisual-da-liga-sp-com-forca-da-comunidade-e-preparacao-musical/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=u9FN2EL0Spc"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Na chegada impactante de Paulo Barros à Estrela do Terceiro Milênio, o carnavalesco propõe uma viagem lúdica e sensorial que abre um portal entre realidade e imaginação, tendo a Coruja (símbolo da escola) como guardiã. Longe de ser um enredo puramente abstrato ou de terror, a narrativa utiliza criaturas mitológicas e seres fantásticos (como Hipogrifo, Pégaso, fadas, elfas e faunos) como arquétipos para refletir sobre a sociedade contemporânea — alertando contra a falsidade e a ambição no \"Mundo do Caos\", abrindo caminhos nas \"Terras da Esperança\" e culminando no \"Reino da Transformação\" para reencantar a humanidade. Desde a explanação imersiva no barracão (com túnel cênico e atrizes da comissão de frente caracterizadas), a escola aposta no resgate de memórias afetivas de fácil leitura pelo público.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Paulo Barros Detalha Conceito e Arquétipos)",
            "url": "https://carnavalesco.com.br/festa-dos-prototipos-da-estrela-do-terceiro-milenio-traz-cores-fortes-muito-volume-e-ambientes/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bastidores da Explanação Imersiva no Barracão)",
            "url": "https://carnavalesco.com.br/milenio-conta-ao-carnavalesco-detalhes-sobre-a-experiencia-imersiva-na-explanacao-do-enredo-da-escola/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Anúncio do Enredo com Paulo Barros)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-mergulha-no-extraordinario-com-paulo-barros-para-o-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Jornada Narrativa do Enredo (Paulo Barros)",
            "itens": [
              "O Portal e o Mundo do Caos — A Coruja desperta o devaneio e expõe as sombras contemporâneas, o veneno da ambição e o canto sedutor da falsidade.",
              "As Terras da Esperança — Criaturas fantásticas atravessam o portal não para aterrorizar, mas para alertar, proteger e ensinar a caminhar na diferença.",
              "O Reino da Transformação — Magia e fantasia se misturam para curar a dor, reencantar a humanidade e celebrar o renascimento coletivo."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando de Mestre Vitor Velloso (na escola desde 2019) e com direção musical de Shumacker, a bateria demonstrou cadência e andamento firme no minidesfile da Fábrica do Samba, sustentando a energia da comunidade sem quedas de rendimento. Para a temporada de 2027, a escola optou por segurança técnica e precisão: ensaiou por três meses uma bossa longa — que nasce na saída do refrão do meio e se estende quase até o desfecho do samba — combinada às tradicionais aberturas de voz e ensaios integrados de coral, cordas e percussão.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Shumacker Detalha Bossa Longa e Preparação Musical)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-grava-audiovisual-da-liga-sp-com-forca-da-comunidade-e-preparacao-musical/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bateria Cadenciada no Minidesfile)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-aposta-no-espetaculo-no-minidesfile-e-empolga-no-canto/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=87ZBPwBH0nI"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Beneficiada por ter sido uma das primeiras escolas do Grupo Especial a definir o samba-enredo (em 14 de junho de 2026), a Terceiro Milênio ganhou meses extras de ensaios comandados pelos diretores Vinícius Freitas e Wilson Costa (Japa). No minidesfile da Fábrica do Samba, o resultado apareceu de forma contundente: a comunidade do Grajaú cantou com força, empolgação e total domínio da letra do início ao fim, consolidando o chão como pilar do espetáculo cênico da escola.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Canto Vibrante no Minidesfile da Milênio)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-aposta-no-espetaculo-no-minidesfile-e-empolga-no-canto/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Planejamento Antecipado de Canto e Harmonia)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-grava-audiovisual-da-liga-sp-com-forca-da-comunidade-e-preparacao-musical/"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Na Festa dos Pilotos no Grajaú, Paulo Barros e seu parceiro figurinista Paulo Menezes surpreenderam pela concepção conceitual das fantasias: em vez de vestir o componente literalmente como a criatura fantástica, cada ala representa o ambiente/habitat daquele ser (por exemplo, a ala do Pégaso traz simulação de nuvens brancas representando o céu em que ele voa). O conjunto exibe cores fortes ligadas a cada arquétipo, grande volumetria e experimentação tecnológica com a máquina de corte a laser da própria agremiação, criando efeitos visuais que remetem a plumas sem depender do material tradicional.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Festa dos Protótipos: Cores, Volume e Corte a Laser)",
            "url": "https://carnavalesco.com.br/festa-dos-prototipos-da-estrela-do-terceiro-milenio-traz-cores-fortes-muito-volume-e-ambientes/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "A maior revelação estética da escola para 2027 foi anunciada na Festa dos Pilotos por Silvão Leite e detalhada por Paulo Barros: a Estrela do Terceiro Milênio levará um elemento alegórico (tripé/escultura do respectivo ser fantástico em evidência) inserido em TODAS as alas do desfile, cercado pelos componentes vestidos como o ambiente daquela criatura. Paulo Barros ressaltou que a ousadia — inspirada em experiência anterior com tripés entre alas que deu certo em São Paulo — foi pactuada com diretoria e harmonia para garantir funcionalidade na pista.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Elementos Alegóricos em Todas as Alas — Paulo Barros)",
            "url": "https://carnavalesco.com.br/festa-dos-prototipos-da-estrela-do-terceiro-milenio-traz-cores-fortes-muito-volume-e-ambientes/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada pela dupla de peso Régis Santos (bicampeão do Estrela do Carnaval) e Marcelo Misailidis, a comissão de frente conta com bailarinos e atrizes profissionais (como a ex-ginasta acrobática Tayná Moura e Kelyane Carvalho, já acionadas na teatralização da explanação de enredo). No minidesfile da Fábrica do Samba, mesmo sem a presença dos coreógrafos titulares, a assistente Manu Casado conduziu o elenco com segurança, entrosamento e clareza coreográfica, abrindo a passagem com forte impacto cênico.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da Comissão no Minidesfile)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-aposta-no-espetaculo-no-minidesfile-e-empolga-no-canto/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Atrizes da Comissão na Explanação Imersiva)",
            "url": "https://carnavalesco.com.br/milenio-conta-ao-carnavalesco-detalhes-sobre-a-experiencia-imersiva-na-explanacao-do-enredo-da-escola/"
          },
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Comissão da Milênio no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=3e8fI9pSLfU"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Arthur Santos e Waleska Gomes foram apontados como um dos maiores trunfos cênicos do minidesfile da Estrela do Terceiro Milênio. Ostentando figurino grandioso alinhado à estética do enredo, a dupla protagonizou o ponto alto da apresentação quando a primeira ala se abriu para que o casal executasse uma encenação exclusiva de mais de dois minutos no centro da pista, combinando técnica apurada, sintonia e forte impacto visual.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Arthur e Waleska Roubam a Cena no Minidesfile)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-aposta-no-espetaculo-no-minidesfile-e-empolga-no-canto/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Apesar da empolgação coletiva e da energia da ala de passistas, a crítica do minidesfile acendeu um sinal amarelo importante para o quesito Evolução: as alas passaram excessivamente próximas umas das outras na Fábrica do Samba, sem o espaçamento adequado entre os setores, o que dificultou a leitura visual de onde terminava uma ala e começava a seguinte. Calibrar essa distância será decisivo no Anhembi, especialmente diante do projeto ousado de incluir elementos alegóricos em todas as alas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Alerta de Compactação de Alas no Minidesfile)",
            "url": "https://carnavalesco.com.br/estrela-do-terceiro-milenio-aposta-no-espetaculo-no-minidesfile-e-empolga-no-canto/"
          }
        ]
      }
    }
  },
  {
    "slug": "vai-vai",
    "nome": "Vai-Vai",
    "sigla": "VV",
    "grupo": "especial",
    "cores": [
      "#111827",
      "#f8fafc"
    ],
    "carnavalesco": "Alexandre Louzada e Victor Santos",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 2,
    "enredo": "3 Obás de Xangô: A Mãe Bahia em Cantos, Cores e Memórias",
    "explicacaoEnredo": "Homenageia Dorival Caymmi, Carybé e Jorge Amado (os três Obás de Xangô do Ilê Axé Opô Afonjá) e as grandes matriarcas do candomblé baiano, conectando Salvador ao Quilombo Urbano do Bixiga.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd / Vai-Vai (Sinopse Oficial PDF — Alexandre Louzada e Victor Santos)",
      "url": "https://srzd.com/wp-content/uploads/2026/05/sinopse-do-enredo_Vai-Vai-2027.pdf",
      "topicos": [
        "Transforma o Anhembi em terreiro sob a força de Xangô para celebrar a amizade fraterna e o legado cultural de Dorival Caymmi, Carybé e Jorge Amado — os Três Obás de Xangô — com anuência das famílias e da produtora do documentário homônimo.",
        "Abre nos fundamentos da \"Roma Negra\" (Barroquinha) e do Ilê Axé Opô Afonjá, exaltando Mãe Aninha, Mãe Senhora e Mãe Stella de Oxóssi como guardiãs da ordem dos Obás.",
        "Dedica um setor a cada homenageado: Caymmi (Obá Onikoyi, o mar e a música), Carybé (Obá Onã Xokun, as cores, a capoeira e os terreiros) e Jorge Amado (Obá Arolu, a literatura do povo e a Tenda dos Milagres).",
        "Culmina no reencontro histórico de Jorge Amado com o Vai-Vai (campeão com o escritor em 1988), conectando o Rio Vermelho baiano ao Quilombo Saracura e ao Bixiga."
      ]
    },
    "resumoIA": "Enredo clássico e de fácil identificação cultural. Nos ensaios técnicos de 10/01 e 22/01, acompanhar o canto da comunidade do Bixiga e a Pegada de Macaco.",
    "site": "https://vaivai.com.br",
    "ligaUrl": "https://ligasp.com.br/vai-vai-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=FFypE7bAaE4",
    "instagram": "https://www.instagram.com/vaivaioficial",
    "ficha": {
      "rainhaBateria": "Maria Eduarda Fraga (Madu Fraga)",
      "interprete": "Luiz Felipe",
      "casal": "Pedro Trindade e Mirelly Nunes",
      "comissaoFrente": "Elizeu Correa"
    },
    "wiki": "Vai-Vai",
    "ordemDestaque": [
      "enredo",
      "samba-enredo",
      "harmonia",
      "bateria",
      "mestre-sala-porta-bandeira",
      "evolucao",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Naio Denay, Francis Gabriel, Anderson Neguinho e Danilo Alves",
        "interprete": "Luiz Felipe",
        "letra": "Obá kaô, kabecilê!\nMeu pavilhão tem axé, brilha coroa de rei\nQuilombo Saracura, fogo de Xangô\nBelavistano de fé, baianidade nagô\nAlô Bahia de São Salvador! (bis)\n\nAlafiou!... Realezas nas águas do tempo\nO mar de dendê guardou\nResistência pro renascimento\nCéu trovejou, Edun-ará\nSenhoras mãos assentaram neste chão\nO reino de Oyó criou raiz\nDestino traçado no mar que se abriu\nObás coroados, a consagração\nOxe! Justiça é lei\nNa arte, sagrada missão\n\nÔ ora yê yê ô, odoya Yemanjá\nVai o jangadeiro no balanço desse mar\nMorena Marina do arauto cantador\nMestre cancioneiro, alujá do meu tambor (bis)\n\nUm pincel de luz retratando tradições\nCores e paixões, ritos de magia\nEncarnado verbo amado é milagre em poesia\nQuem provou cravo e canela viu que tem sabor\nQuem sobe a ladeira do Pelô\nTem a mais bela vista do lugar pra sambar\n\nO meu Vai-Vai é coração, amor e paz\nReligião, é algo mais, razão do meu viver\n(Eu sou Bixiga até morrer)",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/vai-vai-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra Oficial 2027)",
            "url": "https://www.letras.mus.br/vai-vai-sp/samba-enredo-2027-3-obas-de-xango-a-mae-bahia-em-cantos-cores-e-memorias/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FFypE7bAaE4"
          }
        ],
        "fontesTexto": "Eleito pela comunidade na rua Rui Barbosa após eliminatórias em três chaves, o Samba 19 (de Naio Denay, Francis Gabriel, Anderson Neguinho e Danilo Alves) é celebrado pela crítica como um dos ápices absolutos da safra de 2027. No Sambarío (Patrick Anderson, nota 10 — \"Que sambaço da Saracura!\"), destaca-se que, mesmo extenso, o samba nunca cansa e transborda achados poéticos marcantes (\"Belavistano de fé\", \"Morena Marina do arauto cantador\", \"Encarnado o verbo amado\") coroados pelo refrão central explosivo \"O meu Vai-Vai é coração, amor e paz / Religião, é algo mais, razão do meu viver\". Segundo o intérprete Luiz Felipe, a obra exigiu apenas ajuste de tom para a rua e devolve à Bela Vista um hino à altura de sua potência vocal.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica Patrick Anderson — Nota 10)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Escolha da Comunidade na Bela Vista)",
            "url": "https://carnavalesco.com.br/povo-escolheu-na-bela-vista-vai-vai-faz-a-escolha-da-comunidade-e-consagra-a-parceria-de-naio-denay/"
          },
          {
            "tipo": "youtube",
            "nome": "Rádio Arquibancada (Análise dos Sambas GE 2027)",
            "url": "https://www.youtube.com/watch?v=p57-ualp4mI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FFypE7bAaE4"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Marcando o retorno de Alexandre Louzada à Saracura ao lado do estreante Victor Santos, o enredo encerra a trilogia cultural do projeto \"Três Obás de Xangô\" (filme, exposição e desfile) com bênção e participação direta das famílias (incluindo conversas com Paloma Amado e a presença de Carolina Caymmi, bisneta de Dorival, nos ensaios e no desfile). A proposta parte da frase de Jorge Amado \"a amizade é o sal da vida\" para erguer um desfile de densa raiz afro-baiana e tolerância religiosa, resgatando a estética grandiosa do Vai-Vai e reconectando a história do Ilê Axé Opô Afonjá à memória preta do Bixiga e do título de 1988.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd / Vai-Vai (Sinopse Oficial PDF Completa)",
            "url": "https://srzd.com/wp-content/uploads/2026/05/sinopse-do-enredo_Vai-Vai-2027.pdf"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Louzada e Victor Santos Detalham Enredo)",
            "url": "https://carnavalesco.com.br/vai-vai-transforma-amizade-candomble-e-arte-em-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Carnavalescos Detalham Enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/vai-vai-carnavalescos-detalham-enredo-para-o-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Setores Oficiais da Sinopse (PDF Vai-Vai 2027)",
            "itens": [
              "Abertura (Setor 01) — \"São Três Obás de Xangô Sentados Ao Lado Do Trono De Mãe Stella De Oxóssi No Ilê Axé Opô Afonjá\": fundação da \"Roma Negra\" na Barroquinha, Mãe Aninha, Mãe Senhora, Mãe Stella e a criação dos Obás de Xangô.",
              "Setor 02 — \"Caymmi: Obá Onikoyi – A Realeza Que Vem Do Mar\": o violão, o canto dos pescadores, o mar da Bahia e a fé no Gantois de Mãe Menininha.",
              "Setor 03 — \"Carybé: Obá Onã Xokun – Caminhos e movimentos às cores\": Héctor Bernabó \"abaianado\", retratando igrejas, terreiros, capoeira e o cotidiano vibrante de Salvador em traços e aquarelas.",
              "Setor 04 — \"Jorge Amado: Obá Arolu – A Palavra Que Eterniza\": Gabriela, Capitães da Areia, Dona Flor, Pelourinho, Tenda dos Milagres e o reencontro do Obá com o Vai-Vai no Bixiga (Rio Saracura)."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "A icônica bateria \"Pegada de Macaco\", sob a batuta de Mestre Tadeu, desponta como um dos maiores destaques dos ensaios de rua \"turbinados\" do Vai-Vai no Bixiga (ao lado de coirmãs como Nenê de Vila Matilde e Mocidade Unida da Mooca). Com bossas e paradinhas empolgantes e ótimo casamento com o carro de som de Luiz Felipe, a bateria levantou a comunidade na Av. Rui Barbosa — com a rainha Madu Fraga em grande sintonia com os ritmistas. O principal ajuste técnico mapeado no primeiro ensaio foi a manobra de entrada no recuo (que levou quase o triplo do tempo previsto devido à interdição parcial da via lateral), ponto já trabalhado para evitar reflexos no andamento.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bateria Pegada de Macaco no 2º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/canto-da-comunidade-e-bateria-sao-destaques-do-segundo-ensaio-de-rua-do-vai-vai/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ajuste de Recuo e Mestre Tadeu no 1º Ensaio)",
            "url": "https://carnavalesco.com.br/com-canto-de-sobra-vai-vai-comeca-a-mostrar-sua-forca-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (1º Ensaio de Rua Completo 2027)",
            "url": "https://www.youtube.com/watch?v=R2-wlW9xzVg"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Disposta a recuperar o décimo perdido em Harmonia em 2026, a comissão do quesito (Ângelo Carmello, Daniela Alves, Penteadinho e Vagnão) trabalha por uma escola mais compacta e coesa. Nos dois primeiros ensaios de rua no Bixiga, o chão da Saracura mostrou enorme vigor: mesmo sob calor abafado na subida da Rui Barbosa, todas as alas cantaram o samba com entrega — com destaque especial para a primeira ala, as Baianas e a Velha-Guarda sustentando o canto inclusive nos pontos mais distantes da bateria e do carro de som.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Canto de Sobra no 1º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/com-canto-de-sobra-vai-vai-comeca-a-mostrar-sua-forca-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Canto da Comunidade no 2º Ensaio de Rua)",
            "url": "https://carnavalesco.com.br/canto-da-comunidade-e-bateria-sao-destaques-do-segundo-ensaio-de-rua-do-vai-vai/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=pBerC9_MQbs"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=VXULBzYAqO4"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Na festa de protótipos realizada na Arena Uirapuru, Alexandre Louzada e Victor Santos explicaram que a concepção de 2027 foge tanto do \"luxo pelo luxo\" quanto do minimalismo excessivo, apostando em coerência narrativa por personagem e no resgate da grandiosidade prática dos carnavais dos anos 1990. Entre os figurinos destacados por Louzada estão a fantasia da bateria — recuperando um estilo clássico de baterias tradicionais — e a ala das crianças, com todos os pilotos já em produção nos ateliês sob ajustes de leveza e ergonomia com a comunidade.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Vai-Vai Revela Fantasias e Resgate dos Anos 90)",
            "url": "https://carnavalesco.com.br/vai-vai-revela-fantasias-e-promete-resgatar-o-estilo-dos-carnavais-passados/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Diferentemente de anos recentes marcados por atrasos, o Vai-Vai acelerou o cronograma na Fábrica do Samba sob a supervisão conjunta de Alexandre Louzada, Victor Santos e do diretor de barracão Marcão. Ainda na época da final de samba-enredo, o presidente Paulo Mello informou que as alegorias já estavam estruturadas em cerca de 60%, e a escola passou a exibir bastidores das esculturas e trabalhos de barracão nas redes sociais projetando um retorno ao padrão visual das grandes campanhas da Saracura.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Bastidores do Trabalho no Barracão do Vai-Vai)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/vai-vai-veja-bastidores-trabalho-feito-no-barracao/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Andamento do Barracão e 60% das Alegorias Estruturadas)",
            "url": "https://carnavalesco.com.br/povo-escolheu-na-bela-vista-vai-vai-faz-a-escolha-da-comunidade-e-consagra-a-parceria-de-naio-denay/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "No segundo ano à frente do pavilhão oficial, o primeiro casal Pedro Trindade e Mirelly Nunes mostrou evolução consistente nos ensaios de rua no Bixiga. Depois de treinar no primeiro ensaio utilizando coletes revestidos com peso extra para simular as fantasias oficiais, a dupla entregou uma apresentação limpa, segura e sincronizada nas simulações de cabine no segundo ensaio — ainda sem grandes arroubos de complexidade, mas com ótimo clímax à frente da bateria e margem clara de crescimento até o desfile.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Casal no 2º Ensaio de Rua do Vai-Vai)",
            "url": "https://carnavalesco.com.br/canto-da-comunidade-e-bateria-sao-destaques-do-segundo-ensaio-de-rua-do-vai-vai/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Treino com Coletes de Peso no 1º Ensaio)",
            "url": "https://carnavalesco.com.br/com-canto-de-sobra-vai-vai-comeca-a-mostrar-sua-forca-para-o-carnaval-2027/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Percorrendo os 480 metros da Avenida Rui Barbosa (extensão muito próxima aos 530 metros da pista do Anhembi), o Vai-Vai demonstrou leveza e regularidade no segundo ensaio de rua sem falhas aparentes de evolução. Três alas coreografadas — incluindo a tradicional primeira ala Kizomba, que ainda preserva parte da coreografia para a avenida — deram fluidez visual ao cortejo, com destaque para a movimentação de ondas nos versos \"Vai o jangadeiro no balanço desse mar\".",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Evolução e Alas Coreografadas no 2º Ensaio)",
            "url": "https://carnavalesco.com.br/canto-da-comunidade-e-bateria-sao-destaques-do-segundo-ensaio-de-rua-do-vai-vai/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ajuste de Percurso e Andamento no 1º Ensaio)",
            "url": "https://carnavalesco.com.br/com-canto-de-sobra-vai-vai-comeca-a-mostrar-sua-forca-para-o-carnaval-2027/"
          }
        ]
      }
    }
  },
  {
    "slug": "academicos-do-tucuruvi",
    "nome": "Acadêmicos do Tucuruvi",
    "sigla": "TUC",
    "grupo": "especial",
    "cores": [
      "#2563eb",
      "#facc15"
    ],
    "carnavalesco": "Nicolas Gonçalves",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 7,
    "enredo": "Ogbódirin, Ògbóni",
    "explicacaoEnredo": "Mergulha na ancestralidade iorubá e na sociedade Ogboni, exaltando a sabedoria dos anciãos, a terra sagrada e o equilíbrio cósmico.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "CARNAVALESCO (Explanação da Sinopse 2027 na Fábrica do Samba)",
      "url": "https://carnavalesco.com.br/tucuruvi-cria-enredo-inedito-sobre-a-sociedade-ogboni-e-revela-detalhes-da-narrativa-para-2027/",
      "topicos": [
        "Sinopse escrita integralmente em forma de oriki (poesia oral tradicional do Oeste Africano), assinada pelo enredista Cleiton Almeida e pelo carnavalesco Nícolas Gonçalves.",
        "Setor 1 — Saudação a Ilè / Onilè (Mãe Terra): princípio de tudo e principal divindade cultuada pela sociedade Ògbóni para garantir equilíbrio e ordem.",
        "Setor 2 — Fundação de Ògbóni e Metalurgia em Ilé-Ifè: o surgimento da irmandade, sua conexão espiritual com Ifá (em diálogo com o desfile de 2024) e a fundição do objeto sagrado Edan (duas figuras humanas unidas por corrente).",
        "Setor 3 — Mistérios e Segredos Sagrados: os ritos fechados, conselhos de proteção e forças poderosas como Orô, Ajabô e as Iyamis, tratados com rigor e respeito.",
        "Setor 4 — Sabedoria e Longevidade (Ogbódirin): o lema 'envelhecer e continuar forte como ferro', projetando luz, prosperidade e ensinamentos ancestrais para o amanhecer no Anhembi."
      ]
    },
    "resumoIA": "Fecha o Grupo Especial no sábado (06/02) com proposta autoral de Nicolas Gonçalves. Ensaios em 10/01 e 23/01 serão chave para validar o canto e o tempo de pista.",
    "ligaUrl": "https://ligasp.com.br/academicos-do-tucuruvi-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=Hdd0oNdfMMA",
    "instagram": "https://www.instagram.com/academicosdotucuruvi",
    "ficha": {
      "carnavalesco": "Nícolas Gonçalves",
      "mestreBateria": "Sergio Henrique Cândido (Serginho)",
      "interprete": "Hudson Luiz",
      "casal": "Luan Caliel e Beatriz Teixeira",
      "comissaoFrente": "Renan Banov"
    },
    "wiki": "Acad%C3%AAmicos_do_Tucuruvi",
    "ordemDestaque": [
      "enredo",
      "bateria",
      "harmonia",
      "evolucao",
      "samba-enredo",
      "fantasia",
      "alegoria",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Thiago Meiners, Thiago Morganti, Cláudio Mattos, Sukata, Wilson Mineiro, André Valencio, Ítalo Pires, André Aranha, Serjão Português, Thiago Piccirillo, Don Souza, Daniel e Rafael Tubino",
        "interprete": "Hudson Luiz",
        "letra": "Vai começar o Oriki (bis)\nOri o apere o... Ori yeye o\nIlê, vou me banhar na tua luz\nA paz que move a vida em teu ventre\nQue nos acolha, nos proteja na cabaça\nE a tristeza se desfaça, seja fruto e semente\nSe moldou a dinastia Ilê-Ifé iorubá\nContam que o rei Obatalá\nEnfrentou Oduduwá, quanto sangue derramou\nNa floresta os oprimidos resistiram\nOnde a cura foi abrigo, saber e fundamento\nClamora o Orunmilá\nE do búzio de Ifá\nEdan é quem comanda o juramento\n\nÉ culto a Orô, evoca Ajabô, Awô Orixá\nNo roncar do Agbá pra afastar todo mal (bis)\nÉ madrugada, é noite de luar...\nSegredos do antigo ritual\n\nO saber foi o preceito que ficou\nA verdade é luz dourada a clarear\nÉ o equilíbrio desejado que reinou\nBonança pro futuro que virá\nOrayêyê ô, mamãe do ouro é Oxum\nOgunhê ô, senhor do ferro é Ogum\nQue o tridente de Exu faça o caminho alafiar\nPra falange do Orun me abençoar\n\nEsse chão é meu Ayê, o meu samba tem poder\nToda areia, todo céu, todo mar traz minha fé (bis)\nA mensagem de Ògbóni para o mundo entender\nOgbódìrin Tucuruvi... axé!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/academicos-do-tucuruvi-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/academicos-do-tucuruvi/samba-enredo-2027-ogobodirin-ogoboni/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=tucuruvi2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=Hdd0oNdfMMA"
          }
        ],
        "fontesTexto": "Assinado pela parceria de Thiago Meiners, Thiago Morganti, Cláudio Mattos, Sukata, Wilson Mineiro, André Valencio, Ítalo Pires, André Aranha, Serjão Português, Thiago Piccirillo, Don Souza, Daniel e Rafael Tubino, o samba recebeu nota 9,9 na análise de Patrick Anderson (Sambarío), apontado como encerramento de chave de ouro no quesito musical do Especial. A crítica elogia a fidelidade à sinopse, a condução segura dos termos em iorubá e o timbre de tenor de Hudson Luiz (especialmente no refrão final 'Esse chão é meu Ayê, o meu samba tem poder'). Na gravação oficial da Liga-SP, o arranjador Ricardo Rigolon ('Chanel') fugiu do óbvio ijexá festivo para criar um arranjo propositalmente 'misterioso', com acordes de tensão e diálogos de pergunta-e-resposta entre cavaquinho e violão de sete cordas. No minidesfile, o portal CARNAVALESCO observou construção cadenciada e forte presença de vozes femininas no carro de som, notando porém que a energia inicial caiu parcialmente ao longo do percurso.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 9,9)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Arranjo misterioso na gravação do audiovisual)",
            "url": "https://carnavalesco.com.br/tucuruvi-canta-forte-e-faz-misterio-na-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Análise do minidesfile da Tucuruvi)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=Hdd0oNdfMMA"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "De volta ao Grupo Especial para encerrar o sábado (06/02/2027), o Acadêmicos do Tucuruvi apresenta o enredo inédito 'Ogbódirin, Ògbóni', desenvolvido por Nícolas Gonçalves e Cleiton Almeida com consultoria cultural de lideranças iorubás (como Chief Aro Awo Agbaye Ajálá Akanni). A proposta funciona como um 'spin-off' espiritual do celebrado desfile de Ifá (2024) — inclusive trazendo uma ala dedicada a Ifá e à chegada do Edan à Terra —, mergulhando na tradicional sociedade político-religiosa Ògbóni, de Ilé-Ifè, guardiã do culto à Mãe Terra (Ilè) e do ideal de longevidade ('envelhecer e continuar forte como ferro'). O terceiro setor, voltado aos ritos e divindades de segredo, foi o maior desafio de pesquisa da dupla para equilibrar potência mística e respeito religioso.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Explanação detalhada dos 4 setores de Ògbóni)",
            "url": "https://carnavalesco.com.br/tucuruvi-cria-enredo-inedito-sobre-a-sociedade-ogboni-e-revela-detalhes-da-narrativa-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Aprofundamento do enredo 2027 na Fábrica do Samba)",
            "url": "https://sasp.com.br/academicos-do-tucuruvi-apresenta-novo-ciclo-de-gestao-e-aprofunda-enredo-do-carnaval-2027-em-encontro-com-a-imprensa/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Conceito e iconografia de Ogbódirin, Ògbóni)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/ogbodirin-ogboni-enredo-academicos-do-tucuruvi-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (O que esperar da Tucuruvi no Carnaval 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/o-que-esperar-do-desfile-tucuruvi-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/Dgu8QnZBKHk/"
          }
        ],
        "blocos": [
          {
            "titulo": "Setores / Estrutura do desfile (4 saudações em oriki)",
            "itens": [
              "Setor 1 — Ilè / Onilè: saudação à Mãe Terra como origem e sustentação da vida, abrindo o cortejo em paleta de cores quentes.",
              "Setor 2 — Fundação e Metalurgia: nascimento da sociedade Ògbóni em Ilé-Ifè, diálogo com Ifá e a fundição em bronze/cobre do sagrado Edan.",
              "Setor 3 — Os Mistérios e o Segredo: conselhos fechados, ritos noturnos e forças ancestrais (Orô, Ajabô, Iyamis) sob cromia mais fechada e solene.",
              "Setor 4 — Sabedoria e Luz de Ògbóni: consagração do lema Ogbódirin em explosão de brilho pensada para dialogar com o nascer do Sol no Anhembi."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Comandada por Mestre Serginho, a 'Bateria do Zaca' mantém sua assinatura cadenciada, mas ajustou o pulso para atender ao pedido do samba de 2027: na gravação do audiovisual da Liga-SP, trabalhou entre 142 e 143 BPM com uma bossa longa e bem marcada. Para o Anhembi, Serginho confirmou a preparação de três arranjos distintos — incluindo uma convenção inédita no refrão do meio e um paradão no encerramento. No minidesfile da Fábrica do Samba, a bateria sustentou o andamento característico e testou com segurança as bossas já ensaiadas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Mestre Serginho detalha BPM e 3 arranjos)",
            "url": "https://carnavalesco.com.br/tucuruvi-canta-forte-e-faz-misterio-na-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Desempenho da Bateria do Zaca no minidesfile)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          },
          {
            "tipo": "youtube",
            "nome": "Diogo Lima (Bateria da Tucuruvi no Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=J-ivAZKPpZ0"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Tucuruvi 2027 Minidesfile e Breques)",
            "url": "https://www.youtube.com/watch?v=fZa6lFG5dIk"
          }
        ],
        "blocos": [
          {
            "titulo": "Perfil rítmico e arranjos previstos",
            "itens": [
              "Andamento registrado na gravação oficial: 142 a 143 BPM.",
              "Planejamento de 3 arranjos diferentes na avenida (bossa extensa, convenção no refrão do meio e paradão de encerramento)."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Sob a direção de Ricardo Fervorini, a preparação de Harmonia aposta em ensaios didáticos específicos todas as terças-feiras com as alas, fazendo leitura comentada da letra para fixar a pronúncia e o sentido das expressões em iorubá. Na gravação da Liga-SP, o coral entregou força destacada pelo presidente Rodrigo Delduque. Já no minidesfile da Fábrica do Samba, a comunidade comprovou boa assimilação das palavras em iorubá sob a condução participativa de Hudson Luiz e de um carro de som com forte coro feminino, embora a manutenção da pressão sonora ao longo de todo o percurso siga como ponto de lapidação.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Trabalho de dicção em iorubá e coral na gravação)",
            "url": "https://carnavalesco.com.br/tucuruvi-canta-forte-e-faz-misterio-na-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação de canto e carro de som no minidesfile)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Tucuruvi 2027 Ao Vivo — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=-XeApYrk9ZM"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Na Festa dos Pilotos realizada na quadra, Nícolas Gonçalves apresentou um conjunto de fantasias com forte identidade 'metalizada' inspirada na milenar metalurgia de Ilé-Ifè e na fundição em bronze dos objetos sagrados de Ògbóni. O carnavalesco experimentou técnicas artesanais sobre acetato — derretido, perfurado e colado — para recriar texturas de fundição metálica na linguagem carnavalesca. Pensadas em 'tapete' visual por bloco, as cores evoluem em progressão narrativa: tons quentes na abertura (Onilè/Terra), estética metálica no segundo setor (Edan), paleta noturna e contida no terceiro setor (Mistérios) e explosão de brilho e luz no encerramento ao amanhecer.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Fantasias metalizadas na Festa dos Pilotos 2027)",
            "url": "https://carnavalesco.com.br/forte-como-o-bronze-tucuruvi-apresenta-fantasias-metalizadas-para-exaltar-a-sociedade-ogboni/"
          }
        ],
        "blocos": [
          {
            "titulo": "Conceito plástico e paleta de cores por setor",
            "itens": [
              "Materialidade: acetato derretido/perfurado e acabamentos metalizados evocando a fundição em bronze e cobre de Ilé-Ifè.",
              "Progressão cromática: cores quentes (Setor 1) -> metais/fundição (Setor 2) -> tons noturnos rebaixados (Setor 3) -> muito brilho e luz solar (Setor 4)."
            ]
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Principal destaque do minidesfile segundo a crítica do CARNAVALESCO, a comissão de frente comandada por Renan Banov transformou a abertura da escola em uma encenação imersiva sobre a origem do ser humano e sua conexão com a natureza e a espiritualidade. O desenho cênico destacou três personagens centrais — caracterizados com pintura corporal, lentes de contato e cabelos estilizados — evoluindo em meio a bailarinos mascarados em figurinos marrons, traduzindo com forte impacto visual o universo místico de Ògbóni.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Criatividade cênica da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Tucuruvi 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=fUgHphiXJ1I"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Retomando a parceria no primeiro pavilhão do Zaca, Luan Caliel e Beatriz Teixeira exibiram no minidesfile total entrosamento, como se não tivessem se separado. Vestidos em tons dourados — com destaque para as correntes na indumentária de Luan, referência direta aos Edans de Ògbóni —, priorizaram segurança na coreografia de evolução, sincronia de olhares, sorrisos e delicadeza no toque das mãos do início ao fim da pista.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação do primeiro casal no minidesfile)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "A Tucuruvi sinalizou no minidesfile uma proposta de evolução diferenciada das demais escolas do Especial, apostando em elevado número de alas coreografadas e pequenas encenações cênicas em praticamente todos os setores, priorizando teatralidade e expressão corporal coletiva. A passagem na Fábrica do Samba contou ainda com grande tripé alusivo aos Edans reforçando a leitura plástica do conjunto.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Alas coreografadas e teatralidade no minidesfile)",
            "url": "https://carnavalesco.com.br/com-criatividade-cenica-tucuruvi-transforma-minidesfile-em-uma-grande-encenacao/"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (Acadêmicos do Tucuruvi — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=KsmuB6sVRzc"
          }
        ]
      }
    }
  },
  {
    "slug": "tom-maior",
    "nome": "Tom Maior",
    "sigla": "TOM",
    "grupo": "especial",
    "cores": [
      "#dc2626",
      "#facc15"
    ],
    "carnavalesco": "Flávio Campello",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 4,
    "enredo": "Eu Sou o Pão da Vida",
    "explicacaoEnredo": "Aborda a história simbólica, sagrada e social do pão na humanidade: do alimento ancestral à partilha, fé e trabalho.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd / Instagram Oficial Tom Maior (Sinopse 2027)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/eu-sou-o-pao-da-vida-leia-a-sinopse-do-enredo-da-tom-maior/",
      "topicos": [
        "O pão como protagonista transversal da trajetória humana — revelando a sociedade entre fé, fome, partilha e poder — em narrativa não estritamente cronológica.",
        "Abertura de grande impacto visual na Revolução Francesa, opondo o luxo da nobreza ('brioches') à revolta popular motivada pela escassez de alimento.",
        "Dimensão política e social: crítica à manipulação do 'pão e circo', às desigualdades históricas e à luta cotidiana do trabalhador.",
        "Encontro inter-religioso do pão como alimento sagrado: além de cristianismo, judaísmo e islamismo, o enredo abrange budismo e hinduísmo (como o pão de arroz ofertado às divindades).",
        "Dimensão afetiva e solidária: o pão como memória de família, tradição transmitida entre gerações e símbolo de acolhimento no combate à fome."
      ]
    },
    "resumoIA": "Desfila em posição nobre no sábado (4ª escola). Acompanhar nos ensaios de 16/01 e 24/01 a resposta da comunidade ao samba e a fluidez de evolução.",
    "ligaUrl": "https://ligasp.com.br/tom-maior-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=1p9QNT8coEA",
    "instagram": "https://www.instagram.com/grestommaior",
    "ficha": {
      "carnavalesco": "Flávio Campello",
      "mestreBateria": "Carlos Alves (Mestre Carlão)",
      "interprete": "Leozinho Nunes",
      "rainhaBateria": "Pâmella Gomes",
      "casal": "Ruhanan Pontes e Ana Paula Sgarbi",
      "comissaoFrente": "Gandhi Tabosa"
    },
    "wiki": "Tom_Maior",
    "ordemDestaque": [
      "enredo",
      "harmonia",
      "bateria",
      "mestre-sala-porta-bandeira",
      "evolucao",
      "samba-enredo",
      "fantasia",
      "alegoria",
      "comissao-de-frente"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fábio Souza e Cláudio Russo",
        "interprete": "Leozinho Nunes",
        "letra": "À mesa, repartindo a união\nSe falta pão, transborda a fome\nMigalhas da nobreza no salão\nÉ o povo quem consome\nSerá que a queda da Bastilha ensinou\nA luta do irmão trabalhador\nQue não perdoa deboche\nMuito mais do que brioche\nA guilhotina fez rolar\nA massa na revolução\nDe grão em grão\nÉ preciso partilhar\n\nÉ na arena onde o circo pega fogo\nDuas partes desse jogo\nAlimento e diversão\nManipulado pelo pão de cada dia\nÉ ilusão, é fantasia\n\nSagrado corpo de Deus\nO pão da vida traduz devoção\nEm cada crença, alcançar\nA fé pra alimentar comunhão\nIdentidade do seu tempo\nTradição que faz história\nDe geração em geração\nPertencimento e afeto\nAlimento predileto da população\n\nOhhh, pão!\nReúne memória, família e sabor\nÔ ô ô\nSomos todos irmãos\nQue na fila do pão\nNunca falte o amor\n\nÉ paixão, razão do meu viver\nVou cantar pro mundo\nTom Maior, amo você",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/tom-maior-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/tom-maior/samba-enredo-2027-eu-sou-o-pao-da-vida/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=tommaior2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=1p9QNT8coEA"
          }
        ],
        "fontesTexto": "A Tom Maior optou por encomendar a obra de 2027 à parceria de Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fábio Souza e Cláudio Russo, que conheceu previamente fantasias e alegorias no barracão para criar um samba acelerado, leve e 'para frente'. O diretor musical Wellington Fernandes ('Beah') trabalhou cavacos e violão de sete cordas para sublinhar as passagens com a palavra 'pão' e potencializar a resposta da arquibancada. Na crítica especializada, porém, a obra divide opiniões: enquanto o CARNAVALESCO ressaltou a melodia ascendente e o forte apelo do refrão de cabeça nos ensaios de rua, Patrick Anderson (Sambarío, nota 9,5 — a menor do Especial) criticou o desequilíbrio estrutural entre texto e melodia, o refrão principal desconectado do enredo e o excesso de rimas em '-ão' (pão, união, salão, revolução, grão, diversão, devoção, comunhão, geração, população, irmãos), creditando o fôlego da gravação ao desempenho vocal de Leozinho Nunes.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Crítica detalhada da safra SP 2027 — Nota 9,5)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bastidores musicais e arranjos na gravação da Liga-SP)",
            "url": "https://carnavalesco.com.br/tom-maior-trabalha-cada-detalhe-para-potencializar-samba-de-eu-sou-o-pao-da-vida/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Rendimento do samba no 2º ensaio de rua)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=1p9QNT8coEA"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu sexto projeto consecutivo na Tom Maior — e celebrando 30 anos de carreira —, Flávio Campello assina 'Eu Sou o Pão da Vida' com a meta declarada de buscar o inédito título do Grupo Especial (após empatar pelo 5º lugar e ficar fora das Campeãs por um décimo em 2026). Apesar do apoio de entidades do setor de panificação, o carnavalesco destacou liberdade criativa total para conduzir o tema por uma vertente social, histórica e espiritual: o desfile abre com uma leitura luxuosa da Revolução Francesa, atravessa a crítica política do 'pão e circo', reúne diferentes fés mundiais (cristianismo, judaísmo, islamismo, budismo e hinduísmo) em torno do pão sagrado e culmina na mensagem de solidariedade, partilha e acolhimento humano.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Flávio Campello detalha narrativa e abertura do desfile)",
            "url": "https://carnavalesco.com.br/tom-maior-transforma-o-pao-em-protagonista-de-desfile-que-sonha-com-a-gloria-inedita/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse oficial de Eu Sou o Pão da Vida)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/eu-sou-o-pao-da-vida-leia-a-sinopse-do-enredo-da-tom-maior/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (O que esperar da Tom Maior no Carnaval 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/o-que-esperar-do-desfile-da-tom-maior-no-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "Tom Maior Instagram (Publicação oficial da sinopse 2027)",
            "url": "https://www.instagram.com/p/DZNPCQgEeqw/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/DgLCCi5hDq4/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos narrativos confirmados por Flávio Campello",
            "itens": [
              "Abertura histórica e luxuosa: Revolução Francesa, contraste entre as migalhas da nobreza e a massa trabalhadora em revolução.",
              "Crítica política: a arena do 'pão e circo' como metáfora de manipulação social e luta por dignidade.",
              "Sagrado inter-religioso: o pão como corpo sagrado, devoção e comunhão em cristianismo, judaísmo, islamismo, budismo e hinduísmo.",
              "Afeto e partilha: memória afetiva, tradição familiar e combate à fome na 'fila do pão' como celebração de fraternidade."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando do presidente e mestre Carlão, a bateria 'Tom 30' gravou o audiovisual da Liga-SP a 145 BPM com duas bossas enxutas e definidas para privilegiar a clareza do samba-enredo — com uma convenção principal destacada pelo diretor musical Beah em diálogo direto com as cordas. Com ensaios específicos toda terça-feira e gerais aos domingos, a bateria sustentou andamento cadenciado e repetiu suas bossas exaustivamente nos ensaios de rua da Rua Sérgio Tomás (chegando a executar o trajeto de ida e volta mesmo sob chuva forte no segundo treino).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Mestre Carlão revela 145 BPM e opções de bossas)",
            "url": "https://carnavalesco.com.br/tom-maior-trabalha-cada-detalhe-para-potencializar-samba-de-eu-sou-o-pao-da-vida/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Desempenho da Tom 30 no 2º ensaio de rua)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Tom Maior 2027 — Minidesfile Bateria Tom 30)",
            "url": "https://www.youtube.com/watch?v=l9sR0HF5Uy4"
          },
          {
            "tipo": "youtube",
            "nome": "Diogo Lima (Tom Maior 2027 — Bateria no Lançamento)",
            "url": "https://www.youtube.com/watch?v=xomnRo2uOHs"
          }
        ],
        "blocos": [
          {
            "titulo": "Parâmetros técnicos da Bateria Tom 30",
            "itens": [
              "Andamento na gravação oficial da Liga-SP: 145 BPM.",
              "Estrutura na gravação: 2 bossas definidas em diálogo com cavacos e violão 7 cordas, ampliando convenções nos ensaios de rua."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Dirigida por Érica Ferreira (que também chefia o Carnaval), a Harmonia da Tom Maior construiu uma rotina técnica rigorosa: a escola utiliza os 560 a 580 metros da Rua Sérgio Tomás para simular integralmente o Anhembi — com corpo próprio de avaliadores — e já contava com cerca de 85% dos componentes cantando a obra desde julho/agosto. Tanto no primeiro ensaio de rua (~1.000 componentes) quanto no segundo (~715 componentes sob chuva e frio), o canto forte e o entrosamento da reformulada ala musical comandada por Leozinho Nunes e Beah foram os principais pontos elogiados pela cobertura do CARNAVALESCO.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Análise do 1º ensaio de rua na Rua Sérgio Tomás)",
            "url": "https://carnavalesco.com.br/tom-maior-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Canto forte sob chuva no 2º ensaio de rua)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          },
          {
            "tipo": "youtube",
            "nome": "CARNAVALESCO (Tom Maior 2027 — Ala a Ala no Ensaio de Rua)",
            "url": "https://www.youtube.com/watch?v=niczUV4UVL8"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Tom Maior 2027 Ao Vivo — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=pnL7ljE2kR4"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Um dos trunfos mais sólidos da Tom Maior, o primeiro casal Ruhanan Lucas (Pontes) e Ana Paula Sgarbi chegou aos ensaios de rua com a coreografia praticamente pronta, faltando apenas o ajuste de tempo ao peso final das fantasias. Em entrevista ao CARNAVALESCO, revelaram que defenderão um personagem-síntese ligado à cabeça do desfile e assumidamente clássico ('o verdadeiro mestre-sala na pista'), vestindo uma indumentária menos monocromática do que a de 2026 e extremamente rica nos detalhes vistos de perto. Nos ensaios sob garoa e frio na Rua Sérgio Tomás, impressionaram pela cumplicidade, alinhamento e segurança ao desfraldar o pavilhão.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Entrevista com Ruhanan e Ana Paula sobre 2027)",
            "url": "https://carnavalesco.com.br/primeiro-casal-da-tom-maior-demonstra-sintonia-e-companheirismo-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação do casal nos ensaios de rua)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Com seis ensaios de rua programados antes do Carnaval na Rua Sérgio Tomás (reproduzindo metragem e marcações de alegorias do Anhembi), a Tom Maior busca chegar ao 1º ensaio técnico de janeiro com 95% do desfile calibrado. Nos treinos acompanhados pelo CARNAVALESCO, a escola se mostrou compacta e bem alinhada entre fileiras, com destaque para a ala coreografada na segunda marcação de alegoria, o uso de adereços de mão para dar colorido e movimento e a interação corporal dos componentes levantando os braços no compasso ascendente do samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Evolução compacta e ala coreografada no 2º ensaio)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Simulação de 580m do Anhembi no 1º ensaio de rua)",
            "url": "https://carnavalesco.com.br/tom-maior-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Tom Maior 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=Q0Lb5dKkqPU"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob a coordenação do coreógrafo Gandhi Tabosa, a comissão de frente da Tom Maior manteve nos primeiros ensaios de rua uma postura protocolar e reservada — sem revelar spoilers cênicos do enredo —, trabalhando com cerca de dez bailarinos os movimentos obrigatórios de saudação ao público, apresentação da escola e sincronia rítmica com a letra do samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação da comissão de frente no 2º ensaio de rua)",
            "url": "https://carnavalesco.com.br/sob-chuva-e-frio-tom-maior-mantem-ensaio-e-faz-comunidade-cantar-alto/"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Os pilotos das fantasias desenhadas por Flávio Campello foram revelados em setembro para lideranças e departamentos da Tom Maior. O carnavalesco confirmou aposta deliberada no luxo e no impacto plástico — apoiado pelo presidente Carlão —, começando pelo visual grandioso de época da Revolução Francesa na abertura e estendendo-se ao detalhamento clássico das indumentárias de segmentos como o primeiro casal.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Apresentação dos pilotos de fantasias 2027 da Tom Maior)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/tom-maior-historia-comeca-a-sair-do-papel-e-se-transforma-em-realidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Flávio Campello fala sobre luxo e visual do projeto)",
            "url": "https://carnavalesco.com.br/tom-maior-transforma-o-pao-em-protagonista-de-desfile-que-sonha-com-a-gloria-inedita/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Bastidores dos pilotos de fantasias 2027)",
            "url": "https://www.instagram.com/reel/Dc4fHiGBJxl/"
          }
        ]
      }
    }
  },
  {
    "slug": "barroca-zona-sul",
    "nome": "Barroca Zona Sul",
    "sigla": "BZS",
    "grupo": "especial",
    "cores": [
      "#16a34a",
      "#ec4899"
    ],
    "carnavalesco": "Pedro Magoo",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 3,
    "enredo": "Elekô Obá Xirê",
    "explicacaoEnredo": "Exalta a força feminina ancestral, a festa dos orixás (Xirê) e a realeza das águas e das matas na cultura afro-brasileira.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Tradição de chão forte e bateria competitiva. Os ensaios de 09/01 e 23/01 permitirão avaliar o rendimento musical na pista do Anhembi.",
    "ligaUrl": "https://ligasp.com.br/barroca-zona-sul-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=pyu4DJwx1V8",
    "instagram": "https://www.instagram.com/barrocazsoficial",
    "ficha": {
      "mestreBateria": "Fernando Augusto Andrade Souza",
      "carnavalesco": "Pedro Alexandre Alves de Lacerda (Magoo)",
      "rainhaBateria": "Juliana Salimeni dos Santos Correia (Juju)",
      "casal": "Cleydson Ferreira da Silva e Lenita Magrini Karpukha",
      "comissaoFrente": "Fábio Cristóvão Rodrigues de Lima (Chris Brasil)"
    },
    "wiki": "Barroca_Zona_Sul",
    "ordemDestaque": [
      "bateria",
      "harmonia",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Thiago Meiners, Claudio Mattos, Sukata, Morganti, Fernando Negão, Daniel, Leonardo, Daniel Paixão, Jonathan Tenório, André Braga, Wilson Mineiro, Herval Neto, Daniel Rizzo e Tubino Valencio",
        "interprete": "",
        "letra": "(Traz folha de palmeira, vem cantar pra Mãe Obá!)\nObá xirê, orò Obá, eléèkó a já òsì (bis)\nA caçadora do povo Nagô chegou\nAlabê bate o tambor...\nPra comandante do meu caminhar\nIncorpora o teu axé\nSenhora da minha fé\nQue jamais vai se curvar\n\nÔôôôôô...\nNão teme quebranto, guerreira mulher\nQuem enfrenta não fica de pé\nQuando a luta se mostra leal\nFúria que atravessa a corredeira\nNa magia feiticeira, feminina e ancestral\n\nMãe Iyami Agbá! Mãe Iyami Agbá!\nErgue a espada e a liberdade\nEis o amor que Xangô despertou\nNa rainha de Elekô, calmaria pra tempestade\n\nSenhora do metal avermelhado\nA lealdade que insiste em ficar\nNa desilusão desse palácio\nSer forte é saber continuar\nObá Iê! Revolução em forma de mulher\nIê Obá... É correnteza sempre a desaguar\nDas águas que abençoam o meu samba\nRenasce da lama\nE todo dia é quarta-feira pra cantar!\n\nObá Iê, Mamãe! Barroca é teu congá\nEm noite de xirê... É tempo de Alafiá\nQue toda preta seja dona dos ofás\nBato cabeça à General das Yabás",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/barroca-zona-sul-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/barroca-zona-sul/samba-enredo-2027-eleko-oba-xire/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=barroca2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=pyu4DJwx1V8"
          }
        ],
        "fontesTexto": "Encomendado à longeva parceria liderada por Thiago Meiners, Cláudio Mattos, Sukata, Morganti, Mestre Fernando Negão e parceiros, o samba consolidou-se como um dos grandes destaques da safra 2027. Patrick Anderson (Sambarío, nota 9,9) elogia a consistência da fórmula verde e rosa — dois refrões de enorme peso combinados a um falso refrão na primeira parte, à semelhança de Iansã (2025) —, destacando o vigor da dupla Dodô Ananias e Rafael Tinguinha. Na gravação da Liga-SP, o diretor musical Tonn Queiroz priorizou a 'palma da mão de macumba' e o protagonismo dos tambores (evitando cordas ou metais que descaracterizassem o tema). Embora a primeira demo tenha parecido abaixo dos dois anos anteriores, o CARNAVALESCO ressaltou enorme crescimento de pista no minidesfile, com explosão no refrão de cabeça e nos versos finais ('Obá iê, revolução em forma de mulher').",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 9,9)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Crescimento do samba no minidesfile da Barroca)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Tonn Queiroz e intérpretes detalham gravação da Liga-SP)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-grava-samba-que-encerra-trilogia-de-yabas/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "CARNAVALESCO (Lançamento do samba 2027 na Arena Neguinha)",
            "url": "https://www.youtube.com/watch?v=nmY4_xtoYkU"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Embalada pelo histórico 5º lugar em 2026 (melhor posição desde 1990), a Barroca Zona Sul — 3ª escola de sexta-feira (05/02/2027) — encerra sua trilogia afro-religiosa dedicada às esposas de Xangô sob a assinatura de Pedro Alexandre (Magoo), agora celebrando Obá em 'Elekô Obá Xirê – A Força da Mulher que Não se Curva'. Segundo os criadores e a comissão de carnaval, o diferencial em relação a Iansã (2025, focado num itã específico) e Oxum (2026, centrado na orixá) é o forte recorte social e de exaltação da mulher preta: a narrativa une a orixá das águas revoltas, a lendária sociedade feminina Elekô, a caçadora guerreira do povo nagô e a resistência cotidiana feminina frente às adversidades.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Barroca completa trilogia com Obá em 2027)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-completa-trilogia-e-tera-oba-como-enredo-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Magoo e compositores explicam o recorte social do enredo)",
            "url": "https://carnavalesco.com.br/batendo-cabeca-a-general-das-yabas-barroca-apresenta-samba-enredo-para-exaltar-oba-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (O que esperar da Barroca após o 5º lugar histórico)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/o-que-esperar-da-barroca-zona-sul-apos-o-resultado-historico-no-anhembi/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/DdUb2dGBiga/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos conceituais do encerramento da trilogia",
            "itens": [
              "Fechamento da trilogia das yabás ligadas a Xangô (após Iansã em 2025 e Oxum em 2026).",
              "Recorte social e feminista negro: 'A Força da Mulher que Não se Curva', evocando Obá como símbolo de lealdade, coragem e liderança.",
              "Simbologia ancestral: a sociedade Elekô, a espada e o metal avermelhado, as corredeiras e a dimensão humana de Obá antes da divinização (antecipada pela comissão de frente)."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando de Mestre Fernando Negão (também coautor do samba-enredo), a bateria 'Tudo Nosso' gravou o audiovisual da Liga-SP entre 142 e 144 BPM, mantendo o naipe especial de tambores introduzido no ciclo anterior para potencializar a identidade afro-religiosa. Para o Anhembi, o mestre projeta duas a três bossas bem encaixadas ao caráter aguerrido da obra. Tanto no primeiro ensaio de rua na Vila Guarani quanto no minidesfile da Fábrica do Samba, a bateria foi apontada pelo CARNAVALESCO como destaque pela criatividade dos arranjos dentro do andamento, paradinhas promissoras e descontração dos ritmistas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Mestre Fernando Negão revela BPM, tambores e bossas)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-grava-samba-que-encerra-trilogia-de-yabas/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bateria Tudo Nosso se destaca no 1º ensaio de rua)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Arranjos criativos no minidesfile da Fábrica do Samba)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Barroca 2027 — Minidesfile e Breques)",
            "url": "https://www.youtube.com/watch?v=KVrruplmtk4"
          },
          {
            "tipo": "youtube",
            "nome": "Barroca Zona Sul Oficial (Ensaio de Rua da Bateria)",
            "url": "https://www.youtube.com/watch?v=zvQLQYWtYmk"
          }
        ],
        "blocos": [
          {
            "titulo": "Parâmetros técnicos da Bateria Tudo Nosso",
            "itens": [
              "Andamento registrado na gravação oficial: 142 a 144 BPM.",
              "Diferencial tímbrico: manutenção e protagonismo do naipe de tambores africanos.",
              "Convenções previstas: 2 bossas consolidadas com possibilidade de 3ª bossa no Anhembi."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A comunidade verde e rosa chega altamente motivada pelo retorno ao Desfile das Campeãs e apresentou um dos cantos mais consistentes da pré-temporada. Na gravação da Liga-SP, a escola levou a lotação máxima de 60 componentes no coral (priorizando vozes femininas no carro de som). No único ensaio de rua do ciclo (na Vila Guarani, diante do calendário mais curto), todas as alas presentes — incluindo baianas, passistas e ala infantil — cantaram com a letra na ponta da língua; no minidesfile, Dodô Ananias e Rafael Tinguinha conduziram com segurança a explosão do refrão principal. A diretora Angélica Barbosa confirmou que os ajustes finos serão concentrados na quadra até os ensaios técnicos de 9 e 23 de janeiro.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Canto da comunidade é destaque no 1º ensaio de rua)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Rendimento vocal e explosão no minidesfile)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (Barroca Zona Sul — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=v7cSn2wUKZA"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Liderada por Chris Brasil com elenco de 20 integrantes, a comissão de frente foi um dos grandes destaques do minidesfile e já antecipou sua linha conceitual para o Anhembi: para evitar repetições visuais no fecho da trilogia das yabás, o coreógrafo revelou que retratará a trajetória de Obá *antes* de sua consagração como divindade, explorando sua vivência terrena. Na prévia da Fábrica do Samba, apresentou encenação em dois atos — marcação coreográfica no samba seguida de ato teatral em que bailarinos em roupas multicoloridas erguiam aos céus a figura de Obá (vestida de marrom com espada) — escoltada por um tripé com três representações da orixá e um grande letreiro laranja.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Criatividade da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Chris Brasil revela recorte cênico de Obá no ensaio de rua)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "No segundo ano juntos no primeiro pavilhão, Cley Ferreira e Lenita Magrini mantêm rotina intensa de condicionamento com preparadora física e uso de coletes de peso sob vento, sol e chuva para simular o Anhembi — visando chegar ao ensaio técnico com 85% da apresentação oficial pronta. No minidesfile da Fábrica do Samba, vestiram tons de marrom-barro alusivos a Obá e priorizaram o rigor dos movimentos obrigatórios, com destaque para os giros velozes e 'hipnotizantes' de Lenita acompanhados com precisão por Cley.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação do bailado de Cley e Lenita no minidesfile)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Preparação física e de pista do casal no ensaio de rua)",
            "url": "https://carnavalesco.com.br/barroca-zona-sul-realiza-primeiro-ensaio-de-rua-com-destaque-para-o-canto-da-comunidade/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "No minidesfile da Fábrica do Samba, os componentes da Barroca Zona Sul evoluíram com naturalidade no compasso da bateria e do canto forte, sem ocorrências que comprometessem o andamento, conduzindo inclusive com fluidez o grande letreiro laranja posicionado logo atrás da comissão de frente.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação de evolução e fluidez no minidesfile)",
            "url": "https://carnavalesco.com.br/crescimento-do-samba-enredo-e-criatividade-da-comissao-de-frente-se-sobressaem-no-minidesfile-da-barroca-zona-sul/"
          }
        ]
      }
    }
  },
  {
    "slug": "camisa-verde-e-branco",
    "nome": "Camisa Verde e Branco",
    "sigla": "CVB",
    "grupo": "especial",
    "cores": [
      "#15803d",
      "#f8fafc"
    ],
    "carnavalesco": "Marcus Ferreira",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 7,
    "enredo": "Ajuruetês: O voo da Terra Brazil",
    "explicacaoEnredo": "Através do voo mítico dos papagaios (ajuruetês), celebra a fauna, os povos originários e as cores fundadoras da Terra Brasil.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd / CARNAVALESCO (Texto Oficial do Enredo 2027)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/camisa-verde-e-branco-revela-enredo-carnaval-2027/",
      "topicos": [
        "O papagaio ('ajuruetê') como metáfora tropicalista, irreverente e popular da brasilidade, reunindo espécies como Verdadeiros, Chauás, Juruebas, Acuraus, Aparás e Cara-Roxa/Maragatos.",
        "Contraposição identitária entre o 'Brazil com Z' (visão estrangeirizada, colonial e domesticada) e o 'Brasil com S' (autêntico, falador, malandreado e livre).",
        "Crítica de 526 anos ao apagamento cultural e ao tráfico de animais silvestres, conectando fauna nativa, história colonial e literatura (Caramuru, Maurício de Nassau, Macunaíma).",
        "Aposta estratégica na contramão da predominância de enredos afro-religiosos em 2027, inspirada na leveza do 'Caju' de Marcus Ferreira para fechar a sexta-feira ao amanhecer."
      ]
    },
    "resumoIA": "Fecha a sexta-feira (05/02) com assinatura de Marcus Ferreira. Observar nos ensaios de 16/01 e 22/01 a disciplina de cronômetro e o vigor da Harmonia.",
    "ligaUrl": "https://ligasp.com.br/camisa-verde-e-branco-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=7HSoqS1LGiQ",
    "instagram": "https://www.instagram.com/camisaverdeweb",
    "ficha": {
      "carnavalesco": "Marcus Ferreira",
      "rainhaBateria": "Sophia Ferro",
      "casal": "Marquinhos e Lissandra Groothers",
      "comissaoFrente": "Anderson Rodrigues"
    },
    "wiki": "Camisa_Verde_e_Branco",
    "ordemDestaque": [
      "enredo",
      "harmonia",
      "bateria",
      "samba-enredo",
      "evolucao",
      "fantasia",
      "alegoria",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Claudio Russo, Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fabio Souza, Luis Jorge, Dr",
        "interprete": "",
        "letra": "Auê, Tupyndorama!\nGanhou fama pelos mares\nDe sabores e falares: cara roxa e apará\nTestemunharam esse tal descobrimento\nPapagaio pelo vento, falatório se expandiu\nO rei mandou até fazer um benzimento\nCertidão de nascimento\nDescreveu o voo da Terra Brazil\n\nMas entre asas e penas coloridas\nO Jurueba encontrou o Acarau\nNeste recanto que encantos mil abriga\nA flor mais linda fascinou Caramuru\n\nÊh, êh, Chauá!\nAnakã foi apressado\nÊh! Êh! Chauá!\nGanhou asas pra voar (bis)\n\nO fofoqueiro abre o bico e sai da toca\nCurumim a mata invoca\nPro seu canto ecoar\nLevaram aos montes, parece bravata\nEmbasbacado viu Maurício de Nassau\nSerá que o demônio habita a mata?\nPapagaio de pirata ou arcanjo tropical?\n\nMacunaíma, vai, meu louro, dá o pé!\nPapagaiando, ele tem ginga do Zé\nMalandreando, a Barra Funda vem\nE a Furiosa não tem pena de ninguém (bis)\n\nNo alvorecer do Verde Eldorado\nTão lindo cenário, ajuruetê... (bis)\nEu sou Camisa por onde for\nCarrego no Trevo o meu grande amor",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/camisa-verde-e-branco-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/camisa-verde-branco-sp/samba-enredo-2027-ajuruetes-o-voo-da-terra-brazil/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=camisa2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=7HSoqS1LGiQ"
          }
        ],
        "fontesTexto": "Encomendado à mesma parceria vitoriosa dos últimos carnavais (Cláudio Russo, Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fábio Souza, Luís Jorge, Dr. Élio e Bruno Giannelli), o samba marca uma virada estética em relação à pegada densa e agressiva de Exu (2026): segundo o diretor musical Armando Polêmico, trata-se de uma obra mais melódica, tropical e cadenciada, com destaque para a preparação 'Malandreando a Barra Funda vem / E a Furiosa não tem pena de ninguém'. Na crítica de estúdio (Sambarío, nota 9,6), Patrick Anderson avalia que a poesia delicada se sobressai mais que a melodia e aponta leve desentrosamento inicial entre os estreantes Tuninho Júnior e Grazzi Brasil, definindo-o como samba típico de fim de madrugada. Na pista do minidesfile, porém, o CARNAVALESCO destacou justamente a reviravolta do carro de som — com atuação expressiva e personalidade de Grazzi Brasil ao lado de Tuninho — elevando bastante o potencial da obra ao vivo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 9,6)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Ala musical eleva potencial do samba no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bastidores da criação e perfil melódico do samba 2027)",
            "url": "https://carnavalesco.com.br/malandreado-camisa-verde-e-branco-apresenta-samba-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=7HSoqS1LGiQ"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Fechando a sexta-feira (05/02/2027) sob a estreante assinatura do carnavalesco carioca Marcus Ferreira, o Camisa Verde e Branco escolheu conscientemente remar na contramão das demais escolas do Grupo Especial: como revelou o vice-presidente e diretor de Carnaval João Victor Ferro, diante da forte concentração de enredos afro-religiosos em 2027, a escola buscou uma proposta tropicalista, bem-humorada e leve (inspirada no sucesso de 'Pede Caju que Dou', de Marcus na Mocidade-RJ). 'Ajuruetês – O Voo da Terra Brazil' usa a figura do papagaio para revisitar 526 anos de história, criticar o tráfico de fauna e confrontar o 'Brazil com Z' domesticado com o 'Brasil com S' matreiro, malandro e impossível de calar.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Voo pela brasilidade — conceito de Ajuruetês)",
            "url": "https://carnavalesco.com.br/voo-pela-brasilidade-camisa-verde-e-branco-anuncia-ajuruetes-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Marcus Ferreira e diretoria explicam estratégia do enredo)",
            "url": "https://carnavalesco.com.br/malandreado-camisa-verde-e-branco-apresenta-samba-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Camisa Verde e Branco — o que esperar do Trevo em 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/camisa-verde-e-branco-o-que-esperar-do-trevo-no-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/Dej4BQ3BDxt/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos conceituais de Ajuruetês",
            "itens": [
              "Mosaico de aves e brasilidade: Verdadeiros, Chauás, Juruebas, Acuraus, Aparás e Cara-Roxa testemunhando o 'descobrimento'.",
              "Crítica colonial e ecológica: tráfico de animais silvestres e o olhar estrangeiro de cronistas e de Maurício de Nassau ('papagaio de pirata ou arcanjo tropical?').",
              "Malandragem e identidade: do Caramuru e Macunaíma à ginga da Barra Funda, encerrando a sexta-feira com leveza ao amanhecer."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob a liderança de Mestre Jeyson Ferro, a bateria 'Furiosa' da Barra Funda mostrou no minidesfile a preservação de sua assinatura rítmica tradicional, marcada pela batida de caixa característica, somada a bossas que dialogaram positivamente com o caráter alegre e cadenciado do samba-enredo. A diretoria musical também destacou que o verso 'E a Furiosa não tem pena de ninguém' será fortemente explorado em pista; à frente dos ritmistas, a rainha Sophia Ferro esbanjou samba no pé e interação com o público.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Desempenho da Furiosa no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          },
          {
            "tipo": "youtube",
            "nome": "Diogo Lima (Bateria do Camisa Verde e Branco no Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=zM2JEHdFxNk"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Camisa Verde e Branco 2027 — Minidesfile Breques)",
            "url": "https://www.youtube.com/watch?v=Zd6PxSjBANE"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A avaliação do minidesfile pelo CARNAVALESCO apontou um contraste claro: enquanto o carro de som liderado pelos estreantes Grazzi Brasil (com voz de grande destaque na pista) e Tuninho Júnior sustentou o rendimento musical com segurança e entrosamento, o canto coletivo da comunidade ainda não alcançou o vigor esperado em determinados trechos da obra, configurando-se como o principal ponto de atenção para o avanço dos ensaios na Barra Funda.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Análise de harmonia e carro de som no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Camisa Verde e Branco 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=S16ZVSrKLB4"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Camisa Verde e Branco 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=_25slECOCgs"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Anderson Rodrigues, a comissão de frente apresentou no minidesfile bailarinos com figurinos coloridos executando movimentos sincronizados de lateralidade e leveza que evocavam a sensação de voo das aves retratadas no enredo. Embora ainda guardando surpresas para o desfile oficial, realizou uma passagem correta e visualmente vibrante.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Em seu segundo ano de parceria, Marquinhos Santos e Lyssandra Grooters foram um dos grandes pontos altos do minidesfile do Trevo: antes mesmo da largada, emocionaram a Fábrica do Samba ao bailar nos hinos históricos e cumprimentar o eterno 'Casal Soberano' (Gabi e Vivi). Na pista, exibiram dança aguerrida, coreografia bem definida, simpatia e execução segura de todos os movimentos obrigatórios.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Destaque do primeiro casal no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Na passarela da Fábrica do Samba, o Camisa Verde e Branco realizou passagem tranquila, organizada e sem intercorrências, com os componentes priorizando a dança solta e espontânea no ritmo do samba-enredo em vez de coreografias engessadas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação de evolução no minidesfile)",
            "url": "https://carnavalesco.com.br/ala-musical-do-camisa-verde-e-branco-eleva-potencial-do-samba-enredo-no-minidesfile/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Em visita aos bastidores da Fábrica do Samba, a reportagem do SRzd mostrou os trabalhos acelerados no barracão do Camisa Verde e Branco sob a direção artística de Marcus Ferreira, com equipes avançando na construção plástica das alegorias e fantasias voltadas ao universo tropicalista e colorido de 'Ajuruetês'.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Bastidores e preparativos no barracão para 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/camisa-verde-e-branco-veja-preparativos-barracao-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Vídeo dos preparativos no barracão)",
            "url": "https://www.instagram.com/reel/Df17ygJh6W6/"
          }
        ]
      }
    }
  },
  {
    "slug": "colorado-do-bras",
    "nome": "Colorado do Brás",
    "sigla": "COL",
    "grupo": "especial",
    "cores": [
      "#dc2626",
      "#f8fafc"
    ],
    "carnavalesco": "David Eslavick",
    "dataDesfile": "06/02/2027 (Sábado)",
    "ordem": 6,
    "enredo": "Ojuara: O Homem que Desafiou o Diabo",
    "explicacaoEnredo": "Inspirado no cordel e na cultura popular nordestina, narra as peripécias do valente Ojuara em seu duelo lendário contra o Diabo.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "Site Oficial Colorado do Brás / SRzd (Texto Oficial do Enredo 2027)",
      "url": "https://www.coloradodobras.com.br/colorado-do-bras/carnavais/carnaval-2027",
      "topicos": [
        "Baseado no romance 'As Pelejas de Ojuara' (Nei Leandro de Castro) e no filme 'O Homem que Desafiou o Diabo' (Moacyr Góes), narrando a metamorfose de Zé Araújo em Ojuara.",
        "Da opressão à libertação: o caixeiro-viajante livre preso a um casamento forçado e ao balcão do sogro 'vira-se pelo avesso', quebra as amarras e ganha a estrada.",
        "O sertão como território mítico, lúdico e fantástico: cobras simbólicas, Pavão Misterioso, Pretos Velhos, cantadores, cabarés, coronéis arrogantes, bois mandingueiros, monstros, moedas malditas e o próprio Satanás.",
        "A utopia de São Saruê: terra de fartura e sonho onde 'as pedras são de rapadura e os rios correm de leite e mel', coroando uma fábula brasileira de autoconhecimento e coragem de rir do medo."
      ]
    },
    "resumoIA": "Enredo leve, bem-humorado e de comunicação direta. Ensaios técnicos em 09/01 e 24/01 mostrarão a aderência do samba na pista.",
    "ligaUrl": "https://ligasp.com.br/colorado-do-bras-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=nOEwK6obGvQ",
    "instagram": "https://www.instagram.com/coloradodobras_oficial",
    "ficha": {
      "carnavalesco": "David Eslavick",
      "mestreBateria": "Fabio Américo",
      "interprete": "Léo do Cavaco",
      "rainhaBateria": "Thalita Gaustelli",
      "casal": "Bruno Mathias e Jéssica Barbosa",
      "comissaoFrente": "Paula Gasparini"
    },
    "wiki": "Colorado_do_Br%C3%A1s",
    "ordemDestaque": [
      "enredo",
      "samba-enredo",
      "harmonia",
      "bateria",
      "evolucao",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Henrique do HC, Abraão Santos, André Mattos, Marcus Lopes, Hyder Oliveira, Léo Augusto, Anderson Monks e Roberto Holanda",
        "interprete": "Léo do Cavaco",
        "letra": "Eu quero ver a terra seca tremer\nÉ Ojuara cabra macho pra valer\nNo arrudeio aperreado vem o Brás\nA Colorado espanta até o Satanás\n\nVem ponteando a viola\n\"Homi\" fagueiro, malandragem de cordel\nNo chão rachado ele caminha, o casco engrossa\nO viajeiro do sertão fez \"mundaréu\"\nNo seu cangote a serpente deu o nó\nUma bodega parecia xilindró\nChega dia quando a peste \"arriégua\"\nPega a trouxa e passa a régua\nRumo a São Saruê...\nO \"preto véio\" na fumaça do cachimbo\n\"Oh mizifio\", mil pelejas pra vencer\n\nO cão tinhoso arrepiou o espinhaço\nQuando viu o caboclo brabo, violeiro que contou\n\"Aguniado\"... \"esbugaiou\" os \"zóio\" da onça\nExpulsou \"inté\" a sombra e o cangaço encantou\n\nXodó danado nas veredas, um chamego\nLhe deu um cheiro a linda flor do cabaré\nEm cada gole manifesta poesia\n\"Destila\" valentia ante tudo o que vier\nO cavaleiro que se topa com a morte\nNão tem revólver, é na base do facão\nNo paraíso sertanejo não há fome\nSagrada seja Canaã do meu sertão\n\nEu quero ver a terra seca tremer\nÉ Ojuara cabra macho pra valer\nNo arrudeio aperreado vem o Brás\nA Colorado espanta até o Satanás",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/colorado-do-bras-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/colorado-do-bras/samba-enredo-2027-ojuara-o-homem-que-desafiou-o-diabo/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=colorado2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=nOEwK6obGvQ"
          }
        ],
        "fontesTexto": "Retornando ao formato de eliminatórias após dois anos, a Colorado consagrou pela força da comunidade a obra de Henrique do HC, Abraão Santos, André Mattos, Marcus Lopes, Hyder Oliveira, Leo Augusto, Anderson Monks e Roberto Holanda. Na avaliação de Patrick Anderson (Sambarío, nota 9,9), é 'um dos sambas favoritos de todo o ano', dono de uma das letras mais criativas e originais da safra pela construção regionalista singular do refrão central ('O cão tinhoso arrepiou o espinhaço...') e pela explosão do refrão principal na voz irretocável de Léo do Cavaco. Na gravação do audiovisual da Liga-SP, o diretor musical Marcio Chuster ('Bijú') trouxe o sertão para o arranjo usando zabumba e triângulo no alusivo e a **sanfona do início ao fim** da faixa, casada ao cavaco e violão de sete cordas — combinação que também levantou a pista no minidesfile.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 9,9)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Sanfona, zabumba, xote e baião na gravação da Liga-SP)",
            "url": "https://carnavalesco.com.br/com-xote-e-sanfona-colorado-do-bras-traz-o-nordeste-para-a-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Rendimento alegre e suingado no minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=nOEwK6obGvQ"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu terceiro trabalho consecutivo na Colorado do Brás (6ª escola de sábado, 06/02/2027), David Eslavick leva ao Anhembi 'Ojuara — O Homem que Desafiou o Diabo', buscando superar o elogiado impacto plástico de 'A Bruxa Está Solta' (2026). Em entrevista ao CARNAVALESCO, o carnavalesco definiu o projeto como uma fábula genuinamente brasileira de autoconhecimento e superação: fugindo do regionalismo literal, a estética vai fundir manifestações nordestinas (cordel, xaxado, sertão) ao universo fantástico e lúdico — com criaturas encantadas, coronéis, cabarés, Pretos Velhos e a utopia de São Saruê — priorizando leitura visual clara e envolvente para o público.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Colorado do Brás Oficial (Conceito completo do Carnaval 2027)",
            "url": "https://www.coloradodobras.com.br/colorado-do-bras/carnavais/carnaval-2027"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Entrevista com David Eslavick sobre o lúdico e o real)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-mira-desfile-grandioso-com-enredo-inspirado-em-ojuara/"
          },
          {
            "tipo": "analise",
            "nome": "Revista Carnaval (Análise da saga de Ojuara no Anhembi)",
            "url": "https://www.revistacarnaval.com.br/materia/colorado-do-bras-traz-ojuara-para-desafiar-o-diabo-no-anhembi-em-2027"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (O que esperar da Colorado do Brás em 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/o-que-esperar-do-desfile-da-colorado-do-bras-no-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/DgfLanUBDJ9/"
          }
        ],
        "blocos": [
          {
            "titulo": "Arcos narrativos de Ojuara no Anhembi",
            "itens": [
              "Zé Araújo e a ruptura: do caixeiro-viajante boêmio sufocado na bodega do sogro à metamorfose libertadora em Ojuara.",
              "As pelejas no sertão mítico: encontro com Preto Velho, cabarés, valentões, coronéis arrogantes, bois mandingueiros, assombrações e o enfrentamento irreverente ao Diabo.",
              "Utopia de São Saruê: a Canaã sertaneja de fartura, alegria e festa popular onde o medo vira gargalhada."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Em seu primeiro ano no comando da bateria 'Ritmo Responsa', Mestre Fábio Américo imprimiu uma concepção ousada na gravação da Liga-SP: uma grande estrutura contínua de convenções que abre com um apagão no refrão de cabeça e percorre toda a passada do samba mesclando bossas de **xote** e **baião** (expediente similar ao sucesso que obteve no Morro da Casa Verde em 2025). No minidesfile da Fábrica do Samba, a bateria demonstrou excelente entrosamento com as alas e com o sanfoneiro incorporado à ala musical, empurrando o refrão pensado para acordar o Anhembi no horário avançado de sábado.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Mestre Fábio Américo detalha apagão e bossas de xote/baião)",
            "url": "https://carnavalesco.com.br/com-xote-e-sanfona-colorado-do-bras-traz-o-nordeste-para-a-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bateria e sanfoneiro no minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Colorado do Brás 2027 — Minidesfile Breques)",
            "url": "https://www.youtube.com/watch?v=4WDujuBZdyo"
          }
        ],
        "blocos": [
          {
            "titulo": "Concepção rítmica da Ritmo Responsa",
            "itens": [
              "Estrutura de bossa contínua aberta por apagão no refrão de cabeça, atravessando toda a passada do samba.",
              "Fusão rítmica com bossas de xote e baião em diálogo direto com sanfona, zabumba e triângulo."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Mesmo diante de expressões regionais mais complexas na letra ('arrudeio aperreado', 'esbugaiou', 'xilindró'), a comunidade do Brás abraçou o samba rapidamente — levando cerca de 140 componentes à gravação da Liga-SP (60 no coral) e cantando do início ao fim no minidesfile da Fábrica do Samba. A cobertura do CARNAVALESCO destacou o canto forte, alegre e descontraído, com explosão natural da comunidade no refrão principal ('A Colorado espanta até o Satanás!') e reforço sonoro de um sanfoneiro no carro de som.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Canto forte e naturalidade no minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Logística e coral da comunidade na gravação)",
            "url": "https://carnavalesco.com.br/com-xote-e-sanfona-colorado-do-bras-traz-o-nordeste-para-a-gravacao-do-audiovisual-da-liga-sp/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Colorado do Brás 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=E0Up-S7n3ZY"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Eleita pelo CARNAVALESCO como um dos dois maiores destaques do minidesfile da Colorado do Brás, a comissão de frente coreografada por Paula Gasparini entrou na Fábrica do Samba parcialmente fantasiada e totalmente concentrada, executando a coreografia 'para valer' de ponta a ponta. O segmento evidenciou alto entrosamento e excelente exploração da irreverência e da teatralização sugeridas pela narrativa de Ojuara.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Comissão de frente é destaque absoluto do minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Dividindo o protagonismo do minidesfile com a comissão de frente, o primeiro casal Brunno Mathias e Jéssika Barbosa apresentou-se em figurinos vermelho vivo com domínio do bailado, leveza e sorrisos constantes. O grande diferencial apontado pela crítica foram os passos laterais inseridos na coreografia simulando a rítmica do baião, amarrando o quesito diretamente ao universo nordestino do enredo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Primeiro casal incorpora passos de baião no minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "No minidesfile da Fábrica do Samba, a Colorado do Brás entregou uma passagem sólida, alegre e dançante: as alas desfilaram organizadas, coreografadas e com regularidade de passo, demonstrando unidade com a harmonia e as bossas da bateria, acompanhadas por tripé alegórico com o escudo da escola e fantasias de alas e passistas com referências ao Nordeste brasileiro.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Regularidade de passo e unidade das alas no minidesfile)",
            "url": "https://carnavalesco.com.br/colorado-do-bras-tem-comissao-de-frente-e-primeiro-casal-como-principais-destaques-do-minidesfile/"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (Colorado do Brás — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=bDPYTVuxCgw"
          }
        ]
      }
    }
  },
  {
    "slug": "mocidade-unida-da-mooca",
    "nome": "Mocidade Unida da Mooca",
    "sigla": "MUM",
    "grupo": "especial",
    "cores": [
      "#16a34a",
      "#dc2626"
    ],
    "carnavalesco": "Renan Ribeiro",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 6,
    "enredo": "Modupé, Cardeais!",
    "explicacaoEnredo": "Um agradecimento (\"Modupé\") aos grandes Cardeais e baluartes que fundaram o samba paulistano, celebrando Pé Rachado, Carlão do Peruche, Inocêncio Tobias, Seu Nenê, Madrinha Eunice, a Praça da Sé e o Largo da Banana.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "CARNAVALESCO / SRzd (Texto Oficial do Enredo 2027)",
      "url": "https://carnavalesco.com.br/mocidade-unida-da-mooca-exalta-raizes-do-samba-e-anuncia-modupe-cardeais-para-o-carnaval-2027/",
      "topicos": [
        "Celebração dos 60 anos da oficialização do Carnaval de São Paulo (2027) sob o lema 'Antes do decreto, já havia tambor', afirmando a raiz negra e popular da festa.",
        "Percurso histórico do samba paulista: dos terreiros de Pirapora do Bom Jesus ao Largo da Banana (tiririca e engraxates), Praça da Sé, cortiços, Bixiga, cordões e ranchos até a Mooca.",
        "Tributo nominal aos cinco grandes Cardeais do Samba de SP: Madrinha Eunice, Seu Nenê (de Vila Matilde), Carlão do Peruche, Pé Rachado e Inocêncio Tobias.",
        "Resgate de manifestações centenárias da capital — como os cordões/ranchos (anos 1910–1930), o Bloco dos Esfarrapados (70 anos em 2027) e a Batalha de Confete da Vila Esperança.",
        "Manifesto estético de Renan Ribeiro pela reconexão com a estética, a sonoridade e a colorimetria genuinamente paulistanas dentro do jogo competitivo atual."
      ]
    },
    "resumoIA": "Escola reconhecida pela organização de chão. Ensaios em 17/01 e 23/01 serão o termômetro de Evolução e Harmonia para o Especial.",
    "ligaUrl": "https://ligasp.com.br/mocidade-unida-da-mooca-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=gOCC3qVe3s4",
    "instagram": "https://www.instagram.com/mocidadeunidadamooca",
    "ficha": {
      "carnavalesco": "Renan Ribeiro",
      "mestreBateria": "Dennys Silva",
      "rainhaBateria": "Valeska Reis",
      "casal": "Jefferson Gomes e Karina Zamparolli",
      "comissaoFrente": "Sabrina Cassimiro"
    },
    "wiki": "Mocidade_Unida_da_Mooca",
    "ordemDestaque": [
      "evolucao",
      "harmonia",
      "samba-enredo",
      "bateria",
      "enredo",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Aquiles da Vila, Gui Cruz, Lucas Donato, Fabiano Sorriso, Santaninha, Vitor Gabriel, Mateus Pranto, Willian Tadeu, Rubens Gordinho e Biel",
        "interprete": "",
        "letra": "Do Orun, a herança africana\nQuilombola paulistana\nVestindo a fina flor da malandragem\nProvou que o samba não é vadiagem\nNos terreiros de café\n\"Nêga\" cantava, espalhava a sua fé... (Axé!!)\nAté raiar o dia\n\"Nêgo\" tocava na zabumba e o boi gemia\n\nOh, tumba! Moleque tumba!\nEu vi, na Praça da Sé\nRoda de partido alto\nValente cair de pé\nBatucada de engraxate\nPandeiro e cuíca\nE no Largo da Banana\nMalandro jogar tiririca. (Tem que respeitar!)\n\nSou negritude nos cordões\nFiz do cortiço meus salões\nA burguesia se rendeu\nE o samba sobreviveu (E nunca vai morrer!)\nSe a Pauliceia tem memória\n\"Resgatem os antigos carnavais\"\nÉ preta a cor da nossa história\nModupé aos Cardeais!\n\nGira, ê Matamba! Ê Manaundê!\nVai buscar Pé Rachado\nCarlão, Inocêncio e Nenê\nOyá Matamba!\nLevanta poeira do chão\nTraz Madrinha Eunice... ôô...\nPra benzer meu pavilhão!\n\nOgã, mete a mão no tambor\nPra mostrar o valor dessa gente bamba!\nVem ver a cidade cantar\nQuem plantou a semente do samba!\nOgã, Ogã...\nMete a mão no tambor\nPra mostrar o valor da escola de samba\nVem ver o Anhembi balançar\nPra coroar essa gente bamba!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/mocidade-unida-da-mooca-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/gres-mocidade-unida-da-mooca/samba-enredo-2027-modupe-cardeais/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=mum2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=gOCC3qVe3s4"
          }
        ],
        "fontesTexto": "Composto por Santaninha, Rubens Gordinho, Gui Cruz, Lucas Donato, Aquiles da Vila, Fabiano Sorriso, Vitor Gabriel, Mateus Pranto, Willian Tadeu e Biel, e defendido pela potente dupla Pixulé e Gui Cruz, o samba da MUM é amplamente apontado pela crítica como o grande destaque musical de 2027. Patrick Anderson (Sambarío) atribuiu nota máxima **10** ('se pudesse, daria até mais!'), classificando-o como 'solada' candidata a melhor obra da safra e da década pelo falso refrão arrepiante ('Gira, ê Matamba! Ê Manaundê! / Vai buscar Pé Rachado, Carlão, Inocêncio e Nenê... Traz Madrinha Eunice, ô... Pra benzer meu pavilhão!'). No minidesfile, o CARNAVALESCO destacou como esse trecho constrói uma crescente dramática rumo ao ápice identitário do refrão principal ('Ogã, mete a mão no tambor!').",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 10)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Análise do minidesfile e ápice do samba da MUM)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Rennê Carnaval (Análise completa do ensaio de canto da MUM 2027)",
            "url": "https://www.youtube.com/watch?v=exVK0awAY-s"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=gOCC3qVe3s4"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Após estrear em 8º lugar no Grupo Especial em 2026, a Mocidade Unida da Mooca (6ª escola de sexta-feira, 05/02/2027) apresenta 'Modupé, Cardeais!' — considerado por analistas do SRzd e do Sambarío um verdadeiro 'presente para o sambista paulistano'. Em entrevista ao CARNAVALESCO, o carnavalesco Renan Ribeiro explicou que o projeto nasceu do incômodo com o afastamento das tradições locais e o espelhamento excessivo no Rio de Janeiro: celebrando os 60 anos da oficialização do Carnaval de SP, o desfile reverencia os cinco Cardeais (Madrinha Eunice, Seu Nenê, Carlão do Peruche, Pé Rachado e Inocêncio Tobias), resgata a memória negra de Pirapora, Praça da Sé, Largo da Banana, cordões, ranchos e blocos históricos (Esfarrapados e Vila Esperança) e propõe reinserir o jeito tradicional de desfilar de São Paulo na disputa contemporânea.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Renan Ribeiro explica manifesto estético de Modupé, Cardeais!)",
            "url": "https://carnavalesco.com.br/mocidade-unida-da-mooca-inova-e-apresenta-fantasias-para-exaltar-cardeais-do-samba-em-exposicao/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Anúncio e percurso histórico do enredo 2027)",
            "url": "https://carnavalesco.com.br/mocidade-unida-da-mooca-exalta-raizes-do-samba-e-anuncia-modupe-cardeais-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Análise — Enredo da MUM é um presente para o sambista paulistano)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/promete-enredo-da-mum-e-um-presente-para-o-sambista-paulistano/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/Dd31MWbhaZN/"
          }
        ],
        "blocos": [
          {
            "titulo": "Marcos históricos e homenageados no enredo",
            "itens": [
              "Raízes e territórios: Pirapora do Bom Jesus, terreiros de café, Praça da Sé (partido-alto e engraxates), Largo da Banana (tiririca), cortiços e Bixiga.",
              "Os 5 Cardeais do Samba Paulistano: Madrinha Eunice, Seu Nenê, Carlão do Peruche, Pé Rachado e Inocêncio Tobias (entrando ao longo do cortejo com as cores de suas escolas).",
              "Tradições de rua: Cordões e Ranchos (anos 1910–1930), Bloco dos Esfarrapados (70 anos em 2027) e Batalha de Confete da Vila Esperança."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando de Mestre Dennys Silva, a bateria 'Chapa Quente' protagonizou o momento mais comentado do minidesfile da MUM na Fábrica do Samba ao executar uma 'paradona' elegante e apoteótica exatamente nos versos de homenagem aos Cardeais ('Gira, ê Matamba...'), sustentando a explosão vocal da comunidade na retomada do samba. O presidente Rafael Falanga (ex-mestre de bateria da escola por 12 anos) também revelou que em 2027 os ritmistas vestirão uma fantasia especialmente dedicada a **Mestre Lagrila**, maior campeão da história do quesito no Carnaval de São Paulo. À frente da bateria, Valeska Reis destacou-se pelo carisma e figurino brilhante com cascata de penas rosa-pink.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Paradona apoteótica da bateria no minidesfile)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Rafael Falanga revela homenagem da bateria a Mestre Lagrila)",
            "url": "https://carnavalesco.com.br/mocidade-unida-da-mooca-inova-e-apresenta-fantasias-para-exaltar-cardeais-do-samba-em-exposicao/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (MUM 2027 — Minidesfile e Breques)",
            "url": "https://www.youtube.com/watch?v=coW5y-iXJj4"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "O canto da Mocidade Unida da Mooca foi classificado pelo CARNAVALESCO como 'irretocável' do início ao fim do minidesfile na Fábrica do Samba, criando uma comunhão pulsante entre comunidade, pavilhão e arquibancada. A resposta coletiva na paradinha de Matamba e na retomada de 'Ogã, mete a mão no tambor!' confirmou a força de chão e o envolvimento emocional interno que a escola já demonstrava desde a gravação do audiovisual e os ensaios de canto.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Canto irretocável e comunhão no minidesfile)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          },
          {
            "tipo": "youtube",
            "nome": "Rennê Carnaval (Ensaio de canto da MUM 2027 — Análise completa)",
            "url": "https://www.youtube.com/watch?v=exVK0awAY-s"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (MUM 2027 Ao Vivo — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=rC__jmTWkJk"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Inovando no formato de apresentação dos protótipos, a MUM substituiu a festa convencional pela exposição artística 'Antes que o samba desfile – o enredo ainda em silêncio', no espaço Bananal Arte (Barra Funda). Renan Ribeiro detalhou uma extensa pesquisa estética voltada aos antigos carnavais paulistanos: abandono de degradês suaves em favor de cores primárias e chapadas (vermelho-sangue, verde-bandeira, azul-royal), tecidos clássicos (cetim e brocado) e estamparias históricas (listras, bolas, losangos, quadriculado e xadrez), preservando o vermelho da MUM na abertura enquanto as cores das escolas de cada Cardeal (preto/branco, vermelho/branco, verde/branco, verde/rosa) vão entrando no cortejo. Destacam-se a Ala das Baianas clássica (laçarote, turbante, renda, balangandãs e pano da costa), a ala de abertura de Cordões e Ranchos com modelagem dos anos 1910–1930, as alas dos 5 Cardeais, o Bloco dos Esfarrapados e a bateria homenageando Mestre Lagrila.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Exposição de fantasias da MUM no Bananal Arte)",
            "url": "https://carnavalesco.com.br/mocidade-unida-da-mooca-inova-e-apresenta-fantasias-para-exaltar-cardeais-do-samba-em-exposicao/"
          }
        ],
        "blocos": [
          {
            "titulo": "Assinatura estética das fantasias de Renan Ribeiro",
            "itens": [
              "Colorimetria vintage de SP: cores chapadas e intensas (vermelho-sangue, verde-bandeira, azul-royal) integrando as cores das escolas dos 5 Cardeais.",
              "Tecidos e estampas: cetim, brocado, listras, bolas, losangos, quadriculado e xadrez típicos das décadas clássicas.",
              "Alas em destaque: Baianas tradicionais completas, Cordões e Ranchos (modelagem 1910–1930), alas dos 5 Cardeais, Bloco dos Esfarrapados e Bateria (Mestre Lagrila)."
            ]
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "No minidesfile da Fábrica do Samba, a comissão de frente (sob direção de Sabrina Cassimiro) apresentou coreografia teatralizada rememorando figuras emblemáticas do samba paulistano, com bailarinos trajando fantasias brancas e douradas que construíram com êxito e elegância a abertura cênica da homenagem aos Cardeais.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Avaliação da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (MUM 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=rmASQBw7cCI"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Jefferson Gomes e Karina Zamparolli entregaram no minidesfile uma exibição alegre, conectada e nostálgica: vestidos de verde e branco com detalhes dourados — com Jefferson usando cartola —, executaram passos laterais semelhantes à valsa que evocavam os antigos bailes de carnaval, protegidos por um cordão cênico formado por integrantes da ala das baianas de branco.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bailado nostálgico do primeiro casal no minidesfile)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Fiel ao verso 'resgatem os antigos carnavais', a MUM apostou no minidesfile em um grande contingente esbanjando espontaneidade e expressão corporal — pulando e brincando o carnaval com alas mesclando fantasias e coreografias, além da alegoria de um Pierrot negro e pavilhões de coirmãs paulistanas conduzidos por representantes das velhas-guardas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Espontaneidade, Pierrot negro e velhas-guardas no minidesfile)",
            "url": "https://carnavalesco.com.br/mum-aposta-na-espontaneidade-contagia-o-publico-e-apresenta-paradona-apoteotica/"
          }
        ]
      }
    }
  },
  {
    "slug": "perola-negra",
    "nome": "Pérola Negra",
    "sigla": "PN",
    "grupo": "especial",
    "cores": [
      "#dc2626",
      "#2563eb"
    ],
    "carnavalesco": "André Machado",
    "dataDesfile": "05/02/2027 (Sexta)",
    "ordem": 1,
    "enredo": "Sem Vacilar, Sem Me Exibir… Sou Jovelina, a Pérola Negra",
    "explicacaoEnredo": "Homenageia a eterna sambista Jovelina Pérola Negra, celebrando sua voz marcante, sua trajetória e o partido-alto.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd / Alma Preta (Texto Oficial do Enredo 2027)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/jovelina-perola-negra-e-tema-de-enredo-no-carnaval-de-sao-paulo-2027/",
      "topicos": [
        "Abertura do Grupo Especial (sexta-feira, 05/02/2027) celebrando o retorno da Joia Rara após seis anos por meio da fusão simbólica entre o nome da escola e Jovelina Pérola Negra (1944–1998).",
        "Estrutura narrativa concebida pelo carnavalesco André Machado como uma grande roda de samba a céu aberto, exaltando o partido-alto e o pagode de fundo de quintal.",
        "Trajetória de resistência da mulher negra retinta: de empregada doméstica e vendedora ambulante de linguiça à estreia aos 40 anos em 'Raça Brasileira', à Feirinha da Pavuna e ao disco de platina ('Sorriso Aberto', 'Sangue Bom', 'Vou na Fé').",
        "Espiritualidade e pertencimento: herança musical de Clementina de Jesus, devoção a Xangô, corpo fechado ('quem jogou pra mim, não pegou, caiu primeiro') e afirmação do terreiro da Vila Madalena."
      ]
    },
    "resumoIA": "Abre oficialmente o Grupo Especial na sexta (05/02) com um tema de forte empatia. Acompanhar o ensaio técnico de 17/01 no Anhembi.",
    "ligaUrl": "https://ligasp.com.br/perola-negra-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=zmYZqpi6o3U",
    "instagram": "https://www.instagram.com/perolanegracarnaval",
    "ficha": {
      "carnavalesco": "Andre Machado",
      "mestreBateria": "Carlos Augusto Cruz Bichara Rezende (Sombrinha)",
      "rainhaBateria": "Joyce Rocha",
      "casal": "Kawe Costa Lacorte e Nathalia Bete Prata",
      "comissaoFrente": "Alexandre José Batista (Alê Batista)"
    },
    "wiki": "P%C3%A9rola_Negra_(escola_de_samba)",
    "ordemDestaque": [
      "samba-enredo",
      "harmonia",
      "enredo",
      "bateria",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Lucas Donato, Aquiles da Vila, Fabiano Sorriso, Marcos Vinícius, Mateus Pranto, Salgado Luz, Fábio Gonçalves, Leandro Flecha, Cabide, Wagner Forte e Chico Maia",
        "interprete": "",
        "letra": "Ô partideiro, hoje vou improvisar...\nÔ partideiro, samba aqui, samba ali, samba lá!\nÉ, sem vacilar...\nSou Jovelina, da pele preta\n\"Quando ouço um banjo bem tocado\"\n\"Com meus amigos chegados\"\nDá vontade de cantar\n\nA vida me ensinou não me render\nBati de frente pra sobreviver\nEm becos e vielas, desci a favela\nE resisti\nO lará, gira baiana\nBrilha a coroa Imperiana\n\nEu vou me banhar de axé\n\"Pensou me amarrar, marcou bobeira\"\nDe corpo fechado, jamais me curvei\nE pra Xangô me dediquei (É...)\n\nE assim...\nFui à Feirinha da Pavuna ser feliz\nSó assim...\nViver do jeito que eu sempre quis\nVejo a minha pretinha contente e faceira\nHonrando o legado de ser partideira\nÀ luz do repente, pra ganhar o pão\nEsse é o meu recado pra todo sambista\nNão sou diamante, nem mesmo rubi\nSou joia rara, a Pérola Negra passou por aqui\n\nAbre a roda, manda a tristeza embora\nDeixa comigo, meu samba é de romper aurora\nE na Vila Madalena, firmei ponto no terreiro\n\"Quem jogou pra mim, não pegou, caiu primeiro\"\n\"Quem jogou pra mim, não pegou, caiu primeiro\"",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/perola-negra-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/gres-perola-negra/samba-enredo-2027-sem-vacilar-sem-me-exibir-sou-jovelina-a-perola-negra/"
          },
          {
            "tipo": "letra",
            "nome": "Sambarío (Letra Oficial 2027)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=perola2027"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=zmYZqpi6o3U"
          }
        ],
        "fontesTexto": "Encomendado à parceria que assina a elogiada sequência recente da escola (Lucas Donato, Aquiles da Vila, Fabiano Sorriso, Marcos Vinícius, Mateus Pranto, Salgado Luz, Fábio Gonçalves, Leandro Flecha, Cabide, Wagner Forte e Chico Maia), o samba nasceu em apenas dois encontros e foi estruturado em primeira pessoa com citações orgânicas aos clássicos de Jovelina. Patrick Anderson (Sambarío, nota 9,9) elogia a cadência autêntica de partido-alto, a naturalidade com que os trechos do repertório da cantora foram inseridos (sem parecer colagem forçada), a ousadia de repetir o verso final ('Quem jogou pra mim, não pegou, caiu primeiro') e a ótima dupla Juan Briggs e Lucas Donato. Na gravação da Liga-SP, o arranjador Bruno Carvalho ('Bruninho') escolheu o **banjo** como alma e 'sorriso' da faixa (incluindo solo pontual no 'hoje vou improvisar'), enquanto os intérpretes optaram por parcimônia nos cacos para não encobrir as nuances melódicas leves.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise crítica da safra SP 2027 — Nota 9,9)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Banjo, arranjo e leveza na gravação do audiovisual)",
            "url": "https://carnavalesco.com.br/perola-negra-grava-samba-de-2027-com-aposta-na-leveza-e-no-canto-da-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Bastidores da composição rápida em dois encontros)",
            "url": "https://carnavalesco.com.br/samba-do-perola-negra-para-jovelina-nasce-rapido-e-ja-provoca-grandes-expectativas-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List dos Sambas SP 2027)",
            "url": "https://www.youtube.com/watch?v=6LaOTAg5L5M"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=zmYZqpi6o3U"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Vice-campeã do Acesso 1 em 2026 com 'Maria Bonita', a Pérola Negra retorna ao Grupo Especial para abrir a sexta-feira (05/02/2027) com 'Sem Vacilar, Sem me Exibir – Sou Jovelina, a Pérola Negra', desenvolvido por André Machado. Segundo o carnavalesco e os compositores, a chave narrativa do desfile é funcionar como uma grande **roda de samba** acolhedora em primeira pessoa, percorrendo a história de superação de Jovelina Faria Belford (de empregada doméstica e vendedora ambulante a ícone do partido-alto e herdeira de Clementina de Jesus), sua vivência na Feirinha da Pavuna, a devoção a Xangô e a simbiose afetiva entre a homenageada e a 'Joia Rara' da Vila Madalena.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Análise — Jovelina Pérola Negra abre o Grupo Especial 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/jovelina-perola-negra-abre-o-grupo-especial-de-sao-paulo/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Conceito e trajetória de Jovelina no enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/jovelina-perola-negra-e-tema-de-enredo-no-carnaval-de-sao-paulo-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Alma Preta (Bastidores e concepção do tributo a Jovelina)",
            "url": "https://almapreta.com.br/sessao/cultura/perola-negra-jovelina-carnaval-2027/"
          },
          {
            "tipo": "instagram",
            "nome": "SRzd Instagram (Análise em vídeo de Pedro Rafael)",
            "url": "https://www.instagram.com/reel/DdE_I2rhSzW/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos narrativos da homenagem a Jovelina",
            "itens": [
              "A grande roda de partido-alto: o improviso, o banjo e os amigos chegados como fio condutor acolhedor do desfile.",
              "Luta e consagração: favelas, becos, trabalho cotidiano, coroa imperiana (Império Serrano) e a explosão popular na Feirinha da Pavuna.",
              "Axé e proteção: fé em Xangô, corpo fechado e o encontro simbólico da artista com o terreiro da Vila Madalena."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Comandada por Mestre Carlinhos Sombrinha, a bateria 'Swing da Madá' foi o grande destaque do primeiro ensaio de rua da Pérola Negra — segurando a escola mesmo diante de falha técnica no carro de som e chuva forte, com bossas bem construídas que facilitaram a compreensão da letra. Na gravação do audiovisual da Liga-SP, Sombrinha adotou um andamento propositalmente 'mais para trás' e bem abaixo da média paulistana — entre **136 e 138 BPM** —, somado a três arranjos em formato de bossas, valorizando o balanço de partido-alto pedido pela obra.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Mestre Sombrinha detalha 136–138 BPM e 3 bossas)",
            "url": "https://carnavalesco.com.br/perola-negra-grava-samba-de-2027-com-aposta-na-leveza-e-no-canto-da-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Swing da Madá é o ponto alto no 1º ensaio de rua)",
            "url": "https://carnavalesco.com.br/perola-negra-tem-bateria-como-destaque-em-ensaio-marcado-por-falha-no-som-e-chuva/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Pérola Negra 2027 — Pista da Swing da Madá)",
            "url": "https://www.youtube.com/watch?v=wiwJV7jHzGg"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Pérola Negra 2027 — Largada Bateria)",
            "url": "https://www.youtube.com/watch?v=GFfzRND4iGk"
          }
        ],
        "blocos": [
          {
            "titulo": "Parâmetros técnicos da Bateria Swing da Madá",
            "itens": [
              "Andamento registrado na gravação oficial: 136 a 138 BPM (andamento mais cadenciado para exaltar o partido-alto).",
              "Convenções: 3 arranjos em formato de bossas projetados para realçar as divisões da letra."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Se na gravação da Liga-SP (com coral de cerca de 55 componentes) e no lançamento em quadra o samba leve facilitou o canto imediato sem letra, o primeiro ensaio de rua na Vila Leopoldina acendeu um alerta importante registrado pelo CARNAVALESCO: diante de uma falha técnica no carro de som e forte chuva, o canto coletivo caiu nas alas do meio e do fim do cortejo (enquanto as duas primeiras alas, passistas e velha-guarda sustentaram o gogó). O diretor de Harmonia Gabriel Ferreira ('Gabiru') destacou que a escola realiza alinhamentos técnicos antes de cada treino para corrigir oscilações rumo à estreia no Grupo Especial.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Análise crítica de harmonia no 1º ensaio de rua)",
            "url": "https://carnavalesco.com.br/perola-negra-tem-bateria-como-destaque-em-ensaio-marcado-por-falha-no-som-e-chuva/"
          },
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Canto da comunidade e logística na gravação da Liga-SP)",
            "url": "https://carnavalesco.com.br/perola-negra-grava-samba-de-2027-com-aposta-na-leveza-e-no-canto-da-comunidade/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Pérola Negra 2027 Ao Vivo — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=Ht5zcqyK8rg"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob o comando de Alê Batista, a comissão de frente utilizou o primeiro ensaio de rua como treino intenso de fôlego e resistência física (inclusive sem interromper sob temporal), apresentando coreografia em duas passagens do samba que mesclou jazz, dança afro e variações de formação. O coreógrafo adiantou ao CARNAVALESCO que o espetáculo oficial do Anhembi será totalmente distinto do exibido na rua e trará uma proposta inédita com surpresa cênica mirando os 40 pontos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Alê Batista detalha preparo e surpresa para o Anhembi)",
            "url": "https://carnavalesco.com.br/perola-negra-tem-bateria-como-destaque-em-ensaio-marcado-por-falha-no-som-e-chuva/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Celebrando 20 anos de parceria exclusiva na dança justamente em sua estreia no Grupo Especial, Kawê Lacorte e Nathalia Bete foram um dos grandes destaques técnicos do primeiro ensaio de rua da Pérola Negra, exibindo sincronismo e firmeza mesmo sob chuva e falha de som. Acompanhados pela preparadora Ana Reis e pelo figurinista Levi, prometeram uma fantasia grandiosa e inédita em sua trajetória para defender o pavilhão da Vila Madalena na abertura da sexta-feira.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "CARNAVALESCO (Desempenho e entrevista do primeiro casal no ensaio de rua)",
            "url": "https://carnavalesco.com.br/perola-negra-tem-bateria-como-destaque-em-ensaio-marcado-por-falha-no-som-e-chuva/"
          },
          {
            "tipo": "analise",
            "nome": "Alma Preta (Casal comenta emoção com o samba de Jovelina)",
            "url": "https://almapreta.com.br/sessao/cultura/perola-negra-jovelina-carnaval-2027/"
          }
        ]
      }
    }
  },
  {
    "slug": "mancha-verde",
    "nome": "Mancha Verde",
    "sigla": "MV",
    "grupo": "acesso1",
    "cores": [
      "#15803d",
      "#f8fafc"
    ],
    "carnavalesco": "Rodrigo Meiners",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 6,
    "enredo": "Ruth Rocha: a Palavra que Ensina a Criança a Voar!",
    "explicacaoEnredo": "Tributo à escritora paulistana Ruth Rocha, celebrando a literatura infantil, a imaginação e o poder transformador da leitura.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Estrutura de Grupo Especial no Acesso I. Ensaios técnicos em 08/01 e 16/01 vão mostrar a força do canto e da bateria.",
    "site": "https://manchaverde.com.br",
    "ligaUrl": "https://ligasp.com.br/mancha-verde-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=5UhbBvTBxAI",
    "instagram": "https://www.instagram.com/manchacarnaval",
    "ficha": {
      "carnavalesco": "Rodrigo Meiners",
      "mestreBateria": "Mestre Viny e Mestre Cabral",
      "interprete": "Fredy Viana",
      "rainhaBateria": "Viviane Araújo",
      "casal": "Thiago Bispo e Monaliza Bueno",
      "comissaoFrente": "Cynthia Riggo"
    },
    "wiki": "Mancha_Verde",
    "ordemDestaque": [
      "bateria",
      "harmonia",
      "enredo",
      "evolucao",
      "alegoria",
      "fantasia",
      "samba-enredo",
      "comissao-de-frente",
      "mestre-sala-porta-bandeira"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Pedroca, Aquiles da Vila, Gui Cruz, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Fábio Gonçalves, Cabide e Chico Maia",
        "interprete": "Fredy Viana",
        "letra": "Vem voar e voltar a sorrir\nCelebrar o prazer de brincar\nRoda Ciranda, Cirandeiro ó\nEssa é a lição de um Brasil melhor!\n\nO tempo lembrou de sonhar\nDeixa a magia reinar\nVem ser criança na imaginação\nA sua infância, na palma da mão!\n\nE lá no quintal\nVovô me contou\nO bem vence o mal\nEm versos de amor\nCenário de inspiração\nLembranças de um sonhador!\n\nE se o medo tentar me destruir?\nVale a pena lutar e resistir\nQuem sabe um livro nos braços do povo?\nÉ um caminho para um mundo novo\nTantos personagens pra viver e admirar\nPáginas do livro da vida\nBasta ler e acreditar\n\nMancha...\nComo é lindo ser criança\nSou Rocha da educação\nRuth coroada nesse chão\nVerde...\nSempre foi a cor da esperança\nA Norma da superação\nHerança do meu pavilhão!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/mancha-verde-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/mancha-verde/samba-enredo-2027-a-palavra-que-ensina-a-crianca-a-voar/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=5UhbBvTBxAI"
          }
        ],
        "fontesTexto": "O Samba 4 vencedor (Pedroca, Aquiles da Vila, Gui Cruz, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Fábio Gonçalves, Cabide e Chico Maia) equilibra leveza lúdica e estrutura clássica de samba-enredo sem cair em tom infantilizado. A obra é relativamente enxuta, de melodia acessível e refrões fortes ('Vem voar e voltar a sorrir / Roda ciranda, cirandeiro, ó'), com destaque na segunda parte para os jogos poéticos 'Sou Rocha da educação' (alusão ao sobrenome e à firmeza da leitura) e 'A Norma da superação' (homenagem em duplo sentido à resiliência da escola e à Dona Norma, mãe do presidente Paulo Serdan). No audiovisual da Liga-SP, o arranjador Chanel Rigolon apostou na crueza do ao vivo sem instrumentos extras, com dois apagões nos versos de 'Mancha' e 'Verde', abertura na voz da passista mirim Maria Clara Macambira e um coral 100% formado por crianças.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da escolha, letra e melodia do samba 2027)",
            "url": "https://carnavalesco.com.br/vem-voar-e-voltar-a-sorrir-mergulhando-no-universo-de-ruth-rocha-mancha-verde-escolhe-samba-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Audiovisual 2027 com coral infantil e arranjos)",
            "url": "https://carnavalesco.com.br/mancha-verde-entra-no-enredo-para-2027-grava-audiovisual-apenas-com-criancas-no-coral/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=5UhbBvTBxAI"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado por Rodrigo Meiners, o enredo 'Ruth Rocha: a Palavra que Ensina a Criança a Voar!' foge de uma biografia linear para construir um manifesto lúdico e social sobre o poder da leitura e da educação na infância. Para sintetizar mais de 200 livros publicados pela autora dentro do formato do Grupo de Acesso 1, Meiners estruturou a narrativa por coleções literárias — escolhendo em cada coleção um livro e personagem-chave que condensam a mensagem central —, distribuídas em 14 alas, 3 alegorias, 1 tripé, comissão de frente e 3 casais. O projeto dialoga diretamente com a comunidade (inclusive com a inauguração da Biblioteca Ruth Rocha na quadra, com cerca de 2.000 títulos catalogados).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Rodrigo Meiners detalha concepção e 14 alas)",
            "url": "https://carnavalesco.com.br/mancha-verde-ousa-com-fantasias-deslumbrantes-e-biblioteca-para-a-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Anúncio e proposta do enredo Ruth Rocha)",
            "url": "https://carnavalesco.com.br/saiu-o-primeiro-enredo-para-2027-mancha-verde-vai-homenagear-a-educadora-e-escritora-ruth-rocha/"
          },
          {
            "tipo": "youtube",
            "nome": "A Voz de Quem Faz (Análise: Do livro ao samba — Ruth Rocha 2027)",
            "url": "https://www.youtube.com/watch?v=XT6U-EAhPqs"
          }
        ],
        "blocos": [
          {
            "titulo": "Estrutura e recorte narrativo do desfile",
            "itens": [
              "Recorte por coleções literárias de Ruth Rocha (como 'Marcelo, Marmelo, Martelo' e 'O Reizinho Mandão') em vez de livros isolados, facilitando a leitura visual para crianças e jurados.",
              "Configuração oficial no Acesso 1: 14 alas, 3 carros alegóricos, 1 tripé, comissão de frente e 3 casais de mestre-sala e porta-bandeira.",
              "Tributo à trajetória pedagógica da autora, incluindo a fase inicial criando brinquedos interativos para a revista Recreio e o debate sobre o acesso popular aos livros."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob comando dos Mestres Viny Rezende e Felipe Cabral, a bateria 'Puro Balanço' adotou um andamento orgânico e vibrante entre 144 e 146 BPM, mantendo pegada mais acelerada e dinâmica no minidesfile da Fábrica do Samba. A concepção rítmica conversa com o universo infantil: a introdução conta com batida marcada nas palmas das mãos, e a bateria já apresentou duas bossas oficiais na gravação (uma no refrão do meio e outra na caída de segunda), além dos dois apagões estruturais que abrem espaço para a explosão do canto em 'Mancha' e 'Verde'.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestres Viny e Cabral detalham BPM e bossas)",
            "url": "https://carnavalesco.com.br/mancha-verde-entra-no-enredo-para-2027-grava-audiovisual-apenas-com-criancas-no-coral/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 20 — Mestres Viny e Cabral)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-20-mestres-viny-e-cabral-mancha-verde/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestres Viny e Cabral — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=FYNz-_5pLOY"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile 2027 — Breques e Bateria)",
            "url": "https://www.youtube.com/watch?v=4M1c5N4LikI"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "O canto da comunidade foi apontado como um dos principais destaques da Mancha Verde no minidesfile na Fábrica do Samba, impulsionado pela facilidade de assimilação melódica (ressaltada pelo diretor de harmonia Danilo Duarte) e pela condução segura e entusiasmada do intérprete Fredy Vianna. A escola também apostou no protagonismo de crianças da comunidade — tanto no coral exclusivo do audiovisual quanto nos ensaios de quadra —, gerando leveza e forte engajamento coletivo nos refrões.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do minidesfile da Mancha Verde 2027)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Danilo Duarte analisa harmonia e canto do samba)",
            "url": "https://carnavalesco.com.br/vem-voar-e-voltar-a-sorrir-mergulhando-no-universo-de-ruth-rocha-mancha-verde-escolhe-samba-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Mancha Verde 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=G8BxbfMULLE"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Rodrigo Meiners desenhou o conjunto sem restrições cromáticas — combinando alas azuis, rosas, verdes, pretas, brancas e multicoloridas numa paleta inspirada na escola de Max Lopes. Todas as alas têm base de costura em tecido digital com estampas exclusivas projetadas em computador para identificar livros e personagens de Ruth Rocha, somadas ao uso marcante de pompons coloridos. Entre os destaques revelados na Festa dos Pilotos estão a Ala das Baianas (homenageando Emília com bonequinhas de pano e botões costurados à mão) e a Ala de Ação Justificada (Cubo Mágico, alusiva aos brinquedos da revista Recreio, preparada para um efeito coreográfico na pista).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise das fantasias, tecidos digitais e alas-chave)",
            "url": "https://carnavalesco.com.br/mancha-verde-ousa-com-fantasias-deslumbrantes-e-biblioteca-para-a-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Mancha Verde mostra fantasias do desfile de Ruth Rocha)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/mancha-verde-mostra-fantasias-do-desfile-que-ira-exaltar-ruth-rocha/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Com cronograma antecipado desde abril de 2026 no barracão, a escola levará 3 carros alegóricos e 1 tripé modelados em 3D por Rodrigo Meiners. O segundo carro teve aprovação imediata da presidência, com esculturas executadas antecipadamente em cenografia antes da chegada da equipe de Parintins (liderada por Robertinho) e testes de iluminação e efeitos especiais fiéis à paleta projetada. O abre-alas recebeu ajustes na parte frontal e o terceiro carro foi reformulado em diálogo direto entre Meiners e Paulo Serdan, prometendo visual lúdico, colorido e de fácil leitura.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Paulo Serdan e Meiners detalham os 3 carros alegóricos)",
            "url": "https://carnavalesco.com.br/mancha-verde-ousa-com-fantasias-deslumbrantes-e-biblioteca-para-a-comunidade/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bastidores e cronograma de esculturas e abre-alas)",
            "url": "https://carnavalesco.com.br/vem-voar-e-voltar-a-sorrir-mergulhando-no-universo-de-ruth-rocha-mancha-verde-escolhe-samba-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Vídeo mostra spoiler do barracão da Mancha Verde)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/cenario-de-inspiracao-video-mostra-spoiler-barracao-mancha-verde/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Cynthia Riggo, a comissão de frente apresentou no minidesfile da Fábrica do Samba bailarinos com figurinos de inspiração infantil, executando sequências coreográficas sincronizadas ao samba que remetem a brincadeiras de infância, sintetizando logo na abertura o tom lúdico do desfile.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Avaliação da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Mancha Verde 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=G8BxbfMULLE"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Para sublinhar o conceito do enredo já no minidesfile, a Mancha Verde abriu o primeiro setor com seu casal mirim (Bento Clemente e Amélie Clemente) e posicionou o primeiro casal oficial — Thiago Bispo e a estreante Monalisa Bueno — no terceiro setor. A dupla principal foi elogiada pela segurança, entrosamento e firmeza no bailado logo em sua primeira exibição pública junta.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da estreia de Monalisa Bueno e casal mirim)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Apresentação do casal mirim Bento e Amélie Clemente)",
            "url": "https://carnavalesco.com.br/mancha-verde-ousa-com-fantasias-deslumbrantes-e-biblioteca-para-a-comunidade/"
          }
        ]
      }
    }
  },
  {
    "slug": "rosas-de-ouro",
    "nome": "Rosas de Ouro",
    "sigla": "RDO",
    "grupo": "acesso1",
    "cores": [
      "#ec4899",
      "#2563eb"
    ],
    "carnavalesco": "Bruno de Oliveira e Yago Duarte",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 3,
    "enredo": "Mar de Rosas",
    "reeditado": true,
    "explicacaoEnredo": "Reedição do clássico enredo de 2005, navegando pelo simbolismo das águas, da navegação e da beleza das rosas.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Reedição de um samba já conhecido pela comunidade tende a impulsionar Samba-Enredo e Harmonia nos ensaios de 09/01 e 16/01.",
    "site": "https://sociedaderosasdeouro.com.br",
    "ligaUrl": "https://ligasp.com.br/rosas-de-ouro-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=FhTLDL4d4B8",
    "instagram": "https://www.instagram.com/rosasdeouro",
    "ficha": {
      "mestreBateria": "Rafael Oliveira",
      "rainhaBateria": "Ana Beatriz Godoi",
      "interprete": "Carlos Junior",
      "casal": "Uillian Cesario e Isabel Casagrande",
      "comissaoFrente": "Arthur Rozas"
    },
    "wiki": "Sociedade_Rosas_de_Ouro",
    "ordemDestaque": [
      "samba-enredo",
      "harmonia",
      "bateria",
      "enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Osmar Costa, Emerson de Paula e Dema de Deus",
        "interprete": "Carlos Junior",
        "reeditadoNota": "Reedição de 2005",
        "letra": "Conta a lenda...\nDe uma prova de amor, uma transformação\nAfrodite chorou, derramou seu encanto\nUma rosa nasceu, o mar se perfumou\nUm mundo pleno de vida, maravilhoso jardim\nSonho enfeitado, com flores e rubis\nPro rei se deslumbrar, do reino de Sabá\nA rainha mandou levar\nGente jovem pra agradar\nMil belezas de encantar\nCidade eterna... ôôô\nOrnada com rosas\nFestas e banquetes\nLoucuras no ar\n\nDivina imagem com rosas aos pés\nÉ o amor\nDo alto homenagens em forma de flor\nQue esplendor!\n\nNa Guerra das Rosas, muito sangue derramou\nA ordem criada, por Dom Pedro imperador\nA Rosa de Hiroshima, poetinha criador\nA musa de Caymmi, que Cartola eternizou\nLinda mulher, a mais perfeita flor\n\nUm mar de Rosas de Ouro pra entregar Iemanjá...\nAbra os caminhos, minha escola vai passar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/rosas-de-ouro-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/sociedade-rosas-de-ouro/samba-enredo-2027-mar-de-rosas-reedicao-2005/"
          },
          {
            "tipo": "letra",
            "nome": "Site Oficial Rosas de Ouro (Letra 2027)",
            "url": "https://sociedaderosasdeouro.com.br/2027-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FhTLDL4d4B8"
          }
        ],
        "fontesTexto": "Clássico da safra de 2005 assinado por Osmar Costa, Dema de Deus e Emerson de Paula, o samba recebeu uma nova roupagem musical para 2027 sem perder sua melodia emblemática. O diretor musical Chanel Rigolon elevou a tonalidade para valorizar a voz do intérprete Carlos Júnior (com participação especial de Leci Brandão no clipe oficial) e estruturou diálogos instrumentais nas cordas — com cavaquinhos em pergunta-e-resposta e contrapontos de violão — adequando a sonoridade aos critérios atuais de julgamento.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Chanel Rigolon e Carlos Jr. explicam a nova roupagem)",
            "url": "https://carnavalesco.com.br/rosas-de-ouro-da-nova-roupagem-para-mar-de-rosas-em-gravacao-do-audiovisual/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Clipe do Samba (Clipe Oficial feat. Leci Brandão)",
            "url": "https://www.youtube.com/watch?v=Fi3vYseRapI"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FhTLDL4d4B8"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "A Sociedade Rosas de Ouro reedita 'Mar de Rosas' (desfile original de 2005, de Fábio Borges) sob nova leitura plástica assinada pela dupla recém-contratada Yago Duarte (projetista 3D das alegorias do título de 2025) e Bruno de Oliveira (figurinista com bagagem ao lado de Rosa Magalhães, Renato Lage e Leandro Vieira). O enredo atravessa a trajetória mitológica, histórica e poética da rosa — símbolo máximo da Freguesia do Ó — desde seu nascimento nas lágrimas de Afrodite até a oferenda final a Iemanjá, atendendo a um pedido antigo da comunidade na busca pelo retorno imediato ao Grupo Especial.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SASP (Reedição de 'Mar de Rosas' para 2027)",
            "url": "https://sasp.com.br/rosas-de-ouro-reeditara-mar-de-rosas-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Perfil da nova dupla Yago Duarte e Bruno de Oliveira)",
            "url": "https://carnavalesco.com.br/rosas-de-ouro-apresenta-dupla-de-carnavalescos-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Quem são os novos carnavalescos da Rosas de Ouro)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/quem-sao-os-novos-carnavalescos-da-rosas-de-ouro/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos narrativos de 'Mar de Rosas'",
            "itens": [
              "Origem mitológica: as lágrimas de Afrodite perfumando o mar e fazendo nascer a rosa.",
              "Passagens históricas e épicas: opulência da Rainha de Sabá, a Cidade Eterna ornada de rosas, a Guerra das Rosas e a Ordem da Rosa criada por Dom Pedro.",
              "Dimensão poética e feminina: 'A Rosa de Hiroshima' (Vinicius de Moraes) e a mulher exaltada nas obras de Dorival Caymmi e Cartola.",
              "Apoteose religiosa: o 'mar de Rosas de Ouro' entregue a Iemanjá para abrir os caminhos da escola."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Comandada por Mestre Rafa Oliveira, a 'Bateria com Identidade' optou por uma estratégia de consistência e precisão técnica para 2027. No audiovisual da Liga-SP, duas bossas inicialmente simples foram unificadas em uma única passagem de maior impacto sem alterações radicais de andamento; já no minidesfile na Fábrica do Samba, a bateria dosou o volume de bossas para priorizar sustentação rítmica impecável ao samba-enredo, com foco declarado em buscar as quatro notas 10 no Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Rafa explica unificação de bossas e foco técnico)",
            "url": "https://carnavalesco.com.br/rosas-de-ouro-da-nova-roupagem-para-mar-de-rosas-em-gravacao-do-audiovisual/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Desempenho da bateria no minidesfile 2027)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 4 — Mestre Rafa Oliveira)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-4-mestre-rafa-oliveira/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Rafa — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=rKikJVI-dPo"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Rosas de Ouro 2027 — Pista e Breques)",
            "url": "https://www.youtube.com/watch?v=kkFI23eS_3Y"
          },
          {
            "tipo": "youtube",
            "nome": "Diogo Lima (Bateria na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=r4XkAcFwvgc"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Já consagrado nos esquentas de quadra antes mesmo da escolha oficial da reedição, 'Mar de Rosas' garantiu resposta vocal imediata da comunidade desde o primeiro ensaio geral até o minidesfile. O carro de som liderado por Carlos Júnior apresentou excelente encaixe tonal e alta vibração do início ao fim, consolidando a harmonia como um dos quesitos mais seguros da Roseira na disputa do Acesso 1.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Harmonia e Carlos Jr. em destaque no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Primeiro ensaio geral e mobilização da comunidade)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/hora-de-trabalhar-mestre-rafa-comenta-primeiro-ensaio-geral-da-rosas-de-ouro/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile 2027 Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=W8HZcobNRE4"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Arthur Rozas, a comissão de frente apresentou no minidesfile bailarinos vestidos em azul e branco evocando o movimento das águas do mar, posicionados à frente de uma escultura de Iemanjá. A exibição seguiu rigorosamente o compasso do samba-enredo, preservando elementos cenográficos e surpresas para o desfile oficial no Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Avaliação da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Rosas de Ouro 2027 — Minidesfile Completo)",
            "url": "https://www.youtube.com/watch?v=5tLJRD8BH_s"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Celebrando em 2027 dez anos de Isabel Casagrande à frente do pavilhão da Roseira, o primeiro casal formado por Uilian Cesario e Isabel demonstrou segurança, maturidade e sintonia refinada na execução do bailado durante o minidesfile na Fábrica do Samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Desempenho de Uilian Cesario e Isabel Casagrande)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Minidesfile 2027 Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=W8HZcobNRE4"
          }
        ]
      }
    }
  },
  {
    "slug": "aguia-de-ouro",
    "nome": "Águia de Ouro",
    "sigla": "ADO",
    "grupo": "acesso1",
    "cores": [
      "#2563eb",
      "#facc15"
    ],
    "carnavalesco": "Leandro Barboza",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 4,
    "enredo": "Águia na Encantaria de Fés, Folguedos e Milagres que Deságuam no Sertão",
    "explicacaoEnredo": "Travessia pela fé popular, festas tradicionais, romarias e folguedos que moldam a alma cultural do sertão.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Comunidade experiente e bateria técnica. Ensaios marcados para 10/01 e 23/01 no Anhembi.",
    "ligaUrl": "https://ligasp.com.br/aguia-de-ouro-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=G4Uew-nnxEg",
    "instagram": "https://www.instagram.com/aguiadeouro",
    "ficha": {
      "carnavalesco": "Leandro Barboza",
      "mestreBateria": "Rodrigo Neves (Mestre Moleza)",
      "casal": "Alex Malbec e Nathalia Guimarães",
      "comissaoFrente": "Rui Oliveira"
    },
    "wiki": "%C3%81guia_de_Ouro",
    "ordemDestaque": [
      "bateria",
      "harmonia",
      "enredo",
      "evolucao",
      "samba-enredo",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Aquiles da Vila, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Chico Maia, Gui Cruz, Fábio Gonçalves, Salgado Luz, Leandro Flecha, Wagner Forte e Gabriel Tadeu",
        "interprete": "Douglinhas Aguiar e Serginho do Porto",
        "letra": "Oxente!\nÉ sol que arde, é terra seca\nEu perguntei: meu Deus, o que será?\nPedi às mães benzedeiras, juremeiras\nE aos erveiros pra tristeza acabar\nMeu Padim Ciço faz milagre no sertão\nE cada reza seja nossa proteção\nVixi Maria, oia lá pro céu\nAnuviou...\nQuem sabe vem o chuvaréu\n\nMeu boi, bumba meu boi\nRoda ciranda nesse arraiá\nTem maracatu e cavalhada\nToca sanfoneiro, traz o povo inteiro\nPra dançar na arquibancada!\n\nViva, os milagreiros desse chão\nMeu São José e a Santa do trovão\nSão Pedro faz chuvê\nMandacaru vai florescer\nTu vens... Tu vens...\nJá escuto os teus sinais\nVou festejar a vitória da fé\nPegue seu par, vai começar\nPompéia te chama pro arrasta-pé!\n\nIsso aqui tá muito bom, tá bom demais!\nQuem tá fora quer entrar e quem tá dentro não sai\nAcreditar é minha sina\nEu sou da Águia nordestina!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/aguia-de-ouro-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/aguia-de-ouro-sp/samba-enredo-2027-aguia-na-encantaria-de-fes-folguedos-e-milagres-que-desaguam-no-sertao/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=G4Uew-nnxEg"
          }
        ],
        "fontesTexto": "Abandonando as eliminatórias tradicionais, a Águia de Ouro optou pela encomenda da obra (Aquiles da Vila, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Chico Maia, Gui Cruz, Fábio Gonçalves, Salgado Luz, Leandro Flecha, Wagner Forte e Cabide) para assegurar identidade própria com a escola da Pompeia. A letra evita termos herméticos para favorecer a fluidez melódica, costurando referências devocionais (benzedeiras, juremeiras, Padim Ciço), citação a Alceu Valença ('Tu vens, tu vens / Já escuto os teus sinais') e refrões festivos que empurram o componente e convidam a arquibancada a dançar.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Sidnei Carriuolo explica escolha por encomenda e perfil do samba)",
            "url": "https://carnavalesco.com.br/sidnei-carrioulo-acelera-reconstrucao-do-aguia-de-ouro-entramos-para-brigar-pelo-campeonato/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "SambaNews Oficial (Análise do samba Águia de Ouro 2027)",
            "url": "https://www.youtube.com/watch?v=g4KBzc9Hz4Q"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=G4Uew-nnxEg"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Concebido pelo carnavalesco Leandro Barboza e pelo enredista Tiago Freitas (egressos do Império de Casa Verde), 'Águia na Encantaria de Fés, Folguedos e Milagres que Deságuam no Sertão' propõe uma abordagem autoral do Nordeste que foge deliberadamente de clichês como Lampião, Maria Bonita e gibões. A espinha dorsal organiza o desfile em quatro grandes milagres sertanejos, abrindo com o transe místico da Jurema Sagrada nordestina e desembocando na chuva de fartura como metáfora da vitória e do retorno da Pompeia ao Grupo Especial.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Leandro Barboza e Tiago Freitas detalham os 4 setores)",
            "url": "https://carnavalesco.com.br/aguia-de-ouro-promete-nordeste-diferente-no-desfile-de-2027-queremos-fugir-do-senso-comum/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Rituais, folguedos e proposta do enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/video-aguia-de-ouro-mostra-fantasias-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Reconstrução do projeto para brigar pelo título)",
            "url": "https://carnavalesco.com.br/sidnei-carrioulo-acelera-reconstrucao-do-aguia-de-ouro-entramos-para-brigar-pelo-campeonato/"
          }
        ],
        "blocos": [
          {
            "titulo": "Divisão em 4 setores / 4 milagres (segundo Leandro Barboza e Tiago Freitas)",
            "itens": [
              "Setor 1 — Abertura mística da Jurema Sagrada (fogo, fumaça, chá e evocação ancestral) e o 1º milagre: o sol abrasador do sertão que abranda.",
              "Setor 2 — O 2º milagre: a fé e a devoção aos santos católicos populares (Padim Ciço, São José, São Pedro) que despertam a força para celebrar.",
              "Setor 3 — O 3º milagre: a explosão dos folguedos rurais e festas (cavalhadas, maracatus, bumba meu boi, festejos juninos, Galo da Madrugada, profetas da chuva e Marias cantadeiras) renovando a crença.",
              "Setor 4 — O 4º milagre: a chegada da chuva que transforma o sertão e simboliza a chuva de vitória da Águia de Ouro na Pompeia."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Mantendo Mestre Rodrigo Moleza — único mestre a gabaritar 40 pontos no Especial 2026 —, a 'Batucada da Pompeia' preparou um andamento em 4×4 apoiado em quatro bossas temáticas inspiradas no Nordeste, incorporando xote, baião, arrasta-pé, forró e suingue maxixado. No minidesfile na Fábrica do Samba, a bateria foi destaque pelo equilíbrio entre sustentação e criatividade das quebras e paradinhas; na corte, a chegada da cantora Solange Almeida como rainha de bateria reforça o vínculo cultural e musical com o enredo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Moleza revela andamento 4×4 e 4 bossas nordestinas)",
            "url": "https://carnavalesco.com.br/com-samba-e-bateria-em-evidencia-aguia-de-ouro-defende-identidade-propria-na-gravacao-do-audiovisual/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Avaliação da Batucada da Pompeia no minidesfile 2027)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 8 — Mestre Moleza)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-8-mestre-moleza/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Moleza — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=PJ22sQwk-U8"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Reforçada pelos diretores de harmonia Tiguês e Serginho e por ensaios dominicais antecipados na quadra, a Águia de Ouro mostrou entrosamento sólido entre a dupla Douglinhas Aguiar e Serginho do Porto, o coral comunitário e a bateria — inclusive levando cerca de 40 ritmistas ao vivo para o audiovisual. No minidesfile, o canto firme esteve presente em todos os setores, potencializado pela energia do esquenta com Solange Almeida.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Douglinhas e Serginho detalham preparação antecipada)",
            "url": "https://carnavalesco.com.br/com-samba-e-bateria-em-evidencia-aguia-de-ouro-defende-identidade-propria-na-gravacao-do-audiovisual/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do canto e pista no minidesfile 2027)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Águia de Ouro 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=xcG6it-OBWM"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Mesmo no Grupo de Acesso 1, o presidente Sidnei Carriuolo determinou à equipe de Leandro Barboza um projeto com estrutura de Grupo Especial, incluindo quatro carros alegóricos. Os projetos alegóricos e o cronograma de barracão foram antecipados já no primeiro semestre de 2026 visando dominar a produção até dezembro diante do carnaval antecipado de fevereiro de 2027, com promessa de uma abertura monumental inspirada na mística da Jurema.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Estrutura com 4 alegorias e abertura gigantesca)",
            "url": "https://carnavalesco.com.br/aguia-de-ouro-promete-nordeste-diferente-no-desfile-de-2027-queremos-fugir-do-senso-comum/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Cronograma de barracão antecipado até dezembro)",
            "url": "https://carnavalesco.com.br/sidnei-carrioulo-acelera-reconstrucao-do-aguia-de-ouro-entramos-para-brigar-pelo-campeonato/"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Os pilotos das fantasias assinadas por Leandro Barboza foram revelados à comunidade ainda em julho de 2026 com forte aprovação na quadra, entrando imediatamente em linha de produção. Os figurinos traduzem os múltiplos caminhos do enredo — dos rituais da Jurema Sagrada e devoções católicas às cavalhadas, maracatus, festejos juninos, profetas da chuva e Marias cantadeiras.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Apresentação dos pilotos de fantasias para 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/video-aguia-de-ouro-mostra-fantasias-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Repercussão dos protótipos na comunidade)",
            "url": "https://carnavalesco.com.br/sidnei-carrioulo-acelera-reconstrucao-do-aguia-de-ouro-entramos-para-brigar-pelo-campeonato/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Ruy Oliveira, a comissão de frente passou pelo minidesfile com poucas caracterizações definitivas, mas com movimentação bem ensaiada e integrada ao tripé luminoso que carregava o escudo da agremiação na abertura.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Avaliação da abertura e coreografia no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Águia de Ouro 2027 — Minidesfile)",
            "url": "https://www.youtube.com/watch?v=ULkvcH0MXt4"
          }
        ]
      }
    }
  },
  {
    "slug": "unidos-de-vila-maria",
    "nome": "Unidos de Vila Maria",
    "sigla": "UVM",
    "grupo": "acesso1",
    "cores": [
      "#16a34a",
      "#2563eb"
    ],
    "carnavalesco": "Mario Quintaes",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 5,
    "enredo": "Sonho e Realidade no Circo da Vida",
    "reeditado": true,
    "explicacaoEnredo": "Reedição do enredo de 2005, celebrando a magia do circo, seus artistas e a metáfora do picadeiro como reflexo da vida.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd (Sinopse Oficial 2027)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/o-grande-circo-vem-ai-leia-a-sinopse-do-enredo-que-a-vila-maria-ira-reeditar/",
      "topicos": [
        "Reedição do icônico desfile de 2005 (4º lugar no Grupo Especial), agora relido por Mauro Quintaes e pelo enredista Diego Araújo.",
        "Metáfora do picadeiro circense como espelho do cotidiano brasileiro, equilibrando-se na corda bamba entre dificuldades e esperança.",
        "Reorganização dos antigos 5 setores de 2005 para o formato do Acesso 1, preservando a crítica social mas priorizando leveza, alegria e leitura imediata."
      ]
    },
    "resumoIA": "Reedição lúdica e comunicativa. Já entra na pista no primeiro dia de ensaios técnicos (19/12) e volta em 16/01.",
    "ligaUrl": "https://ligasp.com.br/unidos-de-vila-maria-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=TZgbLTFx8Q4",
    "instagram": "https://www.instagram.com/eusouvilamaria",
    "ficha": {
      "carnavalesco": "Mauro Quintaes",
      "mestreBateria": "Marcel Bonfim",
      "interprete": "Clayton Reis",
      "rainhaBateria": "Nathany Piemonte",
      "casal": "Kadu Andrade e Camila Moreira",
      "comissaoFrente": "Renan Rodrigues"
    },
    "wiki": "Unidos_de_Vila_Maria",
    "ordemDestaque": [
      "samba-enredo",
      "harmonia",
      "enredo",
      "comissao-de-frente",
      "bateria",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Paulo da Magia, Vitor Santos, Makumba, Paulinho Chiclete e Toninho 44",
        "interprete": "Clayton Reis",
        "reeditadoNota": "Reedição de 2005",
        "letra": "A banda vai tocar... ô, ô, ô, ô!\nHoje tem alegria? Sim, senhor!\nO show vai começar, o povo vai aplaudir\nVila Maria e o grande circo vem aí!\n\nÉ pura emoção\nFaz meu coração... sonhar!\nVejam, é o circo da vida que vai passar!\nO sonho é arte\nQue parte rumo à realidade\nDo povo que não para de insistir\nNa corda bamba a sorrir\nQue usa a magia do artista\nDe balançar e não cair\n\nJá clareou, eu quero mais\nPaz e amor!\nVou sambar... porque\nO show tem que continuar!\n\nNo picadeiro da ilusão\nA fantasia arrasta a multidão\nNo palco da vida\nFadas que passeiam na imaginação\nHaja coração!\nÁgua que também entrou na dança\nÉ esperança,\nDe um amanhã melhor!\n\nÉ... são tantos circos diferentes\nSão emoções que de repente\nNos fazem apaixonar!\nE assim, as cortinas vão fechar\nMas nunca deixe de sonhar\nPois a magia não vai acabar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/unidos-de-vila-maria-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grcses-unidos-de-vila-maria-sp/samba-enredo-2027-sonho-e-realidade-no-circo-da-vida-reedicao-2005/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=TZgbLTFx8Q4"
          }
        ],
        "fontesTexto": "Obra consagrada de 2005 assinada por Paulo Magia, Vitor Santos, Makumba, Paulinho Chiclete e Toninho 44, o samba volta ao Anhembi na voz de Clayton Reis com altíssimo poder de comunicação popular — impulsionado pelo refrão 'A banda vai tocar, ô, ô, ô, ô / Hoje tem alegria? Sim senhor!'. Para o audiovisual da Liga-SP, a escola adotou ensaios setorizados (bateria, time de canto e coral separadamente antes da junção) buscando adequar a interpretação clássica aos critérios atuais de julgamento. No 1º ensaio técnico no Anhembi (19/12/2026), a cobertura do Carnavalesco destacou o alto astral, o bom contingente e o canto forte da comunidade, elogiando o conjunto musical de Mestre Marcel Bonfim e Clayton Reis e o 1º casal Kadu Andrade e Camila Moreira.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (1º Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/vila-maria-leva-alto-astral-ao-anhembi-e-tem-comunidade-como-destaque-no-primeiro-ensaio/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Preparação musical e gravação do audiovisual 2027)",
            "url": "https://carnavalesco.com.br/com-reedicao-de-samba-de-2005-vila-maria-esbanja-alegria-na-gravacao-do-audiovisual/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=TZgbLTFx8Q4"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Com a contratação do veterano Mauro Quintaes e do enredista Diego Araújo, a Vila Maria reedita 'Sonho e Realidade no Circo da Vida' (2005) sob um olhar contemporâneo. O principal desafio técnico foi condensar a estrutura de 2005 (que contou com cerca de 4 mil componentes em 5 setores) para o orçamento e o contingente do Grupo de Acesso 1 sem perder grandiosidade: a narrativa preserva o paralelo de crítica social entre o picadeiro e a luta diária do povo brasileiro, mas prioriza o humor, a imaginação que extrapola a realidade e a facilidade imediata de leitura pelo público e pelos jurados.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mauro Quintaes e Diego Araújo detalham a releitura)",
            "url": "https://carnavalesco.com.br/vila-maria-revive-o-circo-da-vida-e-mira-alto-com-mauro-quintaes-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse oficial do enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/o-grande-circo-vem-ai-leia-a-sinopse-do-enredo-que-a-vila-maria-ira-reeditar/"
          },
          {
            "tipo": "youtube",
            "nome": "A Voz de Quem Faz (Análise: Vila Maria 2027 vai reviver 2005?)",
            "url": "https://www.youtube.com/watch?v=pB_MCksCjkg"
          }
        ],
        "blocos": [
          {
            "titulo": "Diretrizes da releitura 2027 (Mauro Quintaes e Diego Araújo)",
            "itens": [
              "Adaptação da estrutura original de 5 setores de 2005 para o formato compacto do Acesso 1, contando a história de forma distribuída entre alas descritivas e alegorias híbridas.",
              "Manutenção da crítica social original equilibrada por uma aposta deliberada na leveza e na alegria no Anhembi.",
              "Atenção estratégica à clareza do roteiro/pasta para jurados sem engessar a plasticidade circense."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob regência de Mestre Marcel Bonfim, a bateria 'Cadência da Vila' construiu quatro arranjos musicais para 2027 — incluindo virada de três e um corre-chave no refrão do meio. Duas bossas foram exibidas no audiovisual e uma bossa adicional está sendo preparada exclusivamente para a avenida. A bateria já testou sua sustentação no minidesfile da Fábrica do Samba e na abertura oficial dos ensaios técnicos no Anhembi (19/12/2026).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Marcel Bonfim revela 4 arranjos e corre-chave)",
            "url": "https://carnavalesco.com.br/com-reedicao-de-samba-de-2005-vila-maria-esbanja-alegria-na-gravacao-do-audiovisual/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 9 — Mestre Marcel Bonfim)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-9-mestre-marcel-bonfim/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Marcel Bonfim — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=2ECnsgUODlA"
          },
          {
            "tipo": "youtube",
            "nome": "Carnavalesco (Opinião — 1º dia de Ensaios Técnicos SP 2027 em 19/12)",
            "url": "https://www.youtube.com/watch?v=1RGgCeXwozc"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A forte memória afetiva do samba de 2005 inflamou a comunidade da Zona Norte desde o audiovisual e os ensaios de quadra. Conduzida por Clayton Reis, a Vila Maria exibiu canto solto, alegre e de resposta vigorosa no minidesfile e abriu os testes de pista no primeiro ensaio técnico do Anhembi em 19 de dezembro de 2026.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Direção de carnaval e Clayton Reis comentam resposta da comunidade)",
            "url": "https://carnavalesco.com.br/com-reedicao-de-samba-de-2005-vila-maria-esbanja-alegria-na-gravacao-do-audiovisual/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Vila Maria 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=AhX5fVlxUxM"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (Vila Maria — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=DtXpTcIDo3w"
          },
          {
            "tipo": "youtube",
            "nome": "Carnavalesco (Opinião — Ensaio Técnico no Anhembi 19/12/2026)",
            "url": "https://www.youtube.com/watch?v=1RGgCeXwozc"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Apresentadas na Festa dos Protótipos com quadra ambientada em clima de circo, as fantasias são assinadas por Mauro Quintaes com o figurinista Rômulo Roque e os assistentes Marcelo e Ed (egressos do Vai-Vai). A proposta prioriza figurinos descritivos, divertidos, de compreensão instantânea pelo público e com acabamento primoroso ajustado à realidade financeira do Acesso 1.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Festa dos Protótipos e concepção das fantasias)",
            "url": "https://carnavalesco.com.br/vila-maria-revive-o-circo-da-vida-e-mira-alto-com-mauro-quintaes-no-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Band Folia (Vila Maria apresenta fantasias para 2027)",
            "url": "https://www.youtube.com/watch?v=RniIw-2RgN4"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "No barracão da Fábrica do Samba, Mauro Quintaes adotou uma solução plástica de síntese para compensar a diferença estrutural em relação a 2005: cada alegoria combina múltiplos elementos do imaginário circense em composições grandiosas e de fácil leitura, exaltando o trabalho artesanal de escultores, ferreiros e aderecistas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mauro Quintaes explica concepção alegórica e estrutura)",
            "url": "https://carnavalesco.com.br/vila-maria-revive-o-circo-da-vida-e-mira-alto-com-mauro-quintaes-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Bastidores do barracão da Vila Maria com Mauro Quintaes)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/vila-maria-sonho-em-relidade-no-barracao/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "No minidesfile da Fábrica do Samba, a comissão de frente apresentou uma prévia coreográfica lúdica inspirada nos personagens e na atmosfera vibrante do picadeiro circense.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Vila Maria 2027 — Comissão de Frente Minidesfile)",
            "url": "https://www.youtube.com/watch?v=TnodYax7c1Y"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Vila Maria 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=AhX5fVlxUxM"
          }
        ]
      }
    }
  },
  {
    "slug": "independente-tricolor",
    "nome": "Independente Tricolor",
    "sigla": "IND",
    "grupo": "acesso1",
    "cores": [
      "#dc2626",
      "#111827"
    ],
    "carnavalesco": "Yuri Aguiar e Luiz Marques",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 8,
    "enredo": "Os Três Obás do Rei: Na Bahia da Poesia, dos Traços e das Canções",
    "explicacaoEnredo": "Homenagem à tríade baiana formada por Jorge Amado, Carybé e Dorival Caymmi.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Fecha o Acesso I no domingo (07/02). Observar nos ensaios de 10/01 e 16/01 a energia de canto e compactação.",
    "ligaUrl": "https://ligasp.com.br/independente-tricolor-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=CKFvACR7pBs",
    "instagram": "https://www.instagram.com/grcesindependente",
    "ficha": {
      "mestreBateria": "Higor Silva",
      "carnavalesco": "Yuri Aguiar",
      "rainhaBateria": "Ana Paula França",
      "interprete": "Chitão Martins",
      "casal": "Allan Mattos e Kihara Costa",
      "comissaoFrente": "Edgard Junior"
    },
    "wiki": "Independente_Tricolor",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Márcio André, Thiago Meiners, Myngauzinho, André Valêncio, Rafael Aranha, Sergião da Vila, Daniel Rizzo, Fabrício SP, Nederson Iglas e Rafael Tubino",
        "interprete": "Chitão Martins",
        "letra": "Respeite os filhos do dendê\nÊ laroyê, pro senhor do amanhã\nE na poeira do chão do terreiro\nA Bahia, orun por inteiro, é de iaô, é de ogã\nNo candomblé do preceito e àdúrà\nSanta Trindade do meu altar\nBanho de abô, batismo de cada ori\nCatulagem firmada no axé, no mar...\nE todo dia 2 de fevereiro\nOferenda e capoeira pra rainha Iemanjá\n\nTem atabaque, toca o berimbau\nJangadeiro leva toda fé\nMoça baiana roda saia colorida\nPra ver a vida com sabor de acarajé\n\nAs ruas de Salvador foram paisagens\nLindas imagens, inspiração\nNo coração do Pelô, um cadinho de amor\nEm cada tinta, cada verso e canção\n\"É doce morrer no mar\"...\nPra seguir sonhando feito Gabriela\nO trio da Bahia, sentinela\nNo Opô Afonjá vem coroar os Obás de Xangô\nSob o machado e os tambores da macumba\nQue se cumpra a homenagem, Kabecilê Kaô\n\nAirá Odó! Oba ní sá, Airá Odó! (bis)\nNa Bahia de Caymmi, Jorge Amado e Carybé\nO alujá da Independente Tricolor",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/independente-tricolor-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grces-independente-tricolor/samba-enredo-2027-os-tres-obas-do-rei-na-bahia-da-poesia-dos-tracos-e-das-cancoes/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=CKFvACR7pBs"
          }
        ],
        "fontesTexto": "Escolhido como Samba 6 na eliminatória interna, o hino (Marcio André, Thiago Meiners, Myngauzinho, André Valencio, Rafael Aranha, Sergião da Vila, Daniel Rizzo, Fabrício SP, Nederson Iglas e Tubino) é tratado pela escola como a 'mola propulsora' do Carnaval 2027. Segundo Thiago Meiners, a objetividade da sinopse permitiu uma composição intuitiva e pulsante, cujo grande trunfo é o refrão principal em iorubá — 'Airá odô, oba ni sá, airá odô' (saudação a Xangô Airá no Ilê Axé Opô Afonjá) — que combina força melódica, fácil assimilação e energia de alujá para sustentar o encerramento dos desfiles de domingo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da obra campeã, refrão em iorubá e bastidores)",
            "url": "https://carnavalesco.com.br/aluja-da-independente-tricolor-vence-disputa-de-samba-enredo-para-homenagear-obas-do-rei-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Samba impulsiona ensaio de rua e elogio de Mestre Higor)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/samba-impulsiona-ensaio-de-rua-independente-tricolor/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=CKFvACR7pBs"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Desenvolvido por Yuri Aguiar (mantido na escola) e Luiz Marques (reforço da comissão de carnaval), 'Os Três Obás do Rei: Na Bahia da Poesia, dos Traços e das Canções' pede licença a Exu e saúda Xangô para celebrar a amizade e a obra dos três 'arquitetos espirituais' da Bahia — Jorge Amado (literatura), Hector Carybé (artes plásticas) e Dorival Caymmi (música). Iniciados como Obás (ministros de Xangô) no terreiro Ilê Axé Opô Afonjá, os três artistas são exaltados como guardiões da resistência ancestral, do sincretismo, do candomblé, do mar e das ladeiras de Salvador, em diálogo com o premiado documentário '3 Obás de Xangô'.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Justificativa oficial e conceito dos Três Obás)",
            "url": "https://carnavalesco.com.br/independente-tricolor-homenageia-tres-artistas-filhos-de-xango-em-enredo-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Três gênios da arte — conceito e dupla de carnavalescos)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/tres-genios-da-arte-conheca-o-enredo-da-independente-tricolor/"
          },
          {
            "tipo": "analise",
            "nome": "Canal do Carnaval (Análise do enredo: arte, amizade e ancestralidade)",
            "url": "https://canaldocarnaval.com.br/os-tres-obas-do-rei-independente-tricolor-exalta-arte-amizade-e-ancestralidade-em-enredo-para-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Pilares do enredo da Independente Tricolor",
            "itens": [
              "Saudação ritual a Exu e Xangô (Rei de Oyó) e a consagração dos três amigos como Obás no Ilê Axé Opô Afonjá.",
              "A Bahia da Poesia (Jorge Amado e personagens populares como Gabriela), dos Traços (a estética afro-baiana de Carybé) e das Canções (o mar, pescadores e Iemanjá em Dorival Caymmi).",
              "A arte como ferramenta de preservação cultural, resistência do povo negro e construção da identidade nacional."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Comandada por Mestre Higor Silva, a 'Ritmo Forte' colhe a continuidade da pesquisa de matriz africana iniciada em 2026 ('N'Goma'), antecipando arranjos e bossas de alujá e pegada afro-baiana desde a apresentação do samba campeão. Nos ensaios de rua e no minidesfile, o mestre destacou o encaixe natural da bateria com a pulsação do samba, projetando amplas possibilidades rítmicas para o Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Higor detalha continuidade rítmica afro)",
            "url": "https://carnavalesco.com.br/aluja-da-independente-tricolor-vence-disputa-de-samba-enredo-para-homenagear-obas-do-rei-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Mestre Higor comenta força do samba no ensaio de rua)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/samba-impulsiona-ensaio-de-rua-independente-tricolor/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 15 — Mestre Higor Silva)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-15-mestre-higor-silva/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Higor — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=zN10y91zL7c"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "O intérprete Chitão Martins destacou que o Samba 6 foi escolhido pela resposta imediata da comunidade já nas audições internas na Vila Guilherme. Tanto nos ensaios de rua quanto no minidesfile na Fábrica do Samba, o canto forte dos refrões e das passagens de axé demonstrou fôlego para a responsabilidade de encerrar a noite de domingo do Grupo de Acesso 1.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Chitão Martins analisa adesão da comunidade e fechamento do desfile)",
            "url": "https://carnavalesco.com.br/aluja-da-independente-tricolor-vence-disputa-de-samba-enredo-para-homenagear-obas-do-rei-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Canto e impulso comunitário no ensaio de rua)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/samba-impulsiona-ensaio-de-rua-independente-tricolor/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Independente Tricolor 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=cykqlkGdTK8"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Alçados do segundo para o primeiro pavilhão após a formação na própria escola, Allan Mattos e Kihara Costa prepararam a coreografia especificamente para o Samba 6 ainda durante a disputa interna. Orientados pela preparadora Ana Reis, aproveitam a bagagem de movimentação afro/ijexá construída em 2026 enquanto lapidam o controle de giros e sequências mais lentas para evitar dubiedades diante dos jurados.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Allan Mattos e Kihara Costa detalham coreografia e preparação com Ana Reis)",
            "url": "https://carnavalesco.com.br/aluja-da-independente-tricolor-vence-disputa-de-samba-enredo-para-homenagear-obas-do-rei-no-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Independente Tricolor 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=cykqlkGdTK8"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob comando do coreógrafo Edgard Junior, a comissão de frente apresentou no minidesfile na Fábrica do Samba uma amostra cênica e gestual alinhada à espiritualidade afro-baiana e à saudação aos orixás do enredo.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Independente Tricolor 2027 — Comissão de Frente)",
            "url": "https://www.youtube.com/watch?v=92xTjumsUd4"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Independente Tricolor 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=cykqlkGdTK8"
          }
        ]
      }
    }
  },
  {
    "slug": "x9-paulistana",
    "nome": "X-9 Paulistana",
    "sigla": "X9P",
    "grupo": "acesso1",
    "cores": [
      "#16a34a",
      "#dc2626"
    ],
    "carnavalesco": "Amauri Santos",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 1,
    "enredo": "Se o Rio Muda de Curso... Poderá Mudar o Curso da História",
    "reeditado": true,
    "explicacaoEnredo": "Reedição do aclamado enredo de 2003 sobre as águas, rios brasileiros e a relação entre natureza e civilização.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "Site Oficial X-9 Paulistana (Sinopse 2027)",
      "url": "http://www.x9paulistana.com.br/sinopse-2027/",
      "topicos": [
        "Conceito central de 'reencontro' com o histórico enredo de 2003 (3º lugar no Especial, originalmente de Lucas Pinto), agora por Amauri Santos e Leonardo Dahy.",
        "Navegação do Rio Anhembi (Tietê) às águas de Pi Iê Rê / Jeribatiba (Rio Pinheiros): povos originários, vilarejo jesuíta, rota comercial e quilombo/travessia de escravizados.",
        "Ciclo urbano e contemporâneo: jóquei, clubes, usinas, arquitetura moderna da Marginal Pinheiros, poluição e o clamor ecológico urgente por revitalização e sustentabilidade."
      ]
    },
    "resumoIA": "Abre o domingo do Acesso I com um samba histórico. Ensaios técnicos em 19/12 e 15/01.",
    "ligaUrl": "https://ligasp.com.br/x-9-paulistana-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=k0pe59nA-Nc",
    "instagram": "https://www.instagram.com/x9paulistanaoficial",
    "ficha": {
      "carnavalesco": "Amauri Santos",
      "mestreBateria": "Mestre Keel",
      "rainhaBateria": "Valéria de Paula",
      "casal": "Igor Sena e Janny Moreno",
      "comissaoFrente": "Pedro Vinícius"
    },
    "wiki": "X-9_Paulistana",
    "ordemDestaque": [
      "samba-enredo",
      "harmonia",
      "bateria",
      "enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Royce do Cavaco, Léo do Cavaco e Edson Dino",
        "interprete": "",
        "reeditadoNota": "Reedição de 2003",
        "letra": "Amanheceu\nVai clareando, um novo dia se anuncia\nÉ a X-9\nNa passarela feito um rio de alegria\nA mão de Deus abençoou\nSua água já foi cristalina\nPi ie rê, Jeribatiba\nUma história que fascina\nÉ o Rio Pinheiros\nPresente da mãe natureza\nRelembro o povo nativo a cantar\nEm seu leito a navegar\n\nCanoeiro, ê... Canoeiro, á...\nRemando, remando\nPra lá e pra cá\n(Ayê Yêo) Ayê Yêo Oxum (bis)\nClamava o negro pra se libertar\n\nEm busca de riquezas\nO bandeirante passou\nUsinas, turbinas giraram\nA energia chegou\nSão Paulo...\nCom o progresso, a poluição\nVive o tempo de degradação\nTemos que refletir\nMarginal Pinheiros:\nArquitetura, um pomar de cultura\n\nChora...\nA natureza implora\nSe o rio muda de curso (bis)\nPoderá mudar o curso da história",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/x-9-paulistana-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/x-9-paulistana/samba-enredo-2027-se-o-rio-muda-de-curso-podera-mudar-o-curso-da-historia/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=k0pe59nA-Nc"
          }
        ],
        "fontesTexto": "Clássico de 2003 composto por Royce do Cavaco, Léo do Cavaco e Edson Dino, o samba recebeu arranjo deliberadamente tradicional de Bruno Carvalho no audiovisual da Liga-SP, preservando o equilíbrio original entre cordas e percussão sem descaracterizar a melodia poética ('Amanheceu / Vai clareando um novo dia se anuncia'). A gravação foi validada já na primeira tomada e marcou o retorno emocionante de Royce do Cavaco (em recuperação de AVC) dividindo o microfone principal com Daniel Collete, que prepara uma intervenção surpresa na introdução para o desfile.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bruno Carvalho, Royce e Daniel Collete detalham arranjo)",
            "url": "https://carnavalesco.com.br/amanheceu-x-9-paulistana-grava-reedicao-de-samba-sobre-o-rio-pinheiros/"
          },
          {
            "tipo": "youtube",
            "nome": "A Voz de Quem Faz (Análise do Samba-Enredo X-9 Paulistana 2027)",
            "url": "https://www.youtube.com/watch?v=yQ7xuxQ1Yjk"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "X-9 Paulistana Oficial (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=LU9vwlyPTJU"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "De volta ao Grupo de Acesso 1 após o vice-campeonato do Acesso 2 em 2026, a X-9 Paulistana aposta na reedição de 'Se o Rio Muda de Curso… Poderá Mudar o Curso da História' (2003), assinada pelo carnavalesco Amauri Santos e pelo enredista Leonardo Dahy. A sinopse oficial define 2027 como um 'reencontro', percorrendo as transformações do Rio Pinheiros — das águas puras indígenas (Pi Iê Rê, Jeribatiba) e da resistência negra ao avanço das usinas, do eixo financeiro da Marginal Pinheiros e da degradação ambiental — para atualizar, 24 anos depois, o apelo pela recuperação ecológica dos rios de São Paulo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Site Oficial X-9 Paulistana (Sinopse Oficial 2027)",
            "url": "http://www.x9paulistana.com.br/sinopse-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Resgate histórico e bastidores da reedição)",
            "url": "https://carnavalesco.com.br/amanheceu-x-9-paulistana-grava-reedicao-de-samba-sobre-o-rio-pinheiros/"
          }
        ],
        "blocos": [
          {
            "titulo": "Percurso temático na sinopse oficial 2027",
            "itens": [
              "Origens naturais e espirituais: Rio Anhembi/Tietê rumo às águas cristalinas de Pi Iê Rê (Jeribatiba), povos originários, Oxum e travessia quilombola.",
              "Transformação urbana: vilarejo jesuíta, rota comercial, bandeirantes, jóquei, clubes, usinas hidrelétricas e a modernidade arquitetônica da Marginal Pinheiros.",
              "Clamor ecológico contemporâneo: denúncia da poluição e defesa da vida nativa, do esporte, da cultura e da sustentabilidade."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Mestre Keel Silva imprimiu a identidade contemporânea da 'Pulsação Nota 1000' sobre a métrica clássica de 2003: o andamento foi calibrado em 144 BPM — apontado como trunfo confortável tanto para a gravação quanto para o canto e a evolução na passarela. Duas bossas entraram no audiovisual, três já estão prontas para o Anhembi e uma quarta está em desenvolvimento. No 1º ensaio técnico no Anhembi (19/12/2026), o Carnavalesco destacou a força do canto da comunidade, o trabalho da bateria, o 1º casal (Igor Sena e Janny Moreno) e a comissão de frente de Pedro Vinícius, apontando apenas pequenos ajustes de posicionamento e alinhamento.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (1º Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/canto-da-comunidade-e-o-casal-se-destacam-no-primeiro-ensaio-tecnico-da-x-9-paulistana/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Keel revela BPM de 144 e plano de 3 a 4 bossas)",
            "url": "https://carnavalesco.com.br/amanheceu-x-9-paulistana-grava-reedicao-de-samba-sobre-o-rio-pinheiros/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 13 — Mestre Keel Silva)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-13-mestre-keel-silva/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Keel — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=cttUs9dh9w0"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (X-9 Paulistana 2027 — Minidesfile e Breques)",
            "url": "https://www.youtube.com/watch?v=4YYi8z1DKWQ"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "No minidesfile na Fábrica do Samba, a X-9 exibiu uma comunidade aguerrida e com o samba na ponta da língua, sustentando o canto do início ao fim e sinalizando ambição real na disputa pelo retorno ao Especial. A disciplina de ensaios também ficou evidente no audiovisual gravado em tomada única.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do canto e força comunitária no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (X-9 Paulistana — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=Wzzk0kvGynk"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Apesar da entrega dos componentes no minidesfile, a análise especializada apontou um ponto de atenção crucial: a escola apresentou oscilações de andamento, correndo em determinados trechos da pista. Como será a primeira escola a abrir o domingo de Acesso 1 no Anhembi, o controle de cadência e evolução ganhou foco prioritário já na estreia dos ensaios técnicos gerais (19/12/2026).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Diagnóstico do andamento e evolução no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Carnavalesco (Opinião — 1º dia de Ensaios Técnicos no Anhembi 19/12/2026)",
            "url": "https://www.youtube.com/watch?v=1RGgCeXwozc"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Pedro Vinícius, a comissão de frente teve avaliação positiva no minidesfile na Fábrica do Samba, destacando-se pela sincronia do elenco e pela clareza imediata na leitura da proposta visual do enredo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Avaliação da comissão de frente no minidesfile)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (X-9 Paulistana 2027 — Comissão de Frente)",
            "url": "https://www.youtube.com/watch?v=UxXonSCp5cc"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal formado por Igor Sena e Janny Moreno recebeu elogios no minidesfile pela sintonia e pela forma expressiva como traduziu a fluidez e a temática das águas do Rio Pinheiros na coreografia do pavilhão.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise do bailado de Igor Sena e Janny Moreno)",
            "url": "https://carnavalesco.com.br/minidesfiles-x-9-aposta-na-comunidade-mancha-verde-encanta-com-proposta-infantil-e-rosas-de-ouro-mostra-seguranca/"
          },
          {
            "tipo": "youtube",
            "nome": "Off Carnaval (X-9 Paulistana — Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=Wzzk0kvGynk"
          }
        ]
      }
    }
  },
  {
    "slug": "dom-bosco-de-itaquera",
    "nome": "Dom Bosco de Itaquera",
    "sigla": "DBI",
    "grupo": "acesso1",
    "cores": [
      "#2563eb",
      "#facc15"
    ],
    "carnavalesco": "Fábio Gouveia",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 2,
    "enredo": "O Auto do Boi: Morte e Ressurreição da Lenda do Touro Negro no Reino de Guaré",
    "explicacaoEnredo": "Histórias de resistência do Boi que pintou a cara de preto, colocou a estrela na testa e foi farrar em noite de São João.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Enredo autoral e folclórico. Ensaios técnicos em 09/01 e 22/01 no Anhembi.",
    "ligaUrl": "https://ligasp.com.br/dom-bosco-de-itaquera-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=fohXylHBiAY",
    "instagram": "https://www.instagram.com/domboscodeitaqueraoficial",
    "ficha": {
      "carnavalesco": "Fabio Gouveia",
      "mestreBateria": "Mestre Bola",
      "interprete": "Rodrigo Atração",
      "rainhaBateria": "Mayra Barbosa",
      "casal": "Leonardo Henrique e Mariana Vieira",
      "comissaoFrente": "Luana Poletti"
    },
    "wiki": "Dom_Bosco_de_Itaquera",
    "ordemDestaque": [
      "enredo",
      "harmonia",
      "bateria",
      "evolucao",
      "samba-enredo",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Gui Cruz, Douglas Chocolate, Darlan Alves, Portuga, Imperial, Luciano Rosa, Vitor Gabriel, Reinaldo Marques, Cacá Mascarenhas e Willian Tadeu",
        "interprete": "Rodrigo Atração",
        "letra": "Senhora dona da casa, dê licença pra contar\nA magia que encanta as matracas ao luar\nEle é forte destemido, aportou no Brasil\nDesejo de Catirina, sacrifício que surgiu\nTouro Negro do Guaré, desafio por amor\nNa peleja da vida, vibra o couro do tambor\nCicatrizes nas campinas, esperança sem dor\nÉ memória ancestral... (Ancestral)\nTodo bem venceu o mal\n\nÊ Boi... No suor dos Guajajaras\nNo batuque proibido, resistência é toada\nÊêê Boi... Ê Boi da Cara Preta\nO vaqueiro encantado não tem medo de careta\n\nPartiu meu cazumbá, no rio-mar, é soberano\nBrinquedo de criança, na chegança, meu boi de pano\nDança o sagrado pelo tempo\nE acende o segredo no céu feito fogueira\nEngerando a paixão, no coração, quando o bicho vira estrela\nPega na cara do boi, cuida pra não escapar\nQuem tem fé agarra ele; quem não tem que vá pra lá\n\nVaqueirada me chamou, vou bater caixa de guerra (bis)\nA Dom Bosco encantada, ninguém segura\nQuero ver desafiar, o meu boi solto na rua",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/dom-bosco-de-itaquera-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grces-dom-bosco/samba-enredo-2027-o-auto-do-boi/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=fohXylHBiAY"
          }
        ],
        "fontesTexto": "Eleito entre 14 obras inscritas no concurso aberto da escola, o Samba 10 (Gui Cruz, Douglas Chocolate, Darlan Alves, Portuga, Imperial, Luciano Rosa, Vitor Gabriel, Reinaldo Marques, Cacá Mascarenhas e Willian Tadeu) é classificado pelo diretor musical Cris Viana como um dos maiores da história da Dom Bosco. A obra se destaca pelas múltiplas dinâmicas, obrigações melódicas ricas, citação musical a Jair Rodrigues e versos de forte apelo popular pensados para o 2º horário de desfile — especialmente 'Vaqueirada me chamou', os 'Ê boi' do refrão do meio e o grito 'Pega na cara do boi / Cuida pra não escapar'. A ala de cavaquinhos (dirigida por Cauêzinho, com Didi Pinheiro, maestro Sirley e Cicinho) desenvolve solos e arranjos em evolução contínua ao longo dos ensaios.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da final, métrica e versos-chave do Samba 10)",
            "url": "https://carnavalesco.com.br/pega-na-cara-do-boi-dom-bosco-escolhe-samba-com-apelo-popular-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Cris Viana analisa riqueza melódica e arranjos de cordas)",
            "url": "https://carnavalesco.com.br/dom-bosco-de-itaquera-transforma-gravacao-audiovisual-em-celebracao-de-o-auto-do-boi/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=fohXylHBiAY"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu terceiro carnaval seguido à frente da Escola do Padre, Fábio Gouveia (com pesquisa de Jaime Branco) desenvolve 'O Auto do Boi — Morte e Ressurreição da Lenda do Touro Negro no Reino de Guaré — Histórias de Resistência do Boi que Pintou a Cara de Preto, Colocou a Estrela na Testa e Foi Farrar em Noite de São João'. Inspirado em álbum histórico do Bumba Meu Boi de Maracanã e na religiosidade afro-pindorâmica maranhense, o enredo transcende o folclore tradicional (Catirina, matracas, cazumbás e vaqueiros) para transformar o Touro Negro de cara pintada de preto em ícone de resistência negra, indígena e popular.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Proposta cultural e inspiração no Boi de Maracanã)",
            "url": "https://carnavalesco.com.br/o-auto-do-boi-e-o-enredo-da-dom-bosco-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Sagrado e festivo: concepção do enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/sagrado-e-festivo-dom-bosco-lanca-enredo-que-exalta-as-manifestacoes-populares-do-boi/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Auto do Boi — pesquisa de Jaime Branco e Fábio Gouveia)",
            "url": "https://sasp.com.br/auto-do-boi-e-o-enredo-da-dom-bosco-de-itaquera-para-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos conceituais de 'O Auto do Boi'",
            "itens": [
              "Ciclo tradicional de morte e ressurreição do Touro Negro no Reino de Guaré, passando pelo desejo de Catirina e pelos folguedos de São João.",
              "Referência direta à tradição maranhense do Bumba Meu Boi de Maracanã, às matracas, aos cazumbás e à religiosidade afro-pindorâmica.",
              "Leitura política e ancestral: o boi que pintou a cara de preto como símbolo de liberdade, coragem e afirmação cultural."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Para construir os arranjos da 'Bateria Gloriosa', a diretoria de Mestre Bola viajou ao Maranhão para pesquisar presencialmente as batidas típicas dos bois tradicionais e traduzi-las para a linguagem percussiva de escola de samba. A bateria preparou uma bossa dedicada ao audiovisual, reserva uma segunda bossa inédita para o Anhembi e avalia incluir um apagão estratégico na avenida, calibrando o BPM em ensaios integrados com o coral e a ala musical.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Bola revela bossa extra e possível apagão)",
            "url": "https://carnavalesco.com.br/dom-bosco-de-itaquera-transforma-gravacao-audiovisual-em-celebracao-de-o-auto-do-boi/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Pesquisa de batidas no Maranhão e definição de BPM)",
            "url": "https://carnavalesco.com.br/pega-na-cara-do-boi-dom-bosco-escolhe-samba-com-apelo-popular-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 18 — Mestre Bola)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-18-mestre-bola-dom-bosco/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Bola — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=TtejtzpkOwo"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A ala musical ganha o reforço do estreante Rodrigo Atração no microfone principal (preservando o grito-mantra 'Vai pensando que a gente só reza', acompanhado por Yara Melo, Ariane Cuer e Washington Vinícius). Sob coordenação do diretor de carnaval Carlos Shakila, a escola implantou treinamentos mensais baseados no manual do julgador e ensaios específicos de coral, colhendo forte explosão comunitária no audiovisual (que contou até com um boi-bumbá evoluindo no estúdio) e no minidesfile na Fábrica do Samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Rodrigo Atração e Carlos Shakila detalham preparação do canto)",
            "url": "https://carnavalesco.com.br/dom-bosco-de-itaquera-transforma-gravacao-audiovisual-em-celebracao-de-o-auto-do-boi/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista com o estreante Rodrigo Atração)",
            "url": "https://carnavalesco.com.br/estreante-na-dom-bosco-interprete-rodrigo-atracao-revela-vontade-de-fazer-historia-na-escola/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Dom Bosco 2027 — Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=JHS8WEo7YCY"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Os protótipos das fantasias assinadas por Fábio Gouveia foram apresentados antecipadamente durante a final de samba-enredo no Circo Social Dom Bosco (julho de 2026), revelando uma estética maranhense vibrante e festiva marcada por franjas multicoloridas — assinatura visual presente tanto nos figurinos de ala quanto no novo pavilhão de enredo.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Apresentação dos protótipos e identidade visual de franjas)",
            "url": "https://carnavalesco.com.br/pega-na-cara-do-boi-dom-bosco-escolhe-samba-com-apelo-popular-para-2027/"
          }
        ]
      },
      "alegoria": {
        "status": "analise",
        "fontesTexto": "Em dezembro de 2026, o carnavalesco Fábio Gouveia divulgou imagens dos avanços no barracão da Dom Bosco, evidenciando o trabalho artesanal coletivo na escultura e acabamento das estruturas alegóricas que darão escala ao universo do Touro Negro e da festa de São João no Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Fábio Gouveia mostra o Carnaval que nasce no barracão)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/fabio-gouveia-mostra-o-carnaval-que-nasce-no-barracao-da-dom-bosco/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal Leonardo Henrique e Mariana Vieira planeja uma reinvenção coreográfica completa para 2027: deixando para trás o registro mais solene de 2026 ('Mariama'), a dupla construiu uma linha de dança mais leve, expansiva e festiva para dialogar com a energia do Bumba Meu Boi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Leonardo Henrique e Mariana Vieira falam da nova coreografia)",
            "url": "https://carnavalesco.com.br/pega-na-cara-do-boi-dom-bosco-escolhe-samba-com-apelo-popular-para-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Dom Bosco 2027 — Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=JHS8WEo7YCY"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Vencedora do prêmio Estrela do Carnaval no Acesso 1 em 2026, a comissão de frente coreografada por Luana Poletti apresentou no minidesfile na Fábrica do Samba a prévia cênica inspirada nos personagens e ritos do Auto do Boi.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Dom Bosco 2027 — Comissão de Frente Minidesfile)",
            "url": "https://www.youtube.com/watch?v=9l58KSWPe9A"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Dom Bosco 2027 — Minidesfile Ao Vivo 4K)",
            "url": "https://www.youtube.com/watch?v=JHS8WEo7YCY"
          }
        ]
      }
    }
  },
  {
    "slug": "morro-da-casa-verde",
    "nome": "Morro da Casa Verde",
    "sigla": "MCV",
    "grupo": "acesso1",
    "cores": [
      "#16a34a",
      "#ec4899"
    ],
    "carnavalesco": "Ulisses Bara",
    "dataDesfile": "07/02/2027 (Domingo)",
    "ordem": 7,
    "enredo": "Reconto Minha Fé: O Conto de um Ponto Catimbozeiro",
    "explicacaoEnredo": "Imersão na espiritualidade do Catimbó-Jurema, celebrando a sabedoria dos mestres, ervas sagradas e cantos de cura.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd (Sinopse Oficial 2027)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/morro-da-casa-verde-sinopse-enredo-carnaval-2027/",
      "topicos": [
        "Enredo de Ulisses Bara com pesquisa de Gabriela Bertti e Matheus Godoy celebrando o retorno da escola campeã do Acesso 2 (2026) ao Grupo de Acesso 1.",
        "Imersão na Jurema Sagrada e no Catimbó — manifestação religiosa genuinamente brasileira fincada na pajelança indígena e na resistência afro-nordestina.",
        "Jornada de Seu Zé do Catimbó (José de Aguiar, matriz/primitivo de Zé Pilintra), unindo cura, ervas sagradas, mistério e malandragem protetora do Nordeste ao Sudeste."
      ]
    },
    "resumoIA": "Enredo de identidade forte e bateria tradicional. Ensaio técnico marcado para 17/01.",
    "ligaUrl": "https://ligasp.com.br/morro-da-casa-verde-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=z6pEZcsIp1E",
    "instagram": "https://www.instagram.com/morrodacasaverde",
    "ficha": {
      "carnavalesco": "Ulisses Bara",
      "mestreBateria": "Leonardo Bonfim",
      "interprete": "Wantuir de Oliveira",
      "rainhaBateria": "Andreya Venâncio",
      "casal": "João Lucas e Juliana Souza",
      "comissaoFrente": "Carllos Alves"
    },
    "wiki": "Morro_da_Casa_Verde",
    "ordemDestaque": [
      "bateria",
      "enredo",
      "harmonia",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Celsinho Mody, Rubens Gordinho, Thiago de Souza, Douglas Chocolate, André Ricardo, Márcia Macedo e Juninho FPA",
        "interprete": "Wantuir de Oliveira",
        "letra": "A lua brilha feito candeia\nIlumina a aldeia sob o encanto do pajé\nEu vim de longe com minha corrente forte\nOnde a vida vence a morte\nNos mistérios desse chão\nTrago no peito o canto que vem da mata\nFeito flecha que desata\nMeus caminhos no sertão\n\nYaya plantei na pedra\nNa pedra eu plantei a flor (bis)\nSemente que brotou foi a Jurema\nA justiça não tem pena daquele que o mal plantou (bis)\n\nDefuma ê! Defuma ê, camará! (bis)\n\nTrago imburana de cheiro, Angico e Vajucá,\nCachimbo de aroeira, o vinho do Juremá\n\"Etâ Jurema, Etâ etâ Juremá\" (bis)\n\nBate no couro embalando o maracá\nMe chamo José de Aguiar!\nAgora eu quero ver\nMalandro não pode correr!\nDe terno branco, quem vem?\nSamba no pé pra quem tem!\nMas não ando só, mainha, não ando só!\nQuando enfrento uma demanda, nem amasso o paletó\n\nFumaça subiu o morro\nOlha só quem vem de lá\nVem saravá, Seu Zé, vem saravá\nÉ o Rei do Catimbó, o seu ponto eu vou riscar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/morro-da-casa-verde-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/sc-morro-da-casa-verde/samba-enredo-2027-reconto-minha-fe-o-conto-de-um-ponto-catimbozeiro/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=z6pEZcsIp1E"
          }
        ],
        "fontesTexto": "Criado por encomenda pelo mesmo núcleo de compositores pelo quarto ano seguido (Celsinho Mody, Rubens Gordinho, Thiago SP, Douglas Chocolate, André Ricardo, Márcia Macedo e Juninho FPA) em diálogo aberto com a sinopse definitiva, o samba é apontado como uma das obras mais autênticas da safra 2027. Rubens Gordinho explica que a célula melódica resgata diretamente o samba de roda, o samba de terreiro, o samba de caboclo e os pontos de macumba, enquanto Celsinho Mody destaca a escolha por refrões diretos e narrados na voz de José de Aguiar ('Me chamo José de Aguiar! Agora eu quero ver...' e 'Vem saravá, Seu Zé') para permitir que de crianças a baianas cantem com alegria e respiração confortável.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Rubens Gordinho e Celsinho Mody analisam melodia e fundamento)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-mira-desfile-potente-com-samba-de-forte-identidade-cultural/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha SASP — Tier List Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Vale Um Inscrito (Giro SP — Ranking dos Sambas Acesso 1 2027)",
            "url": "https://www.youtube.com/watch?v=cvIlqhM2938"
          },
          {
            "tipo": "youtube",
            "nome": "Liga Carnaval SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=z6pEZcsIp1E"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "De volta ao Grupo de Acesso 1 após conquistar o título do Acesso 2 em 2026, o Morro da Casa Verde entrega a Ulisses Bara e aos enredistas Gabriela Bertti e Matheus Godoy o enredo 'Reconto Minha Fé: O Conto de um Ponto Catimbozeiro'. O desfile abre os portais da encantaria para contar a formação do Catimbó e da Jurema Sagrada — partindo da pajelança indígena e da farmacopeia nordestina (imburana, angico, vajucá, cachimbo de aroeira e vinho do Juremá) até acompanhar a caminhada de Seu Zé do Catimbó (José de Aguiar) rumo ao Sudeste, fundindo espiritualidade, justiça e malandragem.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse oficial do enredo 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/morro-da-casa-verde-sinopse-enredo-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mergulho na Jurema Sagrada e história do Catimbó)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-mergulha-na-jurema-sagrada-e-levara-a-historia-do-catimbo-ao-anhembi-no-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ulisses Bara explica a virada narrativa Nordeste–Sudeste)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-apresenta-fantasias-para-exaltar-o-catimbo-em-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Arco narrativo e geográfico do desfile",
            "itens": [
              "Raízes na caatinga e pajelança indígena: encantos do pajé, surgimento da Jurema na pedra e sabedoria de cura das ervas (farmacopeia).",
              "Consolidação do Catimbó nordestino: rituais de defumação, cachimbo de aroeira, maracá e pontos cantados.",
              "Migração para o Sudeste e consagração de José de Aguiar (Seu Zé do Catimbó): do rústico sertanejo à malandragem protetora de terno branco que sobe o morro."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Mestre Léo Bonfim desenhou a 'Bateria do Morro' integralmente em função do enredo e da métrica silábica do samba: o andamento será mais cadenciado ('mais para trás') do que em 2026 para casar ala musical e percussão com respiro. A escola preparou quatro bossas temáticas construídas com claves de catimbó e matrizes nortistas/nordestinas da Jurema até a virada para Seu Zé, além de praticamente duplicar o contingente da ala de tambores para dar peso ritualístico às convenções.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Léo Bonfim detalha 4 bossas, andamento e duplicação dos tambores)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-mira-desfile-potente-com-samba-de-forte-identidade-cultural/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Resenha no Quartinho EP 21 — Mestre Léo Bonfim)",
            "url": "https://sasp.com.br/resenha-no-quartinho-ep-21-mestre-leo-bonfim-morro-da-casa-verde/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Entrevista Mestre Léo Bonfim — Resenha no Quartinho)",
            "url": "https://www.youtube.com/watch?v=sLhbeglAMxA"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Morro da Casa Verde 2027 — Largada/Pista e Breques)",
            "url": "https://www.youtube.com/watch?v=cz9C6X8zdWU"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "À frente do carro de som pelo terceiro ano consecutivo no Morro, o experiente intérprete Wantuir Oliveira destacou o trabalho técnico de pontos de respiração nas frases coladas do samba e a sintonia fina de tom e andamento com Mestre Léo Bonfim para preservar a pulsação alegre mesmo em ritmo cadenciado. No minidesfile na Fábrica do Samba, a comunidade abraçou os pontos cantados de Seu Zé com vigor e afinação.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Wantuir detalha técnica de respiração e entrosamento com a bateria)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-mira-desfile-potente-com-samba-de-forte-identidade-cultural/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Morro da Casa Verde 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=PJbkPPlMgIY"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Largada e Pista — Bateria e Canto)",
            "url": "https://www.youtube.com/watch?v=cz9C6X8zdWU"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Com orçamento de 4 a 5 vezes superior ao do Acesso 2, o carnavalesco Ulisses Bara promoveu um salto plástico nos protótipos revelados na Fábrica de Cultura da Vila Nova Cachoeirinha. A concepção prevê uma virada cromática e matérica ao longo do desfile: começa com tons mais frios e textura seca/rústica (caatinga nordestina) e explode em cores vibrantes e brilho — com forte uso de espuma, acetato e emprego inédito de EVA no último setor — ao chegar ao Sudeste. Entre os destaques apontados pelo artista estão a Ala das Baianas, a Ala de Passistas e a Ala 7 (Farmacopeia), adornada com raízes e folhagens sobre os ombros.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ulisses Bara detalha paleta cromática, materiais e alas favoritas)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-apresenta-fantasias-para-exaltar-o-catimbo-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Morro da Casa Verde revela fantasias para o Carnaval 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/morro-da-casa-verde-revela-fantasias-para-o-carnaval-2027/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal João Lucas e Juliana Souza mantém rigorosamente os movimentos obrigatórios do regulamento acrescentando um 'tempero' coreográfico próprio inspirado no universo do Catimbó, beneficiando-se da força narrativa e cadenciada do samba encomendado para potencializar a apresentação do pavilhão.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (João Lucas e Juliana Souza comentam a proposta para 2027)",
            "url": "https://carnavalesco.com.br/morro-da-casa-verde-mira-desfile-potente-com-samba-de-forte-identidade-cultural/"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Morro da Casa Verde 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=PJbkPPlMgIY"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Carllos Alves, a comissão de frente levou ao minidesfile na Fábrica do Samba uma amostra cênica de forte carga mística e ritualística, abrindo os caminhos da encantaria do Catimbó e da Jurema Sagrada.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Morro da Casa Verde 2027 — Comissão de Frente)",
            "url": "https://www.youtube.com/watch?v=oGWTE6Ezh_s"
          },
          {
            "tipo": "youtube",
            "nome": "Site Apoteose (Morro da Casa Verde 2027 — Minidesfile 4K)",
            "url": "https://www.youtube.com/watch?v=PJbkPPlMgIY"
          }
        ]
      }
    }
  },
  {
    "slug": "nene-de-vila-matilde",
    "nome": "Nenê de Vila Matilde",
    "sigla": "NVM",
    "grupo": "acesso2",
    "cores": [
      "#2563eb",
      "#f8fafc"
    ],
    "carnavalesco": "Chico Ângelo",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 6,
    "enredo": "Mulheres de Palmares: A Liberdade tem Rosto de Mulher",
    "explicacaoEnredo": "Exalta as guerreiras e lideranças femininas do Quilombo dos Palmares como Dandara e Aqualtune.",
    "sinopseOficial": {
      "divulgada": true,
      "fonteNome": "SRzd (Sinopse Oficial 2027 — PDF)",
      "url": "https://srzd.com/blog/carnaval/sao-paulo/nene-de-vila-matilde-leia-sinopse-enredo-carnaval-2027/",
      "topicos": [
        "Ato I — Acotirene: ancestralidade africana, saberes tradicionais e a mulher como guardiã da memória ('aprendiz de Griô') na formação de Palmares.",
        "Ato II — Aqualtune: linhagem de liderança, organização política, proteção e afeto coletivo que estruturou o quilombo.",
        "Ato III — Dandara: a guerreira, estrategista e símbolo de combate e defesa intransigente da liberdade.",
        "Ato IV — As Herdeiras de Palmares: conexão do matriarcado quilombola às mulheres negras contemporâneas que constroem o Brasil, coroado no último carro alegórico."
      ]
    },
    "resumoIA": "Tradição e comunidade forte no Acesso II. Ensaio técnico já na abertura da temporada (19/12).",
    "ligaUrl": "https://ligasp.com.br/nene-de-vila-matilde-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=uN5Q_0V53Bo",
    "instagram": "https://www.instagram.com/nenedevilamatildeoficial",
    "ficha": {
      "carnavalesco": "Chico Ângelo",
      "mestreBateria": "Matheus Machado",
      "interprete": "Rene Sobral",
      "rainhaBateria": "Gabriela Ribeiro",
      "casal": "Patrick Vicente e Thayla Trentin",
      "comissaoFrente": "Jonathan Paulino"
    },
    "wiki": "Nen%C3%AA_de_Vila_Matilde",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Tonn Queiroz, Renato Machado, Fabiano Sorriso e Santaninha",
        "interprete": "Rene Sobral",
        "letra": "A eternizar a face oculta da história\nAo declarar pertencimento e memória\nDesde a infância, o destino\nDeu tom feminino à negra missão\nUma aprendiz de griô\nSemeou o amor e a libertação\nOutra guerreira encarnou\nDeu seu nome e cuidou, fiel combatente\n\nKalunga é força pra quem sonhar\nMatamba é vento de paz na guerra\nE Dandalunda banha a fé que não se apaga\nPalmares... vive na mulher que não se cala!\n\nInspiração ao lutar\nPela justiça do olhar\nGinga pro seu camará, mata por dia um leão\nTens a arma contra a repressão\nFaz... herança viva pulsar\nE o seu legado ocupar\nLugares que conquistou\n\nNegra-flor...\nO meu respeito é gigante\nMas não seria o bastante...\nPra exaltar seu valor\nEm forma de canto e samba no pé\nA liberdade tem cor... tem rosto de mulher!\n\nLá vem a Nenê... pra te emocionar!\nÉ preta na cor, mulher quilombola, deixa ela sambar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/nene-de-vila-matilde-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/nene-de-vila-matilde/samba-enredo-2027-mulheres-de-palmares-a-liberdade-tem-rosto-de-mulher/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=uN5Q_0V53Bo"
          }
        ],
        "fontesTexto": "Obra da parceria enxuta e histórica da escola (Tonn Queiroz, Renato Machado, Fabiano Sorriso e Santaninha — que chegou ao seu 12º samba na Águia), construída dentro da linha melódica identitária da Nenê. Na análise do Sambarío (Patrick Anderson, nota 9,8), o samba é considerado funcional para sustentar o canto da comunidade, mas com melodia algo reta e previsível diante da grandeza do tema; o salto qualitativo aparece na segunda parte ('O meu respeito é gigante, mas não seria o bastante... Pra exaltar seu valor'), com variação melódica mais rica, e sobretudo na interpretação belíssima de Rene Sobral, que eleva a gravação. No ensaio técnico no Anhembi (19/12/2026, único treino técnico da escola no Acesso 2), o Carnavalesco apontou justamente o rendimento do samba-enredo na voz de Renê Sobral com a Bateria de Bambas como o grande destaque da passagem.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/rendimento-do-samba-enredo-e-destaque-no-ensaio-tecnico-da-nene-de-vila-matilde/"
          },
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista com os compositores campeões)",
            "url": "https://carnavalesco.com.br/preta-na-cor-nene-de-vila-matilde-escolhe-samba-para-exaltar-as-mulheres-de-palmares/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=uN5Q_0V53Bo"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado pelo estreante Chico Ângelo com pesquisa auxiliada pela professora Adriana Vasconcellos, o enredo foge da representação vitimizada de 'mulheres acorrentadas' para exaltar o protagonismo, a inteligência, o matriarcado e a liderança feminina no Quilombo dos Palmares. Mesmo diante do contingente mais enxuto do Acesso 2, Chico estruturou a narrativa em quatro setores/atos — Acotirene, Aqualtune, Dandara e Herdeiras de Palmares — com carga emocional elevada ('um grito de liberdade preso na garganta') e o último carro dedicado a homenagear mulheres pretas que construíram o país em diferentes áreas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Explanação do Enredo por Chico Ângelo)",
            "url": "https://carnavalesco.com.br/em-busca-da-retomada-nene-de-vila-matilde-apresenta-enredo-afro-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Sinopse Oficial 2027)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/nene-de-vila-matilde-leia-sinopse-enredo-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Protótipos e 4 Setores de Chico Ângelo)",
            "url": "https://carnavalesco.com.br/nene-revela-fantasias-e-promete-impacto-visual-no-desfile-de-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Estrutura em 4 Atos / Setores (Chico Ângelo)",
            "itens": [
              "Setor 1 — Acotirene: ancestralidade, espiritualidade e a aprendiz de Griô na fundação dos saberes palmarinos.",
              "Setor 2 — Aqualtune: organização comunitária, estratégia, proteção e matriarcado negro.",
              "Setor 3 — Dandara: resistência armada, coragem e recusa a qualquer pacto de submissão.",
              "Setor 4 — Herdeiras de Palmares: diálogo contemporâneo com mulheres negras da cultura, política e carnaval (homenagens no carro final)."
            ]
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "A escola apresentou os protótipos das fantasias em setembro de 2026 com a proposta de entregar impacto visual e acabamento de 'nível de Grupo Especial', segundo o presidente Rinaldo Mantega, mesmo operando com o orçamento mais restrito do Acesso 2. Chico Ângelo destacou que teve liberdade criativa total para aliar requinte, beleza e leitura clara dos quatro setores (Acotirene, Aqualtune, Dandara e Herdeiras de Palmares) em um desfile com surpresas plásticas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Lançamento dos protótipos e entrevista Chico Ângelo)",
            "url": "https://carnavalesco.com.br/nene-revela-fantasias-e-promete-impacto-visual-no-desfile-de-2027/"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "A chegada do experiente intérprete Rene Sobral trouxe peso vocal e identificação imediata com a comunidade da Vila Matilde, que já apresentou o samba ao vivo na Festa de Lançamento / Minidesfile na Fábrica do Samba (06/12). O refrão de meio ('Kalunga / Matamba / Dandalunda') e o refrão final ('É preta na cor, mulher quilombola, deixa ela sambar!') são as principais âncoras de explosão do canto coletivo, analisados nos balanços de minidesfiles da SASP e do Carnavalesco.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Rene Sobral sobre canto e comunidade)",
            "url": "https://carnavalesco.com.br/rene-sobral-celebra-chegada-a-nene-de-vila-matilde-e-destaca-responsabilidade-de-assumir-o-microfone-da-escola/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=uvI9odypdJU"
          },
          {
            "tipo": "youtube",
            "nome": "Versus Carnaval (Minidesfile Completo 2027)",
            "url": "https://www.youtube.com/watch?v=IcjNgh2Q0Ws"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob comando de Jonathan Paulino, a comissão de frente levou uma prévia coreográfica ao Minidesfile de lançamento na Fábrica do Samba, introduzindo a força ancestral e guerreira das mulheres de Palmares na abertura do cortejo da Águia.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=W_Km2JKZ9yY"
          },
          {
            "tipo": "youtube",
            "nome": "Carnavalesco (Debate sobre os Minidesfiles de SP 2027)",
            "url": "https://www.youtube.com/watch?v=ha9n3VwIkO8"
          }
        ]
      }
    }
  },
  {
    "slug": "unidos-do-peruche",
    "nome": "Unidos do Peruche",
    "sigla": "PER",
    "grupo": "acesso2",
    "cores": [
      "#16a34a",
      "#facc15"
    ],
    "carnavalesco": "Mauro Pegoraro (Xuxa)",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 3,
    "enredo": "Filhos de Mãe Preta",
    "reeditado": true,
    "explicacaoEnredo": "Reedição do histórico enredo de 1988 celebrando a maternidade negra e a ancestralidade.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Reedição de samba clássico tende a empolgar na pista. Ensaio técnico em 19/12.",
    "ligaUrl": "https://ligasp.com.br/unidos-do-peruche-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=awPGCCTxWwc",
    "instagram": "https://www.instagram.com/peruche_1956",
    "ficha": {
      "carnavalesco": "Mauro Pegoraro (Xuxa)",
      "mestreBateria": "Bruno Henrique Caetano (Mestre Azeitona)",
      "interprete": "Bico Doce",
      "rainhaBateria": "Tatá Soares",
      "casal": "Rud Gonçalves e Sandy Barboza",
      "comissaoFrente": "Fernando Ventturini"
    },
    "wiki": "Unidos_do_Peruche",
    "ordemDestaque": [
      "samba-enredo",
      "harmonia",
      "bateria",
      "enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Benê e Joaquinzinho",
        "interprete": "Bico Doce",
        "reeditadoNota": "Reedição de 1988",
        "letra": "Atôtô Obaluaiê (bis)\nVem, oh claridade\nA Peruche canta a liberdade\n\nÊh, Mãe África\nEspalhando seus filhos no mundo\nEsse banzo tão profundo\nQue desperta num segundo\nQuando alegre a caminhar\nTantas estrelas a brilhar ao léu\nNão é brinquedo de Isabel\nPixinguinha e Clementina\nUma força que domina\nUma luz que vem do céu\n\nOiá, ieo\nDa raiz a flor mais bela\nOiá, ieo\nÉ Zumbi, é Luther King e Mandela\n\nNegras pedras preciosas\nLevam o barco a remar\nEssa gente tão formosa\nIlumina meu cantar\nQuilombo, um canto livre ecoou\nMalê Jeje, filho de Zambi\nAnuanas que vem de nagô\n\nFilhos de mãe preta\nNetos de Iorùbá\nContagiando o mundo\nExaltando os orixás",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/unidos-do-peruche-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/escola-de-samba-unidos-do-peruche/samba-enredo-2027-filhos-da-mae-preta-reedicao-1988/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=awPGCCTxWwc"
          }
        ],
        "fontesTexto": "Considerado uma das maiores obras da história do Carnaval de São Paulo (assinado por Benê e Joaquinzinho em 1988), o hino recebeu nota máxima (10) na análise do Sambarío (Patrick Anderson), que classificou a gravação de Bico Doce como 'simplesmente a melhor atuação de um intérprete em toda a safra de São Paulo'. A crítica ressalta a carga de ancestralidade e emoção da melodia e da letra — com destaque para os versos 'Esse banzo tão profundo que desperta num segundo quando alegre a caminhar' — colocando a obra como trunfo absoluto da escola na pista.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 10)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027 — Bico Doce)",
            "url": "https://www.youtube.com/watch?v=awPGCCTxWwc"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "No retorno do carnavalesco Mauro Xuxa à Filial do Samba, a Unidos do Peruche reedita o histórico enredo de 1988 ('Filhos de Mãe Preta') com nova leitura adaptada ao regulamento de dois setores do Grupo de Acesso 2. Segundo Mauro Xuxa em entrevista ao Carnavalesco, enquanto em 1988 o foco respondia ao centenário da Abolição, em 2027 o desfile desloca o eixo para o clamor contemporâneo por ancestralidade e igualdade: parte da 'Mãe África' como Mãe Preta maior, atravessa o banzo, critica a visão romântica da Lei Áurea ('Não é brinquedo de Isabel'), celebra pilares culturais (Pixinguinha e Clementina de Jesus), ícones da luta negra global (Zumbi, Martin Luther King e Nelson Mandela) e as matrizes Malê, Jeje e Nagô.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Mauro Xuxa sobre a releitura 2027)",
            "url": "https://carnavalesco.com.br/mauro-xuxa-retorna-ao-peruche-com-reedicao-de-samba-historico-e-promessa-de-desfile-emocionante/"
          },
          {
            "tipo": "analise",
            "nome": "Roteiros Cariocas (Análise da aposta na reedição de 1988)",
            "url": "https://roteiroscariocas.com.br/index.php/2026/07/13/peruche-ressuscita-classico-de-1988-para-virar-o-jogo-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Reedição de 1988 para o Carnaval 2027)",
            "url": "https://sasp.com.br/peruche-reeditara-enredo-de-1988-no-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos da Releitura 2027 (Mauro Xuxa — 2 Setores)",
            "itens": [
              "Adaptação do clássico de 1988 ao formato compacto de 2 setores do Acesso 2, atualizando o discurso da abolição para igualdade e ancestralidade.",
              "Mãe África, diáspora e o banzo transformado em força cultural (Pixinguinha e Clementina de Jesus).",
              "Resistência negra global (Zumbi, Luther King e Mandela) e louvação às raízes Malê, Jeje, Nagô e aos Orixás."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Na avaliação do Minidesfile pelo portal Carnavalesco (05/12), a Unidos do Peruche apresentou uma grande quantidade de componentes para o padrão do Acesso 2 e exibiu força consistente de canto da comunidade, com destaque especial para a penúltima ala, que desfilou com adereços e alto volume vocal. No ensaio técnico no Anhembi (19/12/2026), a escola confirmou a boa impressão com uma passagem organizada, forte identidade visual nas alas e comissão de frente marcada por elementos teatrais e simbólicos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/peruche-entrega-ensaio-tecnico-organizado-e-de-forte-identidade-visual/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Arquibancada SP (Samba ao vivo no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=0QxGdE8YPr4"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=YtijnwwrkYs"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob comando de Mestre Azeitona (Bruno Henrique Caetano), a bateria 'Rolo Compressor' aposta na cadência tradicional e nos breques desenhados sobre a melodia clássica de 'Filhos de Mãe Preta' para empurrar o chão perucheano, conforme registrado em detalhes no minidesfile na Fábrica do Samba.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Bateria e Breques no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=YEapoZvlZJ0"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Apontada pela análise do Carnavalesco como o grande destaque do Peruche no Minidesfile na Fábrica do Samba: a comissão de frente (dirigida por Fernando Ventturini) entregou movimentos sincronizados e coreografia vibrante que levantou o público presente.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Na avaliação do Minidesfile pelo Carnavalesco, o primeiro casal (Rud Gonçalves e Sandy Barboza) exibiu bom sincronismo e bailado seguro na defesa do pavilhão, reforçando a consistência técnica do conjunto perucheano.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Diferente de coirmãs que aceleraram o passo no primeiro dia de minidesfiles, a Unidos do Peruche passou com passistas, baianas e contingente expressivo sem apresentar problemas de evolução, recebendo avaliação positiva de consistência na pista da Fábrica do Samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      }
    }
  },
  {
    "slug": "camisa-12",
    "nome": "Camisa 12",
    "sigla": "C12",
    "grupo": "acesso2",
    "cores": [
      "#111827",
      "#f8fafc"
    ],
    "carnavalesco": "Delmo de Moraes, Fernando Dias e Lenon Vidal",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 10,
    "enredo": "Meu Terreiro é Protegido: Ogunhê, a Força que Atravessa o Tempo",
    "explicacaoEnredo": "Saudação a Ogum e aos terreiros de fé, destacando proteção, coragem e tradições afro-brasileiras.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Fecha o desfile do Acesso II (30/01). Ensaio técnico em 10/01.",
    "ligaUrl": "https://ligasp.com.br/camisa-12-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=mNEz1ji30kk",
    "instagram": "https://www.instagram.com/camisa12.escoladesamba",
    "ficha": {
      "mestreBateria": "Luís Felipe Moreira (Lipe)",
      "rainhaBateria": "Lúcia Helena Pereira Mendonça",
      "casal": "Thainã Luã dos Santos Camargo (Luã) e Estefany Olukomim Righetti Nazario de Freitas",
      "comissaoFrente": "Walmir Rogério da Silva"
    },
    "wiki": "Camisa_12",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Turko, Rafa do Cavaco, Cláudio Russo, Augusto e Imperial",
        "interprete": "",
        "letra": "Onirê! Abre os caminhos\nPra que eu possa reverter\nE superar qualquer demanda que virá\nA injustiça não derruba o seu ilê\nOgum... A ferramenta nasce da sabedoria\nA evolução essencial no dia a dia\nCom tecnologias ancestrais\nOgum... É chama que forja o aço\nMetalurgia que abre o espaço\nPra reluzir o panteão dos Orixás\n\nNo peito a coragem e proteção\nEm meu terreiro, ô guerreiro guardião\nNa sua lança, confiança que não falha\nEnfrentar o dia a dia pra vencer toda batalha\n\nÔôô! Sua luta, meu destino\nConfiar no paladino do poder que move o mundo\nEm você tenho a força coletiva\nO suor que banha a vida é o desejo mais profundo\nRenasce a cada amanhecer, caminhos que vou desfilar\nAs armas me fazem vencer, Senhor, eu não posso parar\nEntrego a ti meu Ori, é tempo de transformação\nPatakori! Traz a vitória pro meu pavilhão\n\nAkorô ê Mariwô! Akorô Babá (bis)\nCamisa 12, filho teu não cai\nMeu santo é protetor, Ogunhê, meu Pai",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/camisa-12-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grces-camisa-12/samba-enredo-2027-meu-terreiro-e-protegido-ogunhe-a-forca-que-atravessa-o-tempo/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=mNEz1ji30kk"
          }
        ],
        "fontesTexto": "Encomendado à parceria de Turko, Rafa do Cavaco, Cláudio Russo, Augusto e Imperial, o samba mantém a assinatura musical que rendeu à Camisa 12 o prêmio Estrela do Carnaval de Melhor Samba no Acesso 1 em 2026: valente, guerreiro e dançante, com crescimento melódico até explodir no refrão ('Akorô ê Mariwô! Akorô Babá / Camisa 12, filho teu não cai'). Na avaliação do Sambarío (Patrick Anderson, nota 9,8), a obra confirma a identidade afro cadenciada da escola, com dois refrões eficientes, boas soluções poéticas sobre a metalurgia de Ogum e ótimo entrosamento dos intérpretes Clóvis Pê e Tim Cardoso; a única ressalva é a letra extensa, que pode exigir atenção na memorização.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Arranjador Neuber André detalha identidade musical no estúdio)",
            "url": "https://carnavalesco.com.br/camisa-12-leva-a-forca-de-ogum-para-o-estudio-e-reforca-identidade-musical/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=mNEz1ji30kk"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Concebido pelo trio de carnavalescos Delmo Moraes, Leno Vidal e Fernando Dias (com direção de Demis Roberto), o enredo propõe uma leitura rigorosa e inovadora de Ogum, orixá protetor da escola: recusa explicitamente o sincretismo com São Jorge (tanto por fidelidade à matriz africana quanto para se diferenciar da coirmã Gaviões da Fiel) e adota uma estética afrofuturista. Na avenida, Ogum surge como senhor do ferro, da metalurgia, das ferramentas, das profissões e das 'tecnologias ancestrais' — colocando a África como centralidade que conecta passado, presente e futuro e transformando o desfile em manifesto de retomada ('Camisa 12, filho teu não cai').",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Trio de carnavalescos detalha Ogum e afrofuturismo)",
            "url": "https://carnavalesco.com.br/camisa-12-aposta-na-forca-de-ogum-e-projeta-desfile-marcante-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Projeto visual, protótipos e retorno ao Acesso 1)",
            "url": "https://carnavalesco.com.br/com-ogum-como-escudo-camisa-12-prepara-desfile-para-voltar-ao-grupo-de-acesso-1-em-sp/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Proposta de Ogum para o Carnaval 2027)",
            "url": "https://sasp.com.br/camisa-12-aposta-na-forca-de-ogum-em-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Conceitos Centrais do Desfile (Delmo, Leno e Fernando)",
            "itens": [
              "Sem sincretismo: Ogum celebrado estritamente dentro da matriz africana e da liturgia de terreiro, sem São Jorge.",
              "Metalurgia e tecnologias ancestrais: o domínio do ferro, das ferramentas e das profissões que movem a humanidade.",
              "Estética afrofuturista: a África ancestral projetada como eixo do presente e do futuro.",
              "Pertencimento e retomada: o terreiro da Pantera protegido por seu guardião na busca pelo retorno ao Acesso 1."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "A bateria 'Ritmo 12', comandada por Mestre Lipe, amplia em 2027 a presença de tambores e atabaques para dar pulso de terreiro ('para o santo baixar e o povo dançar e rodopiar'), conforme explicaram o próprio mestre e o diretor musical Neuber André ao Carnavalesco. A estratégia rítmica prioriza segurança técnica ('o arroz com feijão bem feito diante de jurados rigorosos') aliada à cadência afro-dançante que virou marca da escola.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Lipe e Neuber André detalham arranjo e tambores)",
            "url": "https://carnavalesco.com.br/camisa-12-leva-a-forca-de-ogum-para-o-estudio-e-reforca-identidade-musical/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bateria Ritmo 12 na preparação para 2027)",
            "url": "https://carnavalesco.com.br/com-ogum-como-escudo-camisa-12-prepara-desfile-para-voltar-ao-grupo-de-acesso-1-em-sp/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=Q1jZ8ybl5oM"
          }
        ]
      },
      "fantasia": {
        "status": "analise",
        "fontesTexto": "Os pilotos de fantasias foram apresentados à comunidade em setembro de 2026 com a diretriz traçada pelo diretor de carnaval Demis Roberto: adaptar o projeto ao porte mais enxuto do Grupo de Acesso 2 sem abrir mão da grandiosidade visual de fantasias e alegorias consolidada pela escola no Acesso 1, traduzindo o afrofuturismo e a metalurgia de Ogum em figurinos de impacto.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Apresentação dos protótipos de fantasias 2027)",
            "url": "https://carnavalesco.com.br/com-ogum-como-escudo-camisa-12-prepara-desfile-para-voltar-ao-grupo-de-acesso-1-em-sp/"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal Luã Camargo e Estefany Olukomim iniciou a concepção da dança assim que o enredo foi revelado. Em entrevista ao Carnavalesco, Luã destacou que a coreografia para o Anhembi equilibra a energia guerreira de Ogum com a leitura técnica das cabines de jurados, evitando excessos literais que possam comprometer a clareza do bailado tradicional.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista Luã Camargo e Estefany Olukomim)",
            "url": "https://carnavalesco.com.br/com-ogum-como-escudo-camisa-12-prepara-desfile-para-voltar-ao-grupo-de-acesso-1-em-sp/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Dirigida por Walmir Rogério da Silva, a comissão de frente apresentou sua prévia cênica no Minidesfile na Fábrica do Samba (06/12), abrindo o cortejo da Pantera com a estética de proteção e força guerreira do terreiro de Ogum.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=bmzXNfZVBmA"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Com a dupla Clóvis Pê e Tim Cardoso à frente do carro de som — trabalhando cacos, contracantos e vocalizes para potencializar o refrão de fechamento —, a escola aposta na adesão da comunidade demonstrada no Encontro de Ogum, na gravação do estúdio e no Minidesfile da Fábrica do Samba para fechar a noite do Acesso 2 com canto alto.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Clóvis Pê e Tim Cardoso sobre condução do samba)",
            "url": "https://carnavalesco.com.br/com-ogum-como-escudo-camisa-12-prepara-desfile-para-voltar-ao-grupo-de-acesso-1-em-sp/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=Q1jZ8ybl5oM"
          }
        ]
      }
    }
  },
  {
    "slug": "unidos-de-sao-lucas",
    "nome": "Unidos de São Lucas",
    "sigla": "USL",
    "grupo": "acesso2",
    "cores": [
      "#dc2626",
      "#facc15"
    ],
    "carnavalesco": "Danilo Dantas",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 7,
    "enredo": "N'Kodya: O Poder Supremo Africano",
    "explicacaoEnredo": "Celebra a sabedoria, realeza e poder espiritual das tradições africanas ancestrais.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Projeto conduzido por Danilo Dantas. Ensaio técnico em 19/12.",
    "ligaUrl": "https://ligasp.com.br/unidos-de-sao-lucas-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=FiIviv1fyrA",
    "instagram": "https://www.instagram.com/unidos.desaolucas",
    "ficha": {
      "carnavalesco": "Danilo Dantas",
      "mestreBateria": "Andrew Vinicius (Nenequino)",
      "interprete": "Tuca Maia",
      "rainhaBateria": "Pepita",
      "casal": "Erick Sorriso e Victória Devonne",
      "comissaoFrente": "Roney Oliveira"
    },
    "wiki": "Unidos_de_S%C3%A3o_Lucas",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Bruno Leite e Ricardinho Olaria",
        "interprete": "Tuca Maia",
        "letra": "Coroa de preto, poder encantado\nMeu amuleto sagrado\nVou te levar na palma da mão\nAbrindo os caminhos pra ser campeão\n\nSob as bênçãos da Mãe África\nVai São Lucas pelo tempo viajar\nPra história reviver\nNo reino do Kongo emana a voz do saber\nÉ tão divina sua criação\nHerança viva dos meus ancestrais\nCoroando a realeza\nSe fez um império de glória\nQue o povo Bakongo criou\nEm solo africano eternizou\n\nNem ganância nem cobiça\nSuplantaram seu valor\nNa batalha por justiça\nResistiu à ambição do invasor\n\nQuem renega N'Kodya não consegue superar\nLançados ao mar de tristeza transformam o seu caminhar\nSerá que o guardião levou embora?\nSerá que está no céu de Angola a brilhar?\nNo meu Opon Ifá eu vi e no meu coração senti\nUm novo amanhã há de chegar",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/unidos-de-sao-lucas-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/unidos-de-sao-lucas/samba-enredo-2027-nkodya-o-poder-supremo-africano/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=FiIviv1fyrA"
          }
        ],
        "fontesTexto": "Assinado pela dupla tricampeã na escola Bruno Leite e Ricardinho Olaria, o samba conquistou nota 9,9 no Sambarío (Patrick Anderson — quarta melhor nota do grupo). A análise destaca os dois refrões fortes, as variações melódicas agradáveis, o arranjo primoroso do time de cordas (Regis 7 Cordas) e a atuação 'que beira o impecável' do intérprete Tuca Maia, apontando como clímax o trecho 'Será que o guardião levou embora? Será que está no céu de Angola a brilhar?'. Os autores ressaltaram ao Carnavalesco a saída original pedindo licença à Mãe África e a leveza melódica no refrão do meio para suavizar a dor histórica; como único ponto de atenção, o Sambarío observa a extensão longa da letra para manter o fôlego na madrugada.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,9)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Entrevista com Bruno Leite e Ricardinho Olaria)",
            "url": "https://carnavalesco.com.br/tricampeoes-bruno-leite-e-ricardinho-olaria-vencem-samba-da-unidos-de-sao-lucas-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SambaNews #67 (Análise musical com Tuca Maia e Regis 7 Cordas)",
            "url": "https://www.youtube.com/watch?v=l9S49V1w4xQ"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Estreando na Unidos de São Lucas, o carnavalesco Danilo Dantas aposta em um recorte histórico e mítico pouco explorado no Carnaval: a N'Kodya, concha sagrada do antigo Reino do Kongo (povo Bakongo) entregue pelos sacerdotes aos reis Manikongo na entronização como símbolo de legitimidade política e elo espiritual entre vivos e ancestrais. O roteiro percorre o esplendor do império centro-africano, as disputas de poder, o colonialismo, o misterioso desaparecimento e redescoberta da relíquia na Europa, culminando no renascimento dessa força espiritual na diáspora, nos tambores e terreiros afro-brasileiros.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Apresentação da N'Kodya e concepção do enredo)",
            "url": "https://carnavalesco.com.br/unidos-de-sao-lucas-apresenta-nkodya-concha-sagrada-do-kongo-como-enredo-para-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Reino do Kongo, Manicongos e mistério da concha)",
            "url": "https://sasp.com.br/sao-lucas-apresenta-enredo-que-desfilara-no-acesso-2-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Canal do Carnaval (Análise temática da N'Kodya 2027)",
            "url": "https://canaldocarnaval.com.br/sao-lucas-lanca-o-enredo-nkodya-o-poder-supremo-africano-para-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SambaNews #67 (Entrevista Danilo Dantas, Tuca Maia e Regis 7 Cordas)",
            "url": "https://www.youtube.com/watch?v=l9S49V1w4xQ"
          }
        ],
        "blocos": [
          {
            "titulo": "Eixos Narrativos do Enredo (Danilo Dantas)",
            "itens": [
              "O Reino do Kongo e o povo Bakongo: a concha sagrada N'Kodya como coroa espiritual e política dos Manikongos.",
              "Conflitos, invasões e mistério: disputas pelo trono, resistência à cobiça colonial, sumiço e descoberta na Europa.",
              "Renascimento na diáspora: o poder da N'Kodya reencontrado no Opon Ifá, nos terreiros, tambores e na identidade negra brasileira."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Amparada pela regularidade vocal de Tuca Maia e pelo entrosamento do carro de som e time de cordas, a comunidade do Parque São Lucas apresentou o samba ao vivo na Festa de Lançamento / Minidesfile (06/12). O desafio técnico apontado pela crítica para a pista do Anhembi será dosar o fôlego das alas para sustentar a extensão da obra com volume uniforme até o fim dos 530 metros.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Canal do Carnaval (Minidesfile no Lançamento dos Sambas 2027)",
            "url": "https://www.youtube.com/watch?v=AN-F1UPt-94"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Festa de Lançamento — Domingo 06/12)",
            "url": "https://www.youtube.com/watch?v=BJu2Ya6qjEo"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob regência de Mestre Nenequino (Andrew Vinicius), a bateria trabalha em sintonia estreita com o arranjo elogiado das cordas (Regis 7 Cordas) e a cadência afro exigida pela narrativa do Reino do Kongo, já testada em pista no Minidesfile da Fábrica do Samba. No 1º ensaio técnico no Anhembi (19/12/2026), o Carnavalesco destacou a segurança da bateria com boas bossas ditando ritmo consistente, além da alta sincronia do 1º casal de mestre-sala e porta-bandeira e da comissão de frente de Roney Oliveira (formada por bailarinos homens com forte leitura espacial).",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (1º Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/bateria-e-primeiro-casal-sao-destaque-do-primeiro-ensaio-tecnico-da-unidos-de-sao-de-lucas/"
          },
          {
            "tipo": "youtube",
            "nome": "Canal do Carnaval (Minidesfile no Lançamento dos Sambas 2027)",
            "url": "https://www.youtube.com/watch?v=AN-F1UPt-94"
          },
          {
            "tipo": "youtube",
            "nome": "SambaNews #67 (Conversa musical com a equipe da São Lucas)",
            "url": "https://www.youtube.com/watch?v=l9S49V1w4xQ"
          }
        ]
      }
    }
  },
  {
    "slug": "imperador-do-ipiranga",
    "nome": "Imperador do Ipiranga",
    "sigla": "IMP",
    "grupo": "acesso2",
    "cores": [
      "#16a34a",
      "#facc15"
    ],
    "carnavalesco": "Romulo Souza",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 5,
    "enredo": "Xetruá, Boiadeiro! A Saga de Fé e Luz no Cruzeiro de Bom Jesus da Lapa",
    "explicacaoEnredo": "Homenagem à entidade Boiadeiro e às romarias de fé em Bom Jesus da Lapa.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Enredo popular e devocional. Ensaio técnico marcado para 15/01.",
    "ligaUrl": "https://ligasp.com.br/imperador-do-ipiranga-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=qvCAdgGTyJM",
    "instagram": "https://www.instagram.com/imperadordoipirangaoficial",
    "ficha": {
      "carnavalesco": "Romulo Souza",
      "mestreBateria": "Wasni Oliveira (Mestre Pelé)",
      "interprete": "Helber Medeiros",
      "rainhaBateria": "Jéssica Bueno",
      "casal": "Matheus Custódio e Dani Motta",
      "comissaoFrente": "Diego Costa"
    },
    "wiki": "Imperador_do_Ipiranga",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Xandinho Nocera, Nando do Cavaco, André Filosofia, Daniel Covo, Vinicius Nobre, Alcides Jr",
        "interprete": "Helber Medeiros",
        "letra": "Xetrô marrumbá, xetrô, xetruá\nSalve o boiadeiro, saravá\nXetrô marrumbá, xetrô (bate o tambor)\nSou Ipiranga, sou Imperador\n\nNo chão rachado, castigado no sertão\nMeu povo pede clemência\nMandacaru é alento, proteção\nFloresce a resistência\nVaqueiro ê! Vaqueiro ah! Sopra o berrante ao me anunciar\nVaqueiro ê! Vaqueiro ah! Solta, segura, deixa cavalgar\nSou mais um filho sertanejo\nCom coragem e fé sigo o cortejo\nNa romaria, peguei a estrada\nFiz meu altar em Bom Jesus da Lapa\n\nLinda morena, sou boiadeiro \"sô\"\nEncontrei nessa porteira, meu amor maior\nMorena linda, tenha dó\nNão abandone esse cabra, você é o meu xodó\n\nDessa toada, nunca mais eu vou voltar\nFiz a passagem, Laroyê Exu, Mojubá!\nEternizado, vi minha alma renascer\nUm cavaleiro de Ogum! Ogunhê\nEnsinamentos de Odé! Ervas Ewê!\nKabecilê! Kaô! Meu pai Xangô, nos ventos de Oyá!\nEm Aruanda fui morar, sou \"pedrinha miudinha\"\nFirmo ponto no Congá, jogo o laço no terreiro!\nBate palma macumbeiro, a gira vai começar!",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/imperador-do-ipiranga-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/ses-imperador-do-ipiranga/samba-enredo-2027-xetrua-boiadeiro-a-saga-de-fe-e-luz-no-cruzeiro-de-bom-jesus-da-lapa/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=qvCAdgGTyJM"
          }
        ],
        "fontesTexto": "Assinado por Xandinho Nocera, Nando do Cavaco, André Filosofia, Daniel Covo e parceiros, o samba recebeu nota máxima (10) no Sambarío (Patrick Anderson), que o apontou como um dos melhores sambas inéditos do Acesso 2. A construção musical combina o DNA tradicional da Imperador — tom menor, valente, 'para cantar de braços abertos e olhos fechados' — com variações estilísticas intencionais detalhadas por Xandinho ao Carnavalesco: tom de lamento sertanejo na primeira parte, refrão do meio em balanço de xote/forró ('Linda morena, sou boiadeiro sô...') de enorme apelo popular, e segunda parte emotiva e afro-religiosa até a explosão no Congá, valorizada pela condução segura e expressiva de Helber Medeiros.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 10)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Xandinho Nocera e Daniel Covo explicam melodia e xote)",
            "url": "https://carnavalesco.com.br/parceria-de-xandinho-nocera-vence-disputa-de-samba-do-imperador-do-ipiranga-para-o-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SambaNews #71 (Samba-enredo da Imperador 2027)",
            "url": "https://www.youtube.com/watch?v=fpRKh6edQyw"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Em seu segundo ano consecutivo na Vila Carioca, o carnavalesco Romulo Souza desenvolve uma narrativa devocional que entrelaça a dureza do sertão nordestino, as romarias ao Santuário de Bom Jesus da Lapa (BA) e a teologia umbandista da linha dos Boiadeiros. O desfile acompanha o vaqueiro sertanejo que encontra no mandacaru e na fé a força de resistência, realiza sua peregrinação e, após a passagem espiritual, renasce como entidade de luz em Aruanda — obedecendo a uma ordem litúrgica rigorosa de saudações (Exu, Ogum, Oxóssi, Xangô e Iansã) até firmar ponto no Congá.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "SASP (Concepção do enredo de Romulo Souza)",
            "url": "https://sasp.com.br/imperador-do-ipiranga-define-enredo/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bastidores da sinopse e ordem teológica dos orixás)",
            "url": "https://carnavalesco.com.br/parceria-de-xandinho-nocera-vence-disputa-de-samba-do-imperador-do-ipiranga-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Lançamento de Xetruá, Boiadeiro!)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/xetrua-boiadeiro-imperador-do-ipiranga-lanca-enredo/"
          }
        ],
        "blocos": [
          {
            "titulo": "Jornada Narrativa do Desfile (Romulo Souza)",
            "itens": [
              "Sertão e resistência: o chão rachado, o mandacaru como alento e o cortejo dos vaqueiros sob o som do berrante.",
              "Romaria a Bom Jesus da Lapa: a estrada de fé, promessas e a devoção sertaneja no santuário baiano.",
              "Passagem e gira no Congá: ascensão espiritual do Boiadeiro em Aruanda com sequência litúrgica de Exu, Ogum, Oxóssi, Xangô e Iansã."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Foi apontada pelo portal Carnavalesco como o grande destaque absoluto da Imperador do Ipiranga no Minidesfile da Fábrica do Samba (05/12). Comandada por Mestre Pelé (Wasni Oliveira), sustentou o andamento com firmeza, cadência e bossas precisas que levantaram o público — tirando máximo proveito da virada rítmica do xote do refrão do meio e da pegada de terreiro da segunda parte.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles — Bateria destaque da noite)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Bateria e Breques no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=QrWgA77tyRU"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "No Minidesfile avaliado pelo Carnavalesco, a parte musical foi o grande motor da escola: a comunidade cantou com vigor e regularidade do início ao fim, respaldada pelo comando firme de Helber Medeiros e pelo entrosamento entre carro de som e bateria.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile completo com som de pista)",
            "url": "https://www.youtube.com/watch?v=QrWgA77tyRU"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal (Matheus Custódio e Dani Motta) foi eleito pelo Carnavalesco um dos pontos altos da exibição no Minidesfile, confirmando o bom momento da escola com sintonia, elegância e precisão nos movimentos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob direção de Diego Costa, a comissão de frente entregou trabalho adequado e bem resolvido no Minidesfile, cumprindo com correção o papel de introduzir a saga sertaneja e espiritual do Boiadeiro e conectar o público à abertura da escola.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=s6XNFezXXa4"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Foi o principal ponto de atenção apontado pelo Carnavalesco no Minidesfile: impulsionada pelo entusiasmo dos componentes, a escola acelerou demais o passo e correu bastante em determinados trechos da pista. Calibrar o andamento de desfile nos ensaios técnicos será decisivo para converter o forte impacto musical em nota máxima.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles — Alerta em Evolução)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      }
    }
  },
  {
    "slug": "torcida-jovem",
    "nome": "Torcida Jovem",
    "sigla": "TJ",
    "grupo": "acesso2",
    "cores": [
      "#111827",
      "#f8fafc"
    ],
    "carnavalesco": "Comissão de Carnaval",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 8,
    "enredo": "Porto de Santos: O Mundo se Encontra Aqui",
    "explicacaoEnredo": "A história, diversidade cultural e importância do maior porto da América Latina.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Tema de fácil leitura visual e conexão com a comunidade. Ensaio técnico em 15/01.",
    "ligaUrl": "https://ligasp.com.br/torcida-jovem-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=KsgLWUs9_rM",
    "instagram": "https://www.instagram.com/jovem_escoladesamba",
    "ficha": {
      "carnavalesco": "Comissão de Carnaval",
      "mestreBateria": "Marcelo Pereira Ramos (Caverna)",
      "interprete": "Ivan Ribeiro (Ivanzinho)",
      "rainhaBateria": "Doris Grace",
      "casal": "Reginaldo Romualdo do Nascimento (Pingo) e Veronica Aparecida do Nascimento Augusto",
      "comissaoFrente": "Fernando Lee"
    },
    "wiki": "Torcida_Jovem_(escola_de_samba)",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Capuava ABC, Glauco do Cavaco, Maurício Rocha Jr",
        "interprete": "Ivan Ribeiro",
        "letra": "Embarcar no navio da Jovem, eu vou\nNa imensidão azul de amor\nOnde o meu coração escolheu aportar\nE fez de Santos o nosso lugar!\n\nLembro, ainda menino\nOuvia um apito à beira do cais\nFui o capitão da brincadeira\nNos trapiches de madeira não esqueço jamais\nCheiro de café misturado à maresia\nEm cada manhã a cidade sorria\nTerra de grandes barões, destino de tantas nações\nA irmandade a prosperar\nEstivadores com o brilho no olhar\nAos pés de um dom divino, o povo coroou\nNa \"Vila\", o rei da bola se consagrou\n\nOh Inaê, senhora do mar\nOdoyá, mamãe sereia\nE no balanço das águas de Yemanjá\nAbre caminhos... vou navegar\n\nNa madrugada, a neblina revelou\nSegredos do velho armazém\nEntre sacas e sombras o mistério assombrou\nDe geração em geração, no vai e vem do novo cais\nInovação transforma os terminais\nNo Valongo, a memória volta a sorrir\nHoje o mundo inteiro se encontra aqui\nMeu Porto é o destino da felicidade",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/torcida-jovem-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grces-torcida-jovem-do-santos-fc/samba-enredo-2027-porto-de-santos-o-mundo-se-encontra-aqui/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=KsgLWUs9_rM"
          }
        ],
        "fontesTexto": "Composto por Capuava ABC, Glauco do Cavaco, Maurício Rocha Jr., Rafa Hecht, Dodô Ananias e parceiros, o samba surpreendeu positivamente a crítica diante de um tema potencialmente árido. No Sambarío (Patrick Anderson, nota 9,8), a obra foi elogiada como 'um samba gostoso', honesto, de melodia envolvente e escrito sob medida para tocar o coração do santista — destacando o refrão principal ('Onde o meu coração escolheu aportar e fez de Santos o nosso lugar'), o refrão do meio dedicado a Iemanjá e a ótima performance do intérprete Ivanzinho, chamado de 'um verdadeiro achado da escola'.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,8)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise da letra e recepção nos 57 anos da escola)",
            "url": "https://carnavalesco.com.br/torcida-jovem-celebra-57-anos-e-apresenta-samba-enredo-do-carnaval-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=KsgLWUs9_rM"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Idealizado pela Comissão de Carnaval mantida desde 2020 (com direção de Evandro Guedes e presidência de Jefferson Silvano), o enredo realiza um desejo antigo do fundador Cosmo Damião: celebrar o Porto de Santos como ponto de encontro de povos, culturas e da própria identidade santista. O roteiro respeita uma linha afetiva e cronológica que parte das memórias de infância nos trapiches de madeira e do ciclo do café, exalta os estivadores e imigrantes, liga o cais à Vila Belmiro e à consagração de Pelé (nas viagens de navio do Santos), reverencia as águas sagradas de Iemanjá (retomando o elo vitorioso de 2023), evoca os mistérios dos antigos armazéns e chega à memória do Valongo e à inovação dos terminais modernos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Comissão e presidente detalham o enredo do Porto)",
            "url": "https://carnavalesco.com.br/torcida-jovem-realiza-desejo-de-cosmo-damiao-e-tera-porto-de-santos-como-enredo-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Lançamento do samba e bastidores da comissão)",
            "url": "https://carnavalesco.com.br/torcida-jovem-celebra-57-anos-e-apresenta-samba-enredo-do-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Canal do Carnaval (Proposta cultural e histórica do enredo)",
            "url": "https://canaldocarnaval.com.br/torcida-jovem-levara-a-grandiosidade-do-porto-de-santos-para-o-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Percurso Narrativo do Desfile (Comissão de Carnaval)",
            "itens": [
              "Cais histórico e ciclo do café: trapiches de madeira, barões, imigrantes e a força dos estivadores.",
              "Futebol e identidade santista: conexão entre o porto, a Vila Belmiro e a consagração do Rei Pelé.",
              "Espiritualidade e mistérios: saudação às águas de Iemanjá (Inaê / Odoyá) e lendas da neblina nos velhos armazéns.",
              "Valongo e futuro: preservação da memória histórica aliada à inovação tecnológica do maior porto da América Latina."
            ]
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Coreografada por Fernando Lee, a comissão de frente já havia encenado a narrativa portuária na quadra durante a revelação do tema e voltou a apresentar seu cartão de visitas no Minidesfile na Fábrica do Samba (06/12), trazendo o clima marítimo e a chegada das navegações à abertura da escola.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027 — Fernando Lee)",
            "url": "https://www.youtube.com/watch?v=4xLKsNbdcz4"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Apresentação cênica no lançamento do enredo)",
            "url": "https://carnavalesco.com.br/torcida-jovem-realiza-desejo-de-cosmo-damiao-e-tera-porto-de-santos-como-enredo-em-2027/"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Empurrada pela forte identificação clubística e afetiva com Santos, a comunidade testou o canto do samba sob comando de Ivanzinho e da bateria de Mestre Caverna no Minidesfile da Fábrica do Samba (06/12), com os dois refrões (o principal de amor a Santos e o central de saudação a Iemanjá) funcionando como principais gatilhos de resposta vocal.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Canal do Carnaval (Minidesfile no Lançamento dos Sambas 2027)",
            "url": "https://www.youtube.com/watch?v=1z3xnvt-PqY"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Festa de Lançamento — Domingo 06/12)",
            "url": "https://www.youtube.com/watch?v=BJu2Ya6qjEo"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      }
    }
  },
  {
    "slug": "imperatriz-da-pauliceia",
    "nome": "Imperatriz da Paulicéia",
    "sigla": "IDP",
    "grupo": "acesso2",
    "cores": [
      "#2563eb",
      "#facc15"
    ],
    "carnavalesco": "Fran da Vila, Francis e Leandro",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 4,
    "enredo": "Ideval, Dom Marcos e Paulistinha: Os Poetas da Pauliceia",
    "explicacaoEnredo": "Tributo a grandes compositores e baluartes que escreveram a história do samba paulistano.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Enredo afetivo voltado à memória do samba de São Paulo. Ensaio técnico em 08/01.",
    "ligaUrl": "https://ligasp.com.br/imperatriz-da-pauliceia-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=tO89qhcZr3E",
    "instagram": "https://www.instagram.com/imperatrizdapauliceia",
    "ficha": {
      "rainhaBateria": "Ana Itikawa",
      "interprete": "Dom Junior",
      "casal": "Ronaldo Ferreira e Leila Cruz"
    },
    "wiki": "Imperatriz_da_Paulic%C3%A9ia",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Gui Cruz, Rafael Falanga, Marçal, Imperial, Portuga, Clayton Reis, Luizão, Luciano Rosa, Reinaldo Marques, Willian Tadeu e Vitor Gabriel",
        "interprete": "Dom Junior",
        "letra": "O samba se curvou à poesia\nE fez minha São Paulo renascer\nÉ batuque de terreiro\nVelho fundamento ao anoitecer\nEu vi... nas várzeas a retinta inspiração\nBordando fio a fio um pavilhão\nMalandragem que o tempo imortaliza\nÉ banzo que nego tem\nDo Orun, canta o poeta\nQuem avisa é o baliza!\n\nChama Paulistinha, chama Ideval\nE o Dom que é imortal, pra coroar a ideia\nDesse encontro, um samba nascerá\nPro povo se emocionar\nDesvairar a Pauliceia!\n\nEra de manhã, Narainã chegou...\nVem a realeza de Aruanda\nEis a linda Mariana, todo esplendor\nPoetas que a tantos sonhos deram vida\nFizeram as peles muito mais unidas\nE hoje vem meu samba coroar!\n\nDerrama todo axé na avenida\nEspanta intriga e deixa o povo vadiar\nÉ preto o tambor da consagração\nCaneta de ouro em mais um refrão\nUm verso, um acorde e a negra raiz\nCompõem a vitória da Imperatriz",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/imperatriz-da-pauliceia-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/gres-imperatriz-da-pauliceia/samba-enredo-2027-ideval-dom-marcos-e-paulistinha-os-poetas-da-pauliceia-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=tO89qhcZr3E"
          }
        ],
        "fontesTexto": "Escrito pela parceria ligada à Mocidade Unida da Mooca (Gui Cruz, Rafael Falanga, Marçal, Imperial, Portuga e parceiros — que conviveram de perto com Dom Marcos), o samba foi concebido como um desdobramento afetivo da exaltação aos baluartes paulistanos, mirando um refrão forte. Na análise do Sambarío (Patrick Anderson, nota 9,7), trata-se de uma boa obra que brilha na primeira parte ao situar São Paulo e citar clássicos como 'Narainã' e 'Mariana', mas esbarra na dificuldade estrutural de condensar três grandes biografias — deixando perceptível melodicamente a 'troca' de um homenageado para outro. O maior trunfo emocional é a voz de Dom Junior cantando em tributo ao próprio pai, Dom Marcos.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,7)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Gui Cruz e Rafael Falanga explicam a criação do samba)",
            "url": "https://carnavalesco.com.br/imperatriz-da-pauliceia-lanca-samba-que-se-curva-a-poesia-para-homenagear-dom-marcos-ideval-e-paulistinha/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=tO89qhcZr3E"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado por Leandro Santana, Francis Santos e Fran da Vila, o enredo celebra as raízes do samba paulistano nas antigas várzeas tendo o centenário de Zeca da Casa Verde como 'baliza' e fio condutor da narrativa. Das margens do Ribeirão da Gamelinha, a escola se transforma em um panteão ornado em búzios para o reencontro simbólico de três gigantes da composição paulistana: Ideval Anselmo (autor de 'Narainã', falecido em 2026), Dom Marcos (pai do intérprete Dom Junior e autor de 'Catopês' e 'Narciso Negro') e Paulistinha (autor de 'Zona Leste Somos Nós').",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Detalhamento dos homenageados e Zeca da Casa Verde)",
            "url": "https://carnavalesco.com.br/imperatriz-da-pauliceia-homenageara-grandes-compositores-de-sambas-enredo-paulistanos-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Texto oficial de apresentação do enredo 2027)",
            "url": "https://sasp.com.br/pauliceia-homenageia-compositores-no-enredo-de-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Canal do Carnaval (Análise das várzeas e do templo do samba)",
            "url": "https://canaldocarnaval.com.br/ideval-dom-marcos-e-paulistinha-conheca-o-enredo-2027-da-imperatriz-da-pauliceia/"
          }
        ],
        "blocos": [
          {
            "titulo": "Pilares do Tributo (Leandro, Francis e Fran da Vila)",
            "itens": [
              "Condutor da narrativa: o centenário de Zeca da Casa Verde, nascido nos cordões, atua como o baliza que convoca os poetas.",
              "Ideval Anselmo: genialidade poética e clássicos imortais como 'Narainã, A Alvorada dos Pássaros' (1977).",
              "Dom Marcos: obra autoral e vocal marcante ('Catopês', 'Narciso Negro', 'Babalotim'), em tributo cantado por seu filho Dom Junior.",
              "Paulistinha: identidade umbilical com a Zona Leste e o clássico 'Zona Leste Somos Nós' (1988)."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Na avaliação do Minidesfile na Fábrica do Samba pelo portal Carnavalesco (05/12), a ala das baianas, os passistas e os componentes da comunidade sustentaram o canto da escola mesmo sem fantasias, apoiados pela entrega emocional de Dom Junior; o portal ressalvou, porém, que a participação vocal dos ritmistas poderia somar ainda mais ao rendimento geral de harmonia.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Pagaragada TV (Minidesfile Imperatriz da Paulicéia 2027)",
            "url": "https://www.youtube.com/watch?v=h4fYhS2ZoZ8"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "No Minidesfile analisado pelo Carnavalesco, as bossas executadas pela bateria foram bem resolvidas tecnicamente (como registrado nos vídeos de breques), mas a reportagem apontou espaço para maior engajamento dos ritmistas no canto coletivo em apoio à harmonia.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Bateria e Breques no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=a6x_siah000"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "Apontados como um dos pontos altos da Imperatriz da Paulicéia no Minidesfile pelo Carnavalesco: tanto o primeiro casal (Ronaldo Ferreira e Leila Cruz) quanto os casais infantis defenderam o pavilhão com entusiasmo, alegria e destaque na pista da Fábrica do Samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles — Destaque aos casais)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "No Minidesfile avaliado pelo Carnavalesco, a comissão de frente desfilou sem fantasia e esboçou apenas pequenos trechos tímidos de coreografia, optando claramente por 'esconder o jogo' sobre a concepção que levará ao Anhembi em 30 de janeiro.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      }
    }
  },
  {
    "slug": "unidos-de-santa-barbara",
    "nome": "Unidos de Santa Bárbara",
    "sigla": "USB",
    "grupo": "acesso2",
    "cores": [
      "#dc2626",
      "#f8fafc"
    ],
    "carnavalesco": "Jair Souza",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 1,
    "enredo": "Laroyê Pombo Gira: Salve a Força da Mulher",
    "explicacaoEnredo": "Homenagem à ancestralidade, coragem e empoderamento feminino sob a simbologia de Pombo Gira.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Abre oficialmente a temporada de desfiles da Liga-SP (30/01) e os ensaios técnicos (19/12).",
    "ligaUrl": "https://ligasp.com.br/unidos-de-santa-barbara-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=r7T3iuYqgDg",
    "instagram": "https://www.instagram.com/unidos_de_santa_barbara.ofc",
    "ficha": {
      "carnavalesco": "Jair Sousa",
      "mestreBateria": "Bia Almeida",
      "casal": "Hugo Oliveira e Walesca Alves",
      "comissaoFrente": "Luiz Romero"
    },
    "wiki": "Unidos_de_Santa_B%C3%A1rbara",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Jorginho Soares, Edivaldo Gonçalves e André Ricardo",
        "interprete": "",
        "letra": "É laroyê, é laroyê, é laroyê\nÊ mojubá, ê mojubá, ê mojubá\nDe saia rodada, Lebara que gira\nEla é dama... é rainha\nNão nasceu pra se curvar\n\nArreda homem que aí vem mulher\nCom a força da cura e sabedoria\nNem mesmo o fogo da Inquisição\nQueimou o encanto e a feitiçaria\nMeu sentinela, guardião da encruzilhada\nVela acesa iluminada pra proteger\nPortal sagrado, o ventre da vida\nA luz da jornada, o verdadeiro poder\n\nMulher... deusa do povo\nQue vence demanda pra sobreviver\nLutar é rotina, trabalha e ensina\nOh mãe guerreira, me orgulho de você\n\nO sangue na terra, brotou margarida\nMaria cuidou da ferida\nDas flores desse meu jardim\nNão é não, vê se aprende a me respeitar\nQuem manda em mim sou eu, iaiá\nUm laço de amor e paz\nGeledés... herança preta, fé nos ancestrais\nDas yabás, a negra voz\nSanta Bárbara, Oyá por nós",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/unidos-de-santa-barbara-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/unidos-de-santa-barbara/samba-enredo-2027-laroye-pombo-gira-salve-a-forca-da-mulher/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=r7T3iuYqgDg"
          }
        ],
        "fontesTexto": "Escrito por Jorginho Soares, Edivaldo Gonçalves e André Ricardo ('no tempo de uma vela' no terreiro da quadra), o samba recebeu nota 9,7 no Sambarío (Patrick Anderson). A análise elogia a pegada para cima com melodia densa adequada ao universo espiritual, o refrão principal de fácil assimilação e o verso de abertura 'Arreda homem que aí vem mulher' (eleito um dos mais interessantes da safra), destacando sobretudo a potência da dupla Elci Souza e Jorginho Soares. Como ponto de atenção técnico, Patrick Anderson alerta para uma mudança sensível de andamento entre a primeira parte (mais acelerada) e a segunda (mais cadenciada), exigindo ajuste fino nos ensaios para evitar quebras rítmicas.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,7)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Jorginho Soares e Edivaldo explicam construção da letra)",
            "url": "https://carnavalesco.com.br/de-volta-ao-anhembi-unidos-de-santa-barbara-prepara-carnaval-2027-com-samba-sobre-a-forca-da-mulher/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=r7T3iuYqgDg"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Marcando o retorno do Itaim Paulista ao Anhembi como escola de abertura do Carnaval SP 2027, o enredo de Jair Souza nasce da raiz feminina da própria agremiação — fundada no terreiro de candomblé de Mãe Helena, presidida por Cássia Lima ('Tia Cássia'), batizada em honra a uma santa (Santa Bárbara/Oyá) e regida pela Dama da Noite. A narrativa articula a simbologia libertária de Pombagira com um manifesto político contra o feminicídio e a opressão: atravessa a resistência ao fogo da Inquisição, o ventre sagrado, referências a Tranca Ruas, homenagens a Margarida Maria Alves, Maria da Penha e ao coletivo Geledés, incluindo uma ala 'Laço Branco' de combate à violência contra a mulher.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Presidente Cássia Lima e compositores detalham o enredo)",
            "url": "https://carnavalesco.com.br/de-volta-ao-anhembi-unidos-de-santa-barbara-prepara-carnaval-2027-com-samba-sobre-a-forca-da-mulher/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Lançamento de Laroyê Pombo Gira)",
            "url": "https://carnavalesco.com.br/oya-por-nos-unidos-de-santa-barbara-lanca-samba-enredo-para-exaltar-as-pombagiras-em-2027/"
          },
          {
            "tipo": "analise",
            "nome": "SRzd (Conceito e identidade visual de Laroyê Pombo Gira)",
            "url": "https://srzd.com/blog/carnaval/sao-paulo/laroye-mojuba-logotipo-enredo-unidos-de-santa-barbara/"
          }
        ],
        "blocos": [
          {
            "titulo": "Camadas do Enredo (Jair Souza e Comunidade)",
            "itens": [
              "Raiz de terreiro: Pombagira (Lebara / Dama da Noite) como guardiã, força de cura, autonomia e sabedoria que 'não nasceu pra se curvar'.",
              "Memória histórica de resistência: da perseguição da Inquisição às lutas brasileiras (Margarida Maria Alves e Maria da Penha).",
              "Manifesto político contemporâneo: 'Não é não', 'Quem manda em mim sou eu', ala 'Laço Branco' contra o feminicídio, legado Geledés e proteção das Yabás / Santa Bárbara (Oyá)."
            ]
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Consolidou-se como um dos grandes destaques da Unidos de Santa Bárbara na abertura dos minidesfiles na Fábrica do Samba (05/12), segundo o portal Carnavalesco: sob direção de Luiz Romero, apresentou coreografia impactante, sincronizada e de fácil leitura, prendendo a atenção do público e dando o tom da proposta para o Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles — Destaque na abertura)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Comandada por Mestra Bia Almeida, a bateria foi destaque positivo na avaliação do Minidesfile pelo Carnavalesco, mantendo andamento firme e dando sustentação rítmica para o samba crescer na pista mesmo com contingente enxuto. Na abertura dos ensaios técnicos no Anhembi (19/12/2026, às 18h25), a escola confirmou a força da bateria de Mestra Biatriz Almeida, a segurança do 1º casal e o bom rendimento vocal da dupla de intérpretes Elci Souza e Jorginho Soares.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (1º Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/santa-barbara-tem-bateria-forte-e-casal-seguro-no-ensaio-tecnico-no-anhembi/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Bateria e Breques no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=GUhDlg38LLg"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Na avaliação do Minidesfile pelo Carnavalesco, a escola compensou o número limitado de alas com muita entrega vocal e resposta constante do chão do início ao fim. O diretor de harmonia Ronnie Ribeiro explicou ao portal que a equipe realizou laboratório no Anhembi para adaptar a projeção do canto à acústica mais aberta da passarela após anos desfilando na rua pela UESP.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Diretor Ronnie Ribeiro analisa adaptação ao Anhembi)",
            "url": "https://carnavalesco.com.br/de-volta-ao-anhembi-unidos-de-santa-barbara-prepara-carnaval-2027-com-samba-sobre-a-forca-da-mulher/"
          }
        ]
      },
      "evolucao": {
        "status": "analise",
        "fontesTexto": "Principal desafio apontado pelo Carnavalesco no Minidesfile na Fábrica do Samba: com poucos componentes e cortejo mais enxuto, a agremiação acabou acelerando o passo e correndo em determinados trechos da apresentação, exigindo controle rigoroso de tempo e cadência nos ensaios técnicos do Anhembi.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles — Alerta em Evolução)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      }
    }
  },
  {
    "slug": "brinco-da-marquesa",
    "nome": "Brinco da Marquesa",
    "sigla": "BDM",
    "grupo": "acesso2",
    "cores": [
      "#7c3aed",
      "#facc15"
    ],
    "carnavalesco": "Comissão de Carnaval",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 2,
    "enredo": "O Brinco É Só Felicidade!",
    "explicacaoEnredo": "Celebração vibrante da alegria, das festas populares e da identidade da agremiação.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Proposta leve e festiva. Ensaio técnico em 19/12.",
    "ligaUrl": "https://ligasp.com.br/brinco-da-marquesa-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=YjCmgVzAESE",
    "instagram": "https://www.instagram.com/brincodamarquesa",
    "ficha": {
      "carnavalesco": "Comissão de Carnaval",
      "rainhaBateria": "Mari Camillo",
      "interprete": "Buiu MT",
      "casal": "William Ferreira e Angélica Paiva",
      "comissaoFrente": "Hugo Alves"
    },
    "wiki": "Brinco_da_Marquesa",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Buiu Muleke Travesso, Cacá Camargo e Tuca Maia",
        "interprete": "Buiu MT",
        "letra": "A minha escola é só felicidade\nInvade seu coração\nCantando nos braços do povo\nOlha o Brinco aí de novo!\n\nDe onde vem a alegria dessa gente?\nUma semente que insiste em brotar\nEstá no olhar infantil\nBorboletas no ar a bailar\nNum lindo arco-íris no céu\nE no circo a chegar\nBasta ter fé e ouvir a voz\nDo bem que existe em nós\n\nVou daqui pra lá e trazer pra cá a bonança\nPois essa vida é um perde e ganha, meu bem\nMas quem batalha sempre alcança\n\nQuero celebrar a vida\nDar valor a quem eu amo\nValeu a pena lutar e se sacrificar\nA vitória vem!\nE hoje, nessa festa colorida\nVamos pra avenida, extravasar\nReceba o meu sorriso\nÉ dia de comemorar",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/brinco-da-marquesa-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/grcbes-brinco-da-marquesa/samba-enredo-2027-o-brinco-e-so-felicidade/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=YjCmgVzAESE"
          }
        ],
        "fontesTexto": "Composto presencialmente na quadra por Buiu MT (também intérprete oficial), Cacá Camargo e Tuca Maia, o samba aposta em um tom alto-astral e leve, com arranjo equilibrado do trio Cláudio Pirata, João Vitor Santos e Cauê Silva. Na crítica do Sambarío (Patrick Anderson, nota 9,5), a melodia divertida e o carisma irreverente de Buiu MT combinam com a proposta, mas a letra peca por certa falta de inspiração e clichês ao enumerar 'coisas que trazem felicidade'; o ponto alto apontado é o refrão do meio ('Pois essa vida é um perde e ganha, meu bem!'), eficiente e direto na comunicação com a arquibancada.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 9,5)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Buiu MT explica processo de criação da obra)",
            "url": "https://carnavalesco.com.br/cantando-nos-bracos-do-povo-brinco-da-marquesa-apresenta-samba-sobre-a-felicidade/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Arranjador Cauê Silva comenta tom e áudio limpo)",
            "url": "https://carnavalesco.com.br/brinco-da-marquesa-transforma-retorno-a-liga-sp-em-celebracao-de-felicidade/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Assinado pela Comissão de Carnaval (Kleber Camillo e Thais Cimiliano, integrados à diretoria de Adriano Bejar e Lineto Basílio), o enredo fecha uma trilogia lúdica de dez anos sobre os sentimentos humanos na história recente do Brinco da Marquesa: 'Desejos' (2017), 'Sonhos' (2024) e agora 'Felicidade' (2027), celebrando o retorno ao Anhembi após o título da UESP 2026. Segundo Thais Cimiliano ao Carnavalesco, a escolha lúdica e agregadora retrata múltiplas formas de felicidade e resiliência do brasileiro — do olhar infantil, borboletas, arco-íris e magia do circo às conquistas do amor, da formatura, da loteria e da medalha olímpica.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Thais Cimiliano e Adriano Bejar detalham a trilogia lúdica)",
            "url": "https://carnavalesco.com.br/brinco-da-marquesa-faz-da-felicidade-o-enredo-para-o-carnaval-2027/"
          },
          {
            "tipo": "analise",
            "nome": "Revista Carnaval (Fechamento da trilogia de sentimentos)",
            "url": "https://www.revistacarnaval.com.br/materia/brinco-da-marquesa-fecha-trilogia-de-sentimentos-com-ode-a-felicidade"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Bastidores da gravação e conceito de positividade)",
            "url": "https://carnavalesco.com.br/brinco-da-marquesa-transforma-retorno-a-liga-sp-em-celebracao-de-felicidade/"
          }
        ],
        "blocos": [
          {
            "titulo": "Trilogia Lúdica e Imagens do Desfile",
            "itens": [
              "Fechamento da trilogia afetiva da Vila Brasilina: Desejos (2017) → Sonhos (2024) → Felicidade (2027).",
              "Universo lúdico e popular: infância, circo, arco-íris, borboletas e a celebração colorida da vida.",
              "Resiliência e conquistas cotidianas: amor, formatura, vitórias esportivas e o orgulho comunitário do retorno à Liga-SP."
            ]
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Comandada por Hugo Alves, foi um dos segmentos expressamente elogiados pelo portal Carnavalesco na análise do Minidesfile (05/12) e novamente no ensaio técnico no Anhembi (19/12/2026), onde encerrou a noite como grande destaque: parcialmente fantasiada e maquiada, apresentou teatro corporal com metáforas visuais de crescimento de uma árvore (semeadura e braços em forma de galhos), acompanhada pela versatilidade da Bateria Fantástica e pela arrancada de Buiu MT.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Ensaio Técnico no Anhembi — 19/12/2026)",
            "url": "https://carnavalesco.com.br/bateria-e-comissao-de-frente-da-brinco-da-marquesa-se-sobressaem-no-ensaio-tecnico/"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027 — Hugo Alves)",
            "url": "https://www.youtube.com/watch?v=DeeEHVjqLbk"
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Sob o comando dos mestres Gabriel Bigode e Mauricio Camilo, a bateria ganhou destaque positivo na avaliação do Carnavalesco no Minidesfile da Fábrica do Samba pela boa execução técnica e sustentação alegre do samba.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Bateria e Breques no Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=nBxS1o8FhaA"
          }
        ]
      },
      "mestre-sala-porta-bandeira": {
        "status": "analise",
        "fontesTexto": "O primeiro casal (William Ferreira e Angélica Paiva) foi destacado pela reportagem do Carnavalesco no Minidesfile pela boa execução técnica e sintonia na apresentação animada da escola.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "No Minidesfile analisado pelo Carnavalesco, os componentes da Vila Brasilina mostraram entusiasmo e cantaram com forte entonação o refrão principal ('A minha escola é só felicidade, invade seu coração, cantando nos braços do povo, olha o Brinco aí de novo!'), sinalizando forte adesão comunitária na volta à Liga-SP.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Análise dos Minidesfiles do Acesso 2)",
            "url": "https://carnavalesco.com.br/minidesfiles-em-sao-paulo-carnavalesco-analisa-as-primeiras-escolas-do-acesso-2/"
          },
          {
            "tipo": "youtube",
            "nome": "Escolas de SamPa (Minidesfile 2027)",
            "url": "https://www.youtube.com/watch?v=nBxS1o8FhaA"
          }
        ]
      }
    }
  },
  {
    "slug": "primeira-da-cidade-lider",
    "nome": "Primeira da Cidade Líder",
    "sigla": "PCL",
    "grupo": "acesso2",
    "cores": [
      "#2563eb",
      "#dc2626"
    ],
    "carnavalesco": "Pai Léo",
    "dataDesfile": "30/01/2027 (Sábado)",
    "ordem": 9,
    "enredo": "David Assayag: A Voz da Amazônia",
    "explicacaoEnredo": "Homenagem ao levantador de toadas David Assayag, celebrando Parintins, a cultura amazônica e os povos indígenas.",
    "sinopseOficial": {
      "divulgada": false
    },
    "resumoIA": "Enredo amazônico assinado por Pai Léo e cantado por Igor Vianna. Ensaio técnico em 08/01.",
    "ligaUrl": "https://ligasp.com.br/primeira-da-cidade-lider-carnaval-2027/",
    "youtubeClipe": "https://www.youtube.com/watch?v=ZUF5vHsovF8",
    "instagram": "https://www.instagram.com/primeiradalider",
    "ficha": {
      "carnavalesco": "Comissão de Carnaval",
      "mestreBateria": "Alexandre Junior",
      "interprete": "Igor Viana",
      "casal": "Fabiano Dourado e Sandra de Jesus",
      "comissaoFrente": "Douglas Garcia"
    },
    "wiki": "Primeira_da_Cidade_L%C3%ADder",
    "ordemDestaque": [
      "harmonia",
      "bateria",
      "enredo",
      "samba-enredo",
      "evolucao",
      "mestre-sala-porta-bandeira",
      "comissao-de-frente",
      "fantasia",
      "alegoria"
    ],
    "quesitosDados": {
      "samba-enredo": {
        "status": "analise",
        "compositores": "Rafa Cria, Bruno Dallari, Ayr Júnior, Rafael Falanga, Rafael Moreira, Portuga, Vitor Gabriel, Gui Cruz, Luciano Rosa, Darlan Alves, Pai Léo, Rodolfo Minuetto, Rodrigo Minuetto e parceria",
        "interprete": "Igor Vianna",
        "letra": "Ecoam tambores na ribeira\nToré que clareia o fundo do rio\nDesperta o sobrenatural\nA chama ancestral que o tempo luziu\nE no banzeiro vai descendo o rio mar\nRenasce no sagrado de Anhum\nMelodia incomum\nSateré Mawé\nO meu sangue é Haussá\n\nHey Ah Hey\nEncantaria quando vibram Maracás\nHey Ah Hey\nO meu batuque é Caiapó, é Carajá\n\nDeságua em romaria\nA fé infinita, um pranto que rola\nNossa Senhora do Carmo\nDá vida ao sagrado que se renova\nMe chamam menino David\nA voz de Parintins, dos caboclos em festa\nNo azul das estrelas do céu\nNo vermelho cinzel dessa linda aquarela\nMostrando ao mundo meu valor\nO brilho e a expressão da minha cor\n\nPerreché Tupinambá... Auê Auá (bis)\nA minha voz, treme terra na floresta\nCidade Líder vai incorporar",
        "fontesLetra": [
          {
            "tipo": "letra",
            "nome": "Liga-SP (Página Oficial 2027)",
            "url": "https://ligasp.com.br/primeira-da-cidade-lider-carnaval-2027/"
          },
          {
            "tipo": "letra",
            "nome": "Letras.mus.br (Letra 2027)",
            "url": "https://www.letras.mus.br/srces-primeira-da-cidade-lider/enredo-primeira-da-cidade-lider-2027-david-assayag-a-voz-da-amazonia/"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027)",
            "url": "https://www.youtube.com/watch?v=ZUF5vHsovF8"
          }
        ],
        "fontesTexto": "Eleito por Patrick Anderson no Sambarío como o melhor samba inédito do Grupo de Acesso 2 (nota máxima 10, ficando atrás apenas da reedição histórica da Peruche), a obra assinada pelos Gêmeos Minuetto, Pai Léo, Gui Cruz, Vitor Gabriel e parceiros alia melodia pulsante, dois refrões explosivos ('Hey Ah Hey...' e 'Perreché Tupinambá... Auê Auá') e fácil assimilação ('samba fácil, bom e chiclete', segundo Pai Léo). O Sambarío destaca a atuação arrebatadora e natural de Igor Vianna no microfone — 'parece defender a escola há décadas' — e faz apenas um alerta técnico: o andamento muito acelerado exigirá fôlego dos componentes para sustentar a energia na pista.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Sambarío (Análise de Patrick Anderson — Nota 10, Melhor Inédito)",
            "url": "https://www.sambariocarnaval.com/index.php?sambando=2027sppatrick"
          },
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Pai Léo e Mestre Alê avaliam 'melhor samba da história da escola')",
            "url": "https://carnavalesco.com.br/cidade-lider-homenageia-david-assayag-e-recebe-igor-vianna-de-volta-ao-carnaval-paulistano/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Tier List Sambas Acessos 1 e 2 2027)",
            "url": "https://www.youtube.com/watch?v=7RKO9SrIvg8"
          },
          {
            "tipo": "youtube",
            "nome": "Liga-SP (Clipe Oficial 2027 — Igor Vianna)",
            "url": "https://www.youtube.com/watch?v=ZUF5vHsovF8"
          }
        ]
      },
      "enredo": {
        "status": "analise",
        "fontesTexto": "Idealizado pelo carnavalesco Pai Léo (Léo Del Pezzo), o enredo dá sequência à bem-sucedida linha de homenagens da Fênix paulistana ao celebrar o levantador de toadas David Assayag, ícone histórico dos bois Garantido e Caprichoso em Parintins. Em vez de uma biografia linear, Pai Léo construiu uma narrativa mítica de leitura fácil para a arquibancada adaptada ao formato de 2 setores e 2 alegorias do Acesso 2: parte da lenda amazônica de Anhum (guardião dos sons da floresta) em busca de uma voz capaz de traduzir a Amazônia, fundindo rituais do toré, povos indígenas (Sateré-Mawé, Caiapó, Carajá, Tupinambá), ancestralidade afro (Haussá), devoção a Nossa Senhora do Carmo e a aquarela azul e vermelha dos bumbás.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Pai Léo explica síntese nos 2 setores e fácil leitura)",
            "url": "https://carnavalesco.com.br/cidade-lider-homenageia-david-assayag-e-recebe-igor-vianna-de-volta-ao-carnaval-paulistano/"
          },
          {
            "tipo": "analise",
            "nome": "A Crítica (Lenda de Anhum e homenagem a David Assayag em SP)",
            "url": "https://www.acritica.com/entretenimento/david-assayag-sera-enredo-da-primeira-da-cidade-lider-em-sao-paulo/"
          },
          {
            "tipo": "analise",
            "nome": "SASP (Trajetória de David Assayag e Parintins no Anhembi)",
            "url": "https://sasp.com.br/lider-levara-a-voz-da-amazonia-de-david-assayag-para-o-carnaval-2027/"
          }
        ],
        "blocos": [
          {
            "titulo": "Síntese Narrativa (Pai Léo — 2 Setores / 2 Alegorias)",
            "itens": [
              "Lenda de Anhum e encantaria: os tambores na ribeira, o toré, os maracás e o encontro das matrizes indígenas (Sateré-Mawé, Caiapó, Carajá) e afro-brasileiras (Haussá).",
              "Fé e devoção parintinense: a romaria a Nossa Senhora do Carmo e a espiritualidade cabocla.",
              "David Assayag — A Voz da Amazônia: união poética do azul (Caprichoso) e do vermelho (Garantido) consagrando a voz que 'treme terra na floresta'."
            ]
          }
        ]
      },
      "bateria": {
        "status": "analise",
        "fontesTexto": "Destaque de volume e pressão na gravação do estúdio segundo o Carnavalesco, a 'Batucada de Primeira' de Mestre Alê (Alexandre Jr.) chega a 2027 com planejamento rítmico detalhado: andamento calibrado em 144 BPM ('suingando sem correr', com margem máxima de oscilação de dois compassos) e duas bossas melodiosas criadas a partir de extensa pesquisa sonora da Marujada (Caprichoso) e da Batucada (Garantido) de Parintins, fundindo a cadência nortista ao samba-enredo sem descaracterizar a fluência da melodia.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Mestre Alê detalha 144 BPM, bossas e pesquisa de Parintins)",
            "url": "https://carnavalesco.com.br/batucada-de-primeira-ecoa-forte-na-gravacao-da-cidade-lider-para-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=vFJr4JpvrG4"
          }
        ],
        "blocos": [
          {
            "titulo": "Plano Rítmico da Batucada de Primeira (Mestre Alê)",
            "itens": [
              "Andamento padrão: 144 BPM, equilibrando swing e controle para não atravessar nem estourar o fôlego.",
              "Bossas: duas bossas melodiosas desenhadas dentro da melodia natural do samba.",
              "Pesquisa temática: incorporação de batidas e referências da Marujada de Guerra (Caprichoso) e da Batucada (Garantido)."
            ]
          }
        ]
      },
      "harmonia": {
        "status": "analise",
        "fontesTexto": "Com a contratação de peso de Igor Vianna no carro de som e o entusiasmo da comunidade destacado pelo diretor de carnaval e harmonia Rodrigo Minuetto durante a gravação na Fábrica do Samba, a escola exibiu grande adesão vocal no Minidesfile (06/12). A meta declarada pela equipe é fazer a comunidade 'gritar' o refrão amazônico sem perder o controle de fôlego no ritmo intenso da obra.",
        "fontesQuesito": [
          {
            "tipo": "analise",
            "nome": "Carnavalesco (Diretor Rodrigo Minuetto sobre engajamento na gravação)",
            "url": "https://carnavalesco.com.br/batucada-de-primeira-ecoa-forte-na-gravacao-da-cidade-lider-para-2027/"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Minidesfile na Festa de Lançamento 2027)",
            "url": "https://www.youtube.com/watch?v=vFJr4JpvrG4"
          },
          {
            "tipo": "youtube",
            "nome": "SASP Carnaval (Resenha EP 57 — Balanço dos Minidesfiles)",
            "url": "https://www.youtube.com/watch?v=EV-3Rp4TkzQ"
          }
        ]
      },
      "comissao-de-frente": {
        "status": "analise",
        "fontesTexto": "Sob comando de Douglas Garcia, a comissão de frente levou ao Minidesfile da Fábrica do Samba (06/12) a atmosfera ritualística da encantaria amazônica e dos povos da floresta que abre a homenagem a David Assayag.",
        "fontesQuesito": [
          {
            "tipo": "youtube",
            "nome": "Comissões de Frente SP (Minidesfile 2027 — Douglas Garcia)",
            "url": "https://www.youtube.com/watch?v=H3wEsqtWXGk"
          },
          {
            "tipo": "youtube",
            "nome": "Carnavalesco (Debate sobre os Minidesfiles de SP 2027)",
            "url": "https://www.youtube.com/watch?v=ha9n3VwIkO8"
          }
        ]
      }
    }
  }
];

  const MANUAL_MAP = Object.fromEntries(MANUAL_2027.map((q) => [q.id, q]));

  const SCHOOLS = RAW_SCHOOLS.map((s) => {
    const ordemDestaque = s.ordemDestaque || DEFAULT_ORDER;
    const quesitos = {};
    MANUAL_2027.forEach((q) => {
      const custom = (s.quesitosDados && s.quesitosDados[q.id]) || {};
      const status = custom.status === 'analise' ? 'analise' : 'sem-analise';
      let fontesTexto = custom.fontesTexto;
      if (!fontesTexto) {
        if (q.visibilidadePadrao === 'desfile') {
          fontesTexto = 'Ainda sem análise aprofundada ou material de barracão publicado para este quesito em 2027. A avaliação completa acontece na noite do desfile.';
        } else {
          fontesTexto = 'Ainda sem análise aprofundada publicada para este quesito em 2027. Acompanhe novas análises em vídeo, portais e os ensaios técnicos no Anhembi.';
        }
      }
      const motivoDestaque =
        custom.motivoDestaque ||
        (q.visibilidadePadrao === 'desfile'
          ? `Na noite do desfile (${s.dataDesfile}), observe: ${q.criterios[0].toLowerCase()} e ${q.criterios[1].toLowerCase()}.`
          : `Nos ensaios técnicos, foco em: ${q.focoEnsaio}`);

      quesitos[q.id] = {
        id: q.id,
        status,
        fontesTexto,
        motivoDestaque,
        blocos: custom.blocos || [],
        letra: custom.letra || '',
        compositores: custom.compositores || '',
        interprete: custom.interprete || '',
        reeditadoNota: custom.reeditadoNota || '',
        fontesLetra: custom.fontesLetra || [],
        fontesQuesito: custom.fontesQuesito || [],
        fotos: custom.fotos || [],
      };
    });

    const ensaios = REHEARSALS.filter((r) => r.slug === s.slug);

    return { ...s, ordemDestaque, quesitos, ensaios };
  });

  const NEWS = [
  {
    "id": "n1",
    "data": "23/12/2026",
    "fonte": "Distrito Anhembi",
    "titulo": "Após estreia em 19/12, ensaios técnicos retomam em 8 de janeiro no Anhembi",
    "resumo": "Sete escolas abriram a temporada; programação volta em 08/01 com Imperatriz da Paulicéia, Mancha Verde e Primeira da Cidade Líder.",
    "url": "https://distritoanhembi.com.br/events/ensaio-tecnico-carnaval-2027/",
    "imagem": "https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg"
  },
  {
    "id": "n2",
    "data": "16/12/2026",
    "fonte": "Carnavalesco",
    "titulo": "Mocidade Alegre aposta em epopeia armorial e Nau Catarineta para buscar o bi",
    "resumo": "Análise do projeto de Caio Araújo e Leonardo Antan para o sábado do Especial.",
    "url": "https://carnavalesco.com.br/nau-catarineta-fe-e-fantasia-nordestina-mocidade-alegre-aposta-em-epopeia-armorial-para-buscar-o-bi-em-2027/",
    "wikiImagem": "Mocidade_Alegre",
    "imagem": "https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg"
  },
  {
    "id": "n3",
    "data": "15/12/2026",
    "fonte": "Carnavalesco",
    "titulo": "Enredo de Paulo Barros causa impacto na Estrela do Terceiro Milênio em 2027",
    "resumo": "Agremiação do Grajaú será a 5ª escola de sábado (06/02) no Anhembi.",
    "url": "https://carnavalesco.com.br/enredo-de-paulo-barros-causa-impacto-e-promete-espetaculo-diferente-na-estrela-do-terceiro-milenio-em-2027/",
    "wikiImagem": "Estrela_do_Terceiro_Mil%C3%AAnio",
    "imagem": "https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg"
  },
  {
    "id": "n4",
    "data": "14/12/2026",
    "fonte": "SRzd Carnaval SP",
    "titulo": "Reedições marcam a disputa do Acesso I e II em 2027",
    "resumo": "Rosas de Ouro, Vila Maria, X-9 Paulistana e Peruche resgatam sambas históricos.",
    "url": "https://srzd.com/blog/carnaval/sao-paulo/mar-de-rosas-reedicao-carnaval-inesquecivel-roseira-confirmada/",
    "wikiImagem": "Sociedade_Rosas_de_Ouro",
    "imagem": "https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg"
  }
];

  return { UPDATED_AT, GROUPS, MANUAL_2027, MANUAL_MAP, REHEARSALS, SCHOOLS, NEWS };
})();

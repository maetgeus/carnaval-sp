window.CARNAVAL_DATA = (function () {
  const UPDATED_AT = '17/12/2026 14:50';

  const GROUPS = {
    especial: { nome: 'Grupo Especial', curto: 'Especial', data: '05 e 06/02/2027' },
    acesso1: { nome: 'Grupo de Acesso I', curto: 'Acesso I', data: '07/02/2027' },
    acesso2: { nome: 'Grupo de Acesso II', curto: 'Acesso II', data: '30/01/2027' },
  };

  const MANUAL_2027 = [
    {
      id: 'bateria',
      nome: 'Bateria',
      modulo: 'musica',
      resumo: 'Avalia sustentação musical, cadência, precisão rítmica, afinação dos instrumentos, bossas e interatividade.',
      criterios: [
        'Manutenção regular e sustentação da cadência (andamento)',
        'Precisão rítmica e conjugação entre os naipes de instrumentos',
        'Criatividade nas bossas sem perda de ritmo',
        'Afinação geral de surdos, caixas, tamborins e chocalhos',
      ],
      penalizacoes: {
        leve: 'Pequenos descompassos isolados ou leve oscilação de andamento (-0,1)',
        media: 'Desequilíbrio entre naipes ou erro perceptível em bossa (-0,2)',
        grave: 'Quebra de ritmo sustentada ou desalinhamento com o carro de som (-0,3 a -0,4)',
      },
      focoEnsaio: 'Observar entrada e saída do recuo, casamento com o carro de som e sustentação do andamento.',
      visibilidadePadrao: 'ensaio',
    },
    {
      id: 'samba-enredo',
      nome: 'Samba-Enredo',
      modulo: 'musica',
      resumo: 'Analisa letra e melodia em consonância com o enredo, riqueza poética, fluência melódica e facilidade de canto.',
      criterios: [
        'Adequação da letra ao enredo e fidelidade à sinopse oficial',
        'Riqueza poética e clareza narrativa',
        'Riqueza melódica e poder de comunicação',
        'Facilidade de canto pela comunidade na avenida',
      ],
      penalizacoes: {
        leve: 'Pequena imprecisão narrativa ou trecho menos fluente (-0,1)',
        media: 'Desconexão parcial entre letra e desenvolvimento do enredo (-0,2)',
        grave: 'Inadequação grave ao tema ou melodia que trava o canto (-0,3+)',
      },
      focoEnsaio: 'Avaliar o rendimento real do samba na pista do Anhembi e a força dos refrões.',
      visibilidadePadrao: 'ensaio',
    },
    {
      id: 'harmonia',
      nome: 'Harmonia',
      modulo: 'musica',
      resumo: 'Julga a perfeita adaptação e o canto uníssono entre os componentes das alas, a bateria e o carro de som.',
      criterios: [
        'Canto uniforme e vigoroso de todas as alas do início ao fim',
        'Sincronismo perfeito entre canto, intérpretes e bateria',
        'Domínio completo da letra pelos componentes',
        'Equilíbrio sonoro em todos os setores da pista',
      ],
      penalizacoes: {
        leve: 'Alas pontuais com canto menos intenso (-0,1)',
        media: 'Descompasso perceptível ou múltiplas alas caladas (-0,2)',
        grave: 'Atravessamento (canto fora do tempo) ou apatia generalizada (-0,3+)',
      },
      focoEnsaio: 'Principal termômetro dos ensaios técnicos: verificar se o canto sustenta longe do carro de som.',
      visibilidadePadrao: 'ensaio',
    },
    {
      id: 'enredo',
      nome: 'Enredo',
      modulo: 'visual',
      resumo: 'Avalia concepção, roteiro e clareza da história apresentada na Avenida, com começo, meio e fim compreensíveis.',
      criterios: [
        'Clareza narrativa e encadeamento lógico dos setores',
        'Criatividade e pertinência na abordagem do tema',
        'Fidelidade à sinopse e pasta técnica da Liga-SP',
        'Leitura visual imediata da história por alas e alegorias',
      ],
      penalizacoes: {
        leve: 'Pequena lacuna de transição entre setores (-0,1)',
        media: 'Falta de clareza que dificulta a leitura do tema (-0,2)',
        grave: 'Desconexão estrutural com a pasta técnica (-0,3+)',
      },
      focoEnsaio: 'Avaliar coerência da sinopse, divisão de setores e comunicação da proposta.',
      visibilidadePadrao: 'fontes',
    },
    {
      id: 'alegoria',
      nome: 'Alegoria',
      modulo: 'visual',
      resumo: 'Julga concepção artística, plástica, acabamento e fidelidade à pasta técnica dos carros alegóricos e tripés.',
      criterios: [
        'Fidelidade ao projeto entregue na pasta técnica',
        'Acabamento (pintura, esculturas, iluminação, ausência de ferragens expostas)',
        'Impacto visual, criatividade e integração ao enredo',
        'Fantasias dos destaques e composições acopladas ao carro',
      ],
      penalizacoes: {
        leve: 'Pequenos deslizes de acabamento ou iluminação (-0,1)',
        media: 'Elementos ausentes/diferentes da pasta ou falhas em esculturas (-0,2)',
        grave: 'Problemas estruturais severos, falhas em LED ou carro incompleto (-0,3 a -0,4)',
      },
      focoEnsaio: 'Carros alegóricos só são vistos na noite do desfile; antes disso, acompanha-se apenas o histórico do carnavalesco e divulgações de barracão.',
      visibilidadePadrao: 'desfile',
    },
    {
      id: 'fantasia',
      nome: 'Fantasia',
      modulo: 'visual',
      resumo: 'Analisa concepção estética, qualidade de confecção, acabamento, uniformidade e adequação ao enredo.',
      criterios: [
        'Uniformidade e fidelidade aos protótipos da pasta técnica',
        'Qualidade de materiais, acabamento e leitura em conjunto',
        'Adequação ao enredo e conforto para evolução',
        'Presença completa de adereços de mão, cabeça e calçados',
      ],
      penalizacoes: {
        leve: 'Peças pontuais faltando ou pequenos defeitos de costura (-0,1)',
        media: 'Falta recorrente de adereços ou divergência do protótipo (-0,2)',
        grave: 'Ala incompleta ou acabamento precário generalizado (-0,3+)',
      },
      focoEnsaio: 'Acompanhar pilotos divulgados pela escola; o acabamento real das alas só se confirma na avenida.',
      visibilidadePadrao: 'desfile',
    },
    {
      id: 'comissao-de-frente',
      nome: 'Comissão de Frente',
      modulo: 'visual',
      resumo: 'Cartão de visitas da escola: avalia plástica artística, coreografia, sincronismo, indumentária e fundamento.',
      criterios: [
        'Coreografia criativa, sincronizada e integrada ao enredo',
        'Fundamento: saudação ao público e apresentação da escola',
        'Indumentária, maquiagem e elemento cenográfico (tripé)',
        'Impacto e comunicação frente às cabines de julgamento',
      ],
      penalizacoes: {
        leve: 'Pequeno desalinhamento coreográfico (-0,1)',
        media: 'Falta de sincronismo evidente ou falha em efeito cênico (-0,2)',
        grave: 'Descaracterização do fundamento ou erro grave na cabine (-0,3+)',
      },
      focoEnsaio: 'Nos ensaios técnicos observa-se marcação de tempo e energia; coreografia e figurino oficiais costumam ser guardados para o desfile.',
      visibilidadePadrao: 'desfile',
    },
    {
      id: 'mestre-sala-porta-bandeira',
      nome: 'Mestre-Sala e Porta-Bandeira',
      modulo: 'visual',
      resumo: 'Julga a dança tradicional do casal, elegância, passos clássicos, domínio do pavilhão e indumentária.',
      criterios: [
        'Dança tradicional com cortesias, giros e proteção ao pavilhão',
        'Sincronismo, cumplicidade, leveza e postura do casal',
        'Domínio do pavilhão (evitando enrolar a bandeira no mastro)',
        'Acabamento e adequação da fantasia típica do casal',
      ],
      penalizacoes: {
        leve: 'Pequeno deslize de giro ou leve perda de sincronia (-0,1)',
        media: 'Bandeira enrolada por alguns segundos ou desequilíbrio (-0,2)',
        grave: 'Queda, perda do pavilhão ou falha grave na cabine (-0,3+)',
      },
      focoEnsaio: 'Testar o giro contra o vento característico do Anhembi e o tempo de apresentação nas cabines.',
      visibilidadePadrao: 'ensaio',
    },
    {
      id: 'evolucao',
      nome: 'Evolução',
      modulo: 'visual',
      resumo: 'Avalia o deslocamento da escola pela pista, fluidez, compactação, alinhamento, espontaneidade e cronômetro.',
      criterios: [
        'Fluidez e regularidade sem correrias ou paradas bruscas',
        'Ausência de buracos (clarões entre alas) e embolamentos',
        'Espontaneidade, alegria e dança dos componentes',
        'Cumprimento rigoroso do tempo regulamentar de desfile',
      ],
      penalizacoes: {
        leve: 'Pequeno espaçamento rapidamente corrigido (-0,1)',
        media: 'Clarão perceptível ou correria/desaceleração evidente (-0,2)',
        grave: 'Buraco grande, embolamento grave ou estouro de tempo (-0,3+)',
      },
      focoEnsaio: 'Essencial nos ensaios técnicos: medir tempo real de pista, passagens de recuo e compactação entre alas.',
      visibilidadePadrao: 'ensaio',
    },
  ];

  const REHEARSALS = [
    { id: '2026-12-19-1', data: '2026-12-19', dia: 'Sábado', horario: '18h25', slug: 'unidos-de-santa-barbara', nome: 'Unidos de Santa Bárbara', grupo: 'acesso2' },
    { id: '2026-12-19-2', data: '2026-12-19', dia: 'Sábado', horario: '19h20', slug: 'x9-paulistana', nome: 'X-9 Paulistana', grupo: 'acesso1' },
    { id: '2026-12-19-3', data: '2026-12-19', dia: 'Sábado', horario: '20h15', slug: 'unidos-de-sao-lucas', nome: 'Unidos de São Lucas', grupo: 'acesso2' },
    { id: '2026-12-19-4', data: '2026-12-19', dia: 'Sábado', horario: '21h10', slug: 'unidos-de-vila-maria', nome: 'Unidos de Vila Maria', grupo: 'acesso1' },
    { id: '2026-12-19-5', data: '2026-12-19', dia: 'Sábado', horario: '22h10', slug: 'nene-de-vila-matilde', nome: 'Nenê de Vila Matilde', grupo: 'acesso2' },
    { id: '2026-12-19-6', data: '2026-12-19', dia: 'Sábado', horario: '23h05', slug: 'unidos-do-peruche', nome: 'Unidos do Peruche', grupo: 'acesso2' },
    { id: '2026-12-19-7', data: '2026-12-19', dia: 'Sábado', horario: '00h00', slug: 'brinco-da-marquesa', nome: 'Brinco da Marquesa', grupo: 'acesso2' },

    { id: '2027-01-08-1', data: '2027-01-08', dia: 'Sexta-feira', horario: '20h30', slug: 'imperatriz-da-pauliceia', nome: 'Imperatriz da Paulicéia', grupo: 'acesso2' },
    { id: '2027-01-08-2', data: '2027-01-08', dia: 'Sexta-feira', horario: '21h30', slug: 'mancha-verde', nome: 'Mancha Verde', grupo: 'acesso1' },
    { id: '2027-01-08-3', data: '2027-01-08', dia: 'Sexta-feira', horario: '22h30', slug: 'primeira-da-cidade-lider', nome: 'Primeira da Cidade Líder', grupo: 'acesso2' },

    { id: '2027-01-09-1', data: '2027-01-09', dia: 'Sábado', horario: '17h30', slug: 'dom-bosco-de-itaquera', nome: 'Dom Bosco de Itaquera', grupo: 'acesso1' },
    { id: '2027-01-09-2', data: '2027-01-09', dia: 'Sábado', horario: '18h35', slug: 'colorado-do-bras', nome: 'Colorado do Brás', grupo: 'especial' },
    { id: '2027-01-09-3', data: '2027-01-09', dia: 'Sábado', horario: '19h40', slug: 'imperio-de-casa-verde', nome: 'Império de Casa Verde', grupo: 'especial' },
    { id: '2027-01-09-4', data: '2027-01-09', dia: 'Sábado', horario: '20h45', slug: 'mocidade-alegre', nome: 'Mocidade Alegre', grupo: 'especial' },
    { id: '2027-01-09-5', data: '2027-01-09', dia: 'Sábado', horario: '21h50', slug: 'gavioes-da-fiel', nome: 'Gaviões da Fiel', grupo: 'especial' },
    { id: '2027-01-09-6', data: '2027-01-09', dia: 'Sábado', horario: '22h55', slug: 'barroca-zona-sul', nome: 'Barroca Zona Sul', grupo: 'especial' },
    { id: '2027-01-09-7', data: '2027-01-09', dia: 'Sábado', horario: '00h00', slug: 'rosas-de-ouro', nome: 'Rosas de Ouro', grupo: 'acesso1' },

    { id: '2027-01-10-1', data: '2027-01-10', dia: 'Domingo', horario: '17h30', slug: 'aguia-de-ouro', nome: 'Águia de Ouro', grupo: 'acesso1' },
    { id: '2027-01-10-2', data: '2027-01-10', dia: 'Domingo', horario: '18h35', slug: 'academicos-do-tucuruvi', nome: 'Acadêmicos do Tucuruvi', grupo: 'especial' },
    { id: '2027-01-10-3', data: '2027-01-10', dia: 'Domingo', horario: '19h40', slug: 'vai-vai', nome: 'Vai-Vai', grupo: 'especial' },
    { id: '2027-01-10-4', data: '2027-01-10', dia: 'Domingo', horario: '20h45', slug: 'independente-tricolor', nome: 'Independente Tricolor', grupo: 'acesso1' },
    { id: '2027-01-10-5', data: '2027-01-10', dia: 'Domingo', horario: '21h45', slug: 'camisa-12', nome: 'Camisa 12', grupo: 'acesso2' },

    { id: '2027-01-15-1', data: '2027-01-15', dia: 'Sexta-feira', horario: '20h30', slug: 'torcida-jovem', nome: 'Torcida Jovem', grupo: 'acesso2' },
    { id: '2027-01-15-2', data: '2027-01-15', dia: 'Sexta-feira', horario: '21h30', slug: 'x9-paulistana', nome: 'X-9 Paulistana', grupo: 'acesso1' },
    { id: '2027-01-15-3', data: '2027-01-15', dia: 'Sexta-feira', horario: '22h30', slug: 'imperador-do-ipiranga', nome: 'Imperador do Ipiranga', grupo: 'acesso2' },

    { id: '2027-01-16-1', data: '2027-01-16', dia: 'Sábado', horario: '17h30', slug: 'unidos-de-vila-maria', nome: 'Unidos de Vila Maria', grupo: 'acesso1' },
    { id: '2027-01-16-2', data: '2027-01-16', dia: 'Sábado', horario: '18h30', slug: 'independente-tricolor', nome: 'Independente Tricolor', grupo: 'acesso1' },
    { id: '2027-01-16-3', data: '2027-01-16', dia: 'Sábado', horario: '19h40', slug: 'mancha-verde', nome: 'Mancha Verde', grupo: 'acesso1' },
    { id: '2027-01-16-4', data: '2027-01-16', dia: 'Sábado', horario: '20h45', slug: 'estrela-do-terceiro-milenio', nome: 'Estrela do Terceiro Milênio', grupo: 'especial' },
    { id: '2027-01-16-5', data: '2027-01-16', dia: 'Sábado', horario: '21h50', slug: 'tom-maior', nome: 'Tom Maior', grupo: 'especial' },
    { id: '2027-01-16-6', data: '2027-01-16', dia: 'Sábado', horario: '22h55', slug: 'rosas-de-ouro', nome: 'Rosas de Ouro', grupo: 'acesso1' },
    { id: '2027-01-16-7', data: '2027-01-16', dia: 'Sábado', horario: '00h00', slug: 'camisa-verde-e-branco', nome: 'Camisa Verde e Branco', grupo: 'especial' },

    { id: '2027-01-17-1', data: '2027-01-17', dia: 'Domingo', horario: '17h30', slug: 'perola-negra', nome: 'Pérola Negra', grupo: 'especial' },
    { id: '2027-01-17-2', data: '2027-01-17', dia: 'Domingo', horario: '18h35', slug: 'academicos-do-tatuape', nome: 'Acadêmicos do Tatuapé', grupo: 'especial' },
    { id: '2027-01-17-3', data: '2027-01-17', dia: 'Domingo', horario: '19h40', slug: 'dragoes-da-real', nome: 'Dragões da Real', grupo: 'especial' },
    { id: '2027-01-17-4', data: '2027-01-17', dia: 'Domingo', horario: '20h45', slug: 'mocidade-unida-da-mooca', nome: 'Mocidade Unida da Mooca', grupo: 'especial' },
    { id: '2027-01-17-5', data: '2027-01-17', dia: 'Domingo', horario: '21h50', slug: 'morro-da-casa-verde', nome: 'Morro da Casa Verde', grupo: 'acesso1' },

    { id: '2027-01-22-1', data: '2027-01-22', dia: 'Sexta-feira', horario: '20h30', slug: 'dom-bosco-de-itaquera', nome: 'Dom Bosco de Itaquera', grupo: 'acesso1' },
    { id: '2027-01-22-2', data: '2027-01-22', dia: 'Sexta-feira', horario: '21h30', slug: 'vai-vai', nome: 'Vai-Vai', grupo: 'especial' },
    { id: '2027-01-22-3', data: '2027-01-22', dia: 'Sexta-feira', horario: '22h35', slug: 'camisa-verde-e-branco', nome: 'Camisa Verde e Branco', grupo: 'especial' },

    { id: '2027-01-23-1', data: '2027-01-23', dia: 'Sábado', horario: '17h30', slug: 'aguia-de-ouro', nome: 'Águia de Ouro', grupo: 'acesso1' },
    { id: '2027-01-23-2', data: '2027-01-23', dia: 'Sábado', horario: '18h35', slug: 'academicos-do-tucuruvi', nome: 'Acadêmicos do Tucuruvi', grupo: 'especial' },
    { id: '2027-01-23-3', data: '2027-01-23', dia: 'Sábado', horario: '19h40', slug: 'imperio-de-casa-verde', nome: 'Império de Casa Verde', grupo: 'especial' },
    { id: '2027-01-23-4', data: '2027-01-23', dia: 'Sábado', horario: '20h45', slug: 'mocidade-alegre', nome: 'Mocidade Alegre', grupo: 'especial' },
    { id: '2027-01-23-5', data: '2027-01-23', dia: 'Sábado', horario: '21h50', slug: 'gavioes-da-fiel', nome: 'Gaviões da Fiel', grupo: 'especial' },
    { id: '2027-01-23-6', data: '2027-01-23', dia: 'Sábado', horario: '22h55', slug: 'barroca-zona-sul', nome: 'Barroca Zona Sul', grupo: 'especial' },
    { id: '2027-01-23-7', data: '2027-01-23', dia: 'Sábado', horario: '00h00', slug: 'mocidade-unida-da-mooca', nome: 'Mocidade Unida da Mooca', grupo: 'especial' },

    { id: '2027-01-24-1', data: '2027-01-24', dia: 'Domingo', horario: '17h30', slug: 'colorado-do-bras', nome: 'Colorado do Brás', grupo: 'especial' },
    { id: '2027-01-24-2', data: '2027-01-24', dia: 'Domingo', horario: '18h35', slug: 'academicos-do-tatuape', nome: 'Acadêmicos do Tatuapé', grupo: 'especial' },
    { id: '2027-01-24-3', data: '2027-01-24', dia: 'Domingo', horario: '19h40', slug: 'dragoes-da-real', nome: 'Dragões da Real', grupo: 'especial' },
    { id: '2027-01-24-4', data: '2027-01-24', dia: 'Domingo', horario: '20h45', slug: 'tom-maior', nome: 'Tom Maior', grupo: 'especial' },
    { id: '2027-01-24-5', data: '2027-01-24', dia: 'Domingo', horario: '21h50', slug: 'estrela-do-terceiro-milenio', nome: 'Estrela do Terceiro Milênio', grupo: 'especial' },
  ];

  const DEFAULT_ORDER = ['harmonia', 'bateria', 'enredo', 'samba-enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'];

  const RAW_SCHOOLS = [
    // ==================== GRUPO ESPECIAL (14) ====================
    {
      slug: 'mocidade-alegre',
      nome: 'Mocidade Alegre',
      sigla: 'MOC',
      grupo: 'especial',
      cores: ['#dc2626', '#16a34a'],
      carnavalesco: 'Caio Araújo (com enredista Leonardo Antan)',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 3,
      enredo: 'Sete Anos de Mar, Sete Léguas de Encanto: A Nau que venceu o Diabo sob a benção do sagrado manto',
      explicacaoEnredo: 'Homenageia o centenário de Ariano Suassuna e o Movimento Armorial, levando ao Anhembi a lenda da Nau Catarineta: embarcação perdida em alto-mar que vence a tentação do diabo pela fé e pela proteção de Nossa Senhora.',
      sinopseOficial: {
        divulgada: true,
        fonteNome: 'Site Oficial da Mocidade Alegre',
        url: 'https://www.mocidadealegre.com.br/',
        topicos: [
          'A Odisseia da Nau Catarineta: inspirada no romance tradicional enraizado no Nordeste, narra a saga de uma embarcação à deriva por sete anos e um dia, enfrentando fome, tempestades e desespero.',
          'O Embate entre o Sagrado e o Profano: em alto-mar, o capitão e a tripulação enfrentam a tentação do diabo, que exige a alma do comandante em troca de terra e ouro; a salvação vem pela intervenção de um anjo e de Nossa Senhora.',
          'Estética Armorial: inspirada em Ariano Suassuna e Antônio Nóbrega, mistura cheganças, fandangos e marujadas para exaltar a riqueza cultural nordestina além dos estereótipos da seca.',
        ],
      },
      resumoIA: 'Escola com base técnica muito consolidada nos quesitos de chão (Mestre Sombra na Ritmo Puro, Igor Sorriso no carro de som e comunidade forte). Nos ensaios técnicos de 09/01 e 23/01, o foco é validar o rendimento do samba na pista e o entrosamento do 1º casal.',
      site: 'https://mocidadealegre.com.br',
      wiki: 'Mocidade_Alegre',
      ordemDestaque: ['bateria', 'harmonia', 'enredo', 'mestre-sala-porta-bandeira', 'evolucao', 'samba-enredo', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        enredo: {
          status: 'fontes',
          fontesTexto: 'Assinado pelo carnavalesco Caio Araújo em parceria com o enredista Leonardo Antan. Aposta de forma inédita na trajetória da Mocidade Alegre no imaginário nordestino, na literatura de cordel, na estética armorial (Ariano Suassuna e Antônio Nóbrega) e nas manifestações populares ligadas ao mar (fandango, marujada e chegança).',
          blocos: [
            {
              titulo: 'Estrutura narrativa (5 blocos do desfile)',
              itens: [
                '1. A Partida e o Céu de Cordel: introduz a contação de histórias unindo o firmamento estrelado em cordel ao início da viagem da Nau Catarineta.',
                '2. O Oceano de Tormentas e a Provação: retrata os sete anos e um dia à deriva, a fome extrema e o desespero no convés.',
                '3. O Confronto com o Tinhoso: setor de maior carga dramática, focado no embate com o diabo (o gajeiro virado no cão) e o grito de fé ("Vade retro, Satanás!").',
                '4. A Redenção sob o Manto Sagrado: a virada espiritual com a luz e proteção de Nossa Senhora da Guia conduzindo a nau em segurança.',
                '5. O Cais da Festa e a Cultura Popular: desembarque festivo celebrando autos populares, estética armorial, fandango, marujada e chegança.',
              ],
            },
          ],
          motivoDestaque: 'Narrativa linear e popular (odisseia, tentação, salvação e festa), o que favorece diretamente o critério de clareza e encadeamento lógico exigido pelo Manual do Julgador.',
          fontesQuesito: [
            { nome: 'Site Oficial Mocidade Alegre (Sinopse)', url: 'https://www.mocidadealegre.com.br/' },
            { nome: 'Carnavalesco (Matéria do Enredo)', url: 'https://www.carnavalesco.com.br/' },
            { nome: 'SRzd Carnaval SP', url: 'https://www.srzd.com/carnaval/sao-paulo/' },
          ],
        },
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Gui Cruz, Nikimba, Imperial, Rodrigo Minuetto, Rodolfo Minuetto, Portuga, Ratinho, Darlan, Reinaldo, Luciano, Rapha Moreira, Ayr Júnior, Mala, Fal, Rafa Cria, Jorge Diego, Mario Presida, Marçal, Thiaguinho, Willian Tadeu e Vitor Gabriel. Intérprete oficial: Igor Sorriso.',
          letra: `Se acomode, que agora eu vou contar\nUma história de bravura pelo mar\nUm lindo céu, cordel de estrelas a guiar\nNum oceano de tormentas\nNa Catarineta, foi preciso navegar\nPor sete anos e um dia\nFome doía, aperreava\nO marinheiro veio sobre as velas\nAvistou as terras, pura tentação\nE no convés, tanto desespero\nEra o gajeiro virado no cão\n\n(Mas eu digo que sai)\nSai pra lá! Se tu queres minha alma, não levarás!\nO capitão deu de cara com o Tinhoso\nFoi aquele alvoroço... Vade Retro Satanás!!\n(Sai, sai, sai, sai)\n\nNossa Senhora da Guia\nSeu manto alumia\nE ampara essa gente\nClareia a redenção\nDe um anjo, a proteção\nA flutuar... pra encontrar...\nUm novo cais, desembarcar\nE a história se fez poesia\nDe gente arretada que faz cantoria:\n\nCanta forte marinheiro, não deixa o barco virar\nDança meu povo festeiro, na chegança à beira-mar\nA maré me levou... marejou\nSeu olhar, na areia, me encontrou\nSó por você, cruzei mares de saudade\nMeu porto seguro é a minha Mocidade`,
          motivoDestaque: 'Letra narrativa fiel aos 5 blocos do enredo, com refrão do meio explosivo ("Vade Retro Satanás!!") e refrão principal melódico de forte adesão de arquibancada.',
          fontesQuesito: [
            { nome: 'Sambarío (Letra Oficial)', url: 'https://www.sambariocarnaval.com/' },
            { nome: 'SRzd (Samba Campeão 2027)', url: 'https://www.srzd.com/carnaval/sao-paulo/' },
          ],
        },
        bateria: {
          status: 'fontes',
          fontesTexto: 'Mestre Sombra segue no comando da bateria "Ritmo Puro" para o Carnaval 2027, mantendo uma das direções musicais mais longevas e regulares da Liga-SP.',
          motivoDestaque: 'Pela continuidade de Mestre Sombra e da Ritmo Puro, a bateria é um dos pilares da escola. Nos ensaios técnicos (09/01 e 23/01), observe a entrada/saída do recuo e as bossas para a cadência nordestina do samba.',
          fontesQuesito: [
            { nome: 'Liga-SP Oficial', url: 'https://ligasp.com.br' },
            { nome: 'Carnavalesco (Equipe 2027)', url: 'https://www.carnavalesco.com.br/' },
          ],
        },
        'mestre-sala-porta-bandeira': {
          status: 'fontes',
          fontesTexto: 'Primeiro casal formado por Emerson Ramires (que retornou ao posto principal) e Graci Araújo conduzindo o pavilhão vermelho e verde em 2027.',
          motivoDestaque: 'Retorno de Emerson Ramires ao lado de Graci Araújo reforça o quesito. Nos ensaios técnicos, observar o entrosamento dos giros contra o vento do Anhembi e o tempo de apresentação nas cabines.',
          fontesQuesito: [
            { nome: 'Carnavalesco (1º Casal 2027)', url: 'https://www.carnavalesco.com.br/' },
          ],
        },
        'comissao-de-frente': {
          status: 'fontes',
          fontesTexto: 'Coreografada por Jhean Allex. Coreografia, elenco e figurinos oficiais são mantidos em sigilo até o desfile de 06/02.',
          motivoDestaque: 'A estética armorial e o embate entre o sagrado e o profano na Nau Catarineta dão material teatral forte para Jhean Allex.',
          fontesQuesito: [
            { nome: 'Carnavalesco (Equipe 2027)', url: 'https://www.carnavalesco.com.br/' },
          ],
        },
      },
    },
    {
      slug: 'dragoes-da-real',
      nome: 'Dragões da Real',
      sigla: 'DRG',
      grupo: 'especial',
      cores: ['#dc2626', '#111827'],
      carnavalesco: 'Jorge Freitas',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 4,
      enredo: 'Sob As Bençãos de Xangô a Coroação do Príncipe Reinaldo',
      explicacaoEnredo: 'Homenageia Reinaldo Gonçalves Zacaria (1954-2019), o Príncipe do Pagode, mesclando sua trajetória musical no samba de raiz e romântico com a ancestralidade e a proteção de Xangô.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'A presença de Jorge Freitas coloca atenção especial nos quesitos plásticos no dia do desfile (Alegoria e Fantasia). Antes disso, os ensaios técnicos de 17/01 e 24/01 servirão para medir Harmonia e Evolução.',
      site: 'https://escoladesambadragoes.com.br',
      wiki: 'Drag%C3%B5es_da_Real',
      ordemDestaque: ['enredo', 'samba-enredo', 'alegoria', 'fantasia', 'harmonia', 'bateria', 'evolucao', 'comissao-de-frente', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        enredo: {
          status: 'fontes',
          fontesTexto: 'Projeto assinado por Jorge Freitas em tributo a Reinaldo Gonçalves Zacaria (1954-2019), o Príncipe do Pagode, celebrando seus trajes de terno e chapéu, sua voz marcante e sua ligação espiritual com Xangô.',
          motivoDestaque: 'Homenagem biográfica a um ícone do samba paulistano gera identificação imediata com o público e facilita a leitura dos setores no Anhembi.',
          fontesQuesito: [
            { nome: 'CNN Brasil (Enredos SP 2027)', url: 'https://www.cnnbrasil.com.br/' },
            { nome: 'Liga-SP Oficial', url: 'https://ligasp.com.br' },
          ],
        },
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Pedroca, Chanel Rigolon, Ailson Picanço, Daniel e Wagner Forte. Intérprete oficial: Emerson Dias.',
          letra: `Vem que o samba começou agora\nBatucada que vem lá de Angola\nNo balanço do trem, eu vou viajar (oi)\nAbre a roda, Dragões mandou me chamar!\n\nAxé, Odoyá!\nLave toda a avenida\nMinha escola vai passar na Barra Funda\nGuiei meu destino, clareia...\nSanta Luzia, meu caminho em noite de lua cheia\nPedi ao céu e me fiz sonhador\nEnvolvido no batuque de terreiro\nDefumo, erva de cheiro, pra saudar meu protetor\nSou de arerê, boto pra quebrar\nIsso é escola de samba, quero ver sambar!\nSou de arerê, pode acreditar\nEcoou o tambor no ilê de Orixá!\n\nRemexe no balaio da morena\nDeusa pequena, na linda Itapuã\nUm retrato cantado da vida\nÉ festa de bamba até de manhã\nAcendi vela ao grande rei nagô\nKaô... kaô... Kabecilê, Xangô!\n\nMais um verso em forma de amor\nEncontrei o meu lugar:\nSão Paulo me fez príncipe no palco\nPrazer, me chamo Reinaldo!\nVoltei pra cantar de novo,\nCoroado nos braços do povo`,
          motivoDestaque: 'Letra emocionante que amarra a fé em Xangô aos clássicos e à história de Reinaldo em São Paulo, cantada por Emerson Dias.',
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'Site Oficial Dragões da Real', url: 'https://escoladesambadragoes.com.br' },
          ],
        },
      },
    },
    {
      slug: 'academicos-do-tatuape',
      nome: 'Acadêmicos do Tatuapé',
      sigla: 'TAT',
      grupo: 'especial',
      cores: ['#2563eb', '#f8fafc'],
      carnavalesco: 'Wagner Santos',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 5,
      enredo: 'Congo Kinshasa: O Coração da África, a Herança Viva de um Povo que Resiste ao Tempo',
      explicacaoEnredo: 'Homenageia a República Democrática do Congo, destacando sua biodiversidade, musicalidade, realeza ancestral e resistência cultural.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Enredo afro de forte apelo rítmico e cromático sob assinatura de Wagner Santos. Acompanhar nos ensaios de 17/01 e 24/01 a resposta da bateria e do canto da comunidade.',
      site: 'https://academicosdotatuape.com.br',
      wiki: 'Acad%C3%AAmicos_do_Tatuap%C3%A9',
      ordemDestaque: ['bateria', 'harmonia', 'samba-enredo', 'enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'fantasia', 'alegoria', 'comissao-de-frente'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Márcio André, Thiago Morganti, Thiago Meiners, Claudio Mattos, Schumacher, Wilson Mineiro, Herval Neto, André Valencio, Vitor Roblanco, Aranha Wilpz, JP Orlow e Rafael Tubino.',
          letra: `Antes do dia nascer, Zambi estava por lá\nNo ventre da terra, o baobá\nZambiapungo na linha de Kanda\nManicongo o saber de Nganga\nCoração da África\nLivre e guiado por Dikenga\nUm reino de memórias ancestrais\nQue traz a luta pela liberdade\nForja a sua identidade\nDas belezas e riquezas naturais\n\nLegado marcado em cor... Kinshasa\nHerança vestida na alma... Kuba Kaubé\nNa rumba a energia do tambor\nBakongo revela o seu valor\n\nCongo, o teu axé me batizou\nMesma luta, mesma dor... vibra a ancestralidade\nAmor que transcende o sagrado\nNa congada e no reisado, africanidade\nKikongo, em cada preto do meu Tatuapé\nCorre o sangue Ngolo que deixou\nO tempero com mais sabor\nE o atabaque chamou\n\nSão Benedito e Mãe Senhora\nDe Aruanda, Vó Maria e Pai João\nQuem risca a pemba no terreiro de umbanda\nAcredita na escola da emoção\n\nCongo ê, Congo ê, congodiça saravá\nÊ Congo ê... pra canjira começar\nTem batuque na macaia e na mironga\nEu sou Tatuapé... kizomba`,
          fontesQuesito: [
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
            { nome: 'Letras.mus.br', url: 'https://www.letras.mus.br/' },
          ],
        },
      },
    },
    {
      slug: 'gavioes-da-fiel',
      nome: 'Gaviões da Fiel',
      sigla: 'GAV',
      grupo: 'especial',
      cores: ['#18181b', '#f8fafc'],
      carnavalesco: 'Rayner Pereira e Julio Poloni',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 2,
      enredo: 'É Noite de Gira na Casa de Ogum',
      explicacaoEnredo: 'Um cortejo de fé, proteção e coragem dedicado a Ogum, celebrando os caminhos abertos, o ferro e a espiritualidade das giras.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'A escola mantém a linha de enredos afro-religiosos com enorme força de arquibancada. Nos ensaios de 09/01 e 23/01, Harmonia e Bateria tendem a ser os grandes destaques.',
      site: 'https://gavioes.com.br',
      wiki: 'Gavi%C3%B5es_da_Fiel',
      ordemDestaque: ['harmonia', 'bateria', 'samba-enredo', 'enredo', 'evolucao', 'comissao-de-frente', 'mestre-sala-porta-bandeira', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Grandão, José Rifai, Luciano Costa, Sukata, Fadico, Marcelo Paschoal, JB, Gabriel Lima, Alex Biro Morganti, Oliveira, Neck, Andrezinho, Cláudio Russo, Chico Poeta e Luiz Antônio Simas.',
          letra: `Abre o terreiro, põe marafo na porteira\nDefuma a casa inteira, que é noite de xirê\nPode acender o candeeiro\nChama baiano, boiadeiro e a falange da Jurema\nAbre a roda, o povo do axé chegou\nNo chão que o galo canta tem morador\nSindorerê! Nessa terra de caboclo\nPreto velho mandingueiro vem benzer esse congá\nSindorerê! Invoca toda marujada\nUm "bando de macumbeiro" vai incorporar\n\nCorre gira! Tranca-Rua, Exu Marabô\nMeia-Noite, Sete Capas e Exu Caveira\nSeu Zé Pilintra já deixou o seu recado:\nÉ melhor andar sozinho do que mal acompanhado\nÉ Mulambo, Rosa Branca, Padilha\nSete Saias, Navalha e Dona Menina\nToda mulher é flor da encruzilhada\nQuero ver "pombogirar" no raiar da madrugada\n\nAs sete linhas vão baixar\nNo Bom Retiro, jacutá\nOxalá, candeia\nAtotô, Saluba ê! Okê arô, Kabecilê!\nOyá, Oxum, Mamãe Sereia...\n\nLá na ponta da espada está minha fé\nGuerreiro de Jorge, sou filho de Ogum\nProtegido do major dos orixás\nHoje vibra o toque do adarrum\nNo axé dos ancestrais\n\nA umbanda clareou, foi mandinga e oração\nCai por terra o inimigo que mexer com Gavião\nÔ saravá! É a casa de Ogum arrastando multidões\nÔ saravá, saravá! Deixa a gira girar que chegou Gaviões`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'imperio-de-casa-verde',
      nome: 'Império de Casa Verde',
      sigla: 'ICV',
      grupo: 'especial',
      cores: ['#2563eb', '#f8fafc'],
      carnavalesco: 'Fábio Ricardo',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 1,
      enredo: 'Sob o céu do interior, brilha o sonho caipira: Jaguariúna, a capital country do Brasil',
      explicacaoEnredo: 'Retrata a cultura sertaneja e interiorana paulista, celebrando Jaguariúna, suas tradições equestres, música e desenvolvimento.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Abre a noite de sábado (06/02). Tradicionalmente forte em Bateria e grandiosidade alegórica com Fábio Ricardo; observar nos ensaios de 09/01 e 23/01 o ritmo de abertura de pista.',
      site: 'https://imperiodecasaverde.com.br',
      wiki: 'Imp%C3%A9rio_de_Casa_Verde',
      ordemDestaque: ['bateria', 'alegoria', 'fantasia', 'harmonia', 'enredo', 'evolucao', 'samba-enredo', 'comissao-de-frente', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: André Diniz, Arlindinho, Darlan, Evandro Bocão e Fabiano Sorriso.',
          letra: `Conta o rio que, nas águas cintilantes,\nA história de uma gente,\nSeu destino, seu amor\nA sinfonia e a margem verdejante,\nNo murmúrio imponente,\nInfinito feito flor,\nQue parece tombar e no mundo se vai,\nNa dança dos temporais... e dos milharais,\nAo florescer do café, no bico do sabiá,\nNo alvorecer do perfume mais ameno,\nAconchega o sereno\nPra noite se levantar\n\nÉ o Império da onça preta linda,\nQue mistério traz essa preta linda,\nAprumada e atraente!\nEncantada feito bruma,\nProtegeu e arrepiou... Jaguariúna,\nProtegeu e arrepiou... Jaguariúna!\n\nSobe poeira, o tropeiro ajeita o gibão\nA lida se alinha nas linhas da estação\nO aperto do casal mais abusado\nEm meio à multidão\nFogueira pra saudar cavalaria\nFé antoniana, caipira cantoria\nSinos conversando com as águas... de Santa Maria\nQuadrilhas sacolejam bandeirinhas\nCerteza que a vida vale a pena!\nO povo explodindo em euforia, delírio na arena\nSonho de menino, memória do peão\nO peito apertado, o brilho no olhar\nVou lutando pra ser campeão\nE alcançar o primeiro lugar (bis)\n\nTem festa no rodeio, cavaco e viola, sanfona, pandeiro,\nBatuqueiro, versador\nA onça e o tigre apaixonados\nÉ bailão imperiano, samba no interior`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'estrela-do-terceiro-milenio',
      nome: 'Estrela do Terceiro Milênio',
      sigla: 'ETM',
      grupo: 'especial',
      cores: ['#2563eb', '#facc15'],
      carnavalesco: 'Paulo Barros',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 5,
      enredo: 'Incrível, Fantástico, Extraordinário',
      explicacaoEnredo: 'Uma viagem teatral pelo universo do extraordinário, das grandes invenções, ilusões e feitos que desafiam a imaginação humana.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'A chegada de Paulo Barros concentra a maior expectativa nos quesitos visuais e cênicos (Alegoria e Comissão de Frente), que só serão revelados na noite do desfile (06/02).',
      wiki: 'Estrela_do_Terceiro_Mil%C3%AAnio',
      ordemDestaque: ['alegoria', 'comissao-de-frente', 'fantasia', 'enredo', 'harmonia', 'bateria', 'evolucao', 'samba-enredo', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Jorge do Milênio, Rafa Cria, Ayr Júnior, Rapha Moreira, Willian Tadeu, Mário Presidente, André Ricardo, Rubens Gordinho, Rodolfo Minuetto e Rodrigo Minuetto.',
          letra: `Minha coruja, em teus olhos posso ver\nO impossível se torna real\nEm seu devaneio, o sonho desperta\nE o alerta atravessa o portal\nVem revelar o canto sedutor da falsidade\nE as sombras que confundem a razão\nPra nunca perder a cabeça\nNo labirinto da incerteza\nHá cura pro veneno da ambição\nO abraço ameaça, a vida anuncia\nSem o encanto não existe poesia\n\nAinda há luz, vou resistir,\nA imaginação é genial\nEm asas de sol, eu posso sentir\nE sei que o bem vencerá no final!\n\nMe ensina a caminhar na diferença\nA resistência que protege o amanhã\nPreservar a existência,\nSabedoria é guardiã\nPor isso, pegue um pouco de magia\nMisture à fantasia pra reencantar\nCurar a dor, salvar a humanidade\nRenascer e transformar\n\nÉ incrível voar com você!\nSó quem é Milênio consegue entender\nFantástico, extraordinário é sonhar\nA nossa Estrela vai brilhar!`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'vai-vai',
      nome: 'Vai-Vai',
      sigla: 'VV',
      grupo: 'especial',
      cores: ['#111827', '#f8fafc'],
      carnavalesco: 'Alexandre Louzada e Victor Santos',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 2,
      enredo: '3 Obás de Xangô: A Mãe Bahia em Cantos, Cores e Memórias',
      explicacaoEnredo: 'Homenageia Dorival Caymmi, Carybé e Jorge Amado (os três Obás de Xangô do Ilê Axé Opô Afonjá) e as grandes matriarcas do candomblé baiano, conectando Salvador ao Quilombo Urbano do Bixiga.',
      sinopseOficial: {
        divulgada: true,
        fonteNome: 'Mundo Negro (Matéria Completa)',
        url: 'https://mundonegro.inf.br/maes-de-santo-que-criaram-obas-de-xango-guiam-enredo-do-vai-vai/',
        topicos: [
          'Os 3 Obás de Xangô: Dorival Caymmi (música), Carybé (artes plásticas) e Jorge Amado (literatura), guardiões espirituais no terreiro Ilê Axé Opô Afonjá.',
          'As Matriarcas do Candomblé: destaque para Mãe Aninha (fundadora do terreiro), Mãe Senhora, Mãe Stella de Oxóssi e Mãe Menininha do Gantois.',
          'Terreiro Simbólico: paralelo direto entre o Quilombo de Palmares, o Ilê Axé Opô Afonjá e o Quilombo Urbano do Bixiga.',
        ],
      },
      resumoIA: 'Enredo clássico e de fácil identificação cultural. Nos ensaios técnicos de 10/01 e 22/01, acompanhar o canto da comunidade do Bixiga e a Pegada de Macaco.',
      site: 'https://vaivai.com.br',
      wiki: 'Vai-Vai',
      ordemDestaque: ['enredo', 'samba-enredo', 'harmonia', 'bateria', 'mestre-sala-porta-bandeira', 'evolucao', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        enredo: {
          status: 'fontes',
          fontesTexto: 'Assinado por Alexandre Louzada e Victor Santos. Inspirado no documentário homônimo e na ligação com o candomblé, celebra Dorival Caymmi, Carybé e Jorge Amado junto às matriarcas Mãe Aninha, Mãe Senhora, Mãe Stella de Oxóssi e Mãe Menininha do Gantois, conceituando o desfile como um terreiro simbólico que liga a Bahia ao Bixiga.',
          blocos: [
            {
              titulo: 'Divisão dos 4 setores do desfile',
              itens: [
                'Setor 1 (Abertura): "São Três Obás de Xangô Sentados Ao Lado Do Trono De Mãe Stella de Oxóssi no Ilê Axé Opô Afonjá". A chegada da energia de Oyó à Barroquinha e a fundação do Opô Afonjá.',
                'Setor 2: "A Realeza que Vem do Mar". Dedicado a Dorival Caymmi, associando sua obra musical, o balanço do mar e os pescadores a Iemanjá.',
                'Setor 3: "Caminhos e Movimentos, as Cores". Focado no artista plástico Carybé e seus pincéis de luz que eternizaram os ritos de matriz africana na Bahia.',
                'Setor 4 (Encerramento): "A Palavra que Eterniza". Consagrado a Jorge Amado, ao sincretismo, ao Pelourinho e à união da memória baiana com o Bixiga.',
              ],
            },
          ],
          fontesQuesito: [
            { nome: 'Mundo Negro (Matéria da Sinopse)', url: 'https://mundonegro.inf.br/maes-de-santo-que-criaram-obas-de-xango-guiam-enredo-do-vai-vai/' },
            { nome: 'SRzd (Enredo Vai-Vai 2027)', url: 'https://srzd.com/blog/carnaval/sao-paulo/vai-vai-tera-os-3-obas-de-xango-como-enredo-diz-jornalista/' },
          ],
        },
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Samba campeão de 2027 composto por Naio Denay, Francis Gabriel, Anderson Neguinho e Danilo Alves.',
          letra: `Obá kaô, kabecilê!\nMeu pavilhão tem axé, brilha coroa de rei\nQuilombo Saracura, fogo de Xangô\nBelavistano de fé, baianidade nagô\nAlô Bahia de São Salvador! (bis)\n\nAlafiou!... Realezas nas águas do tempo\nO mar de dendê guardou\nResistência pro renascimento\nCéu trovejou, Edun-ará\nSenhoras mãos assentaram neste chão\nO reino de Oyó criou raiz\nDestino traçado no mar que se abriu\nObás coroados, a consagração\nOxe! Justiça é lei\nNa arte, sagrada missão\n\nÔ ora yê yê ô, odoya Yemanjá\nVai o jangadeiro no balanço desse mar\nMorena Marina do arauto cantador\nMestre cancioneiro, alujá do meu tambor (bis)\n\nUm pincel de luz retratando tradições\nCores e paixões, ritos de magia\nEncarnado verbo amado é milagre em poesia\nQuem provou cravo e canela viu que tem sabor\nQuem sobe a ladeira do Pelô\nTem a mais bela vista do lugar pra sambar\n\nO meu Vai-Vai é coração, amor e paz\nReligião, é algo mais, razão do meu viver\n(Eu sou Bixiga até morrer)`,
          fontesQuesito: [
            { nome: 'YouTube (Samba Oficial Vai-Vai 2027)', url: 'https://www.youtube.com/watch?v=KV21C_5XCKI' },
            { nome: 'Letras.mus.br (Letra e Significado)', url: 'https://www.letras.mus.br/vai-vai-sp/samba-enredo-2027-3-obas-de-xango-a-mae-bahia-em-cantos-cores-e-memorias/significado.html' },
          ],
        },
      },
    },
    {
      slug: 'academicos-do-tucuruvi',
      nome: 'Acadêmicos do Tucuruvi',
      sigla: 'TUC',
      grupo: 'especial',
      cores: ['#2563eb', '#facc15'],
      carnavalesco: 'Nicolas Gonçalves',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 7,
      enredo: 'Ogbódirin, Ògbóni',
      explicacaoEnredo: 'Mergulha na ancestralidade iorubá e na sociedade Ogboni, exaltando a sabedoria dos anciãos, a terra sagrada e o equilíbrio cósmico.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Fecha o Grupo Especial no sábado (06/02) com proposta autoral de Nicolas Gonçalves. Ensaios em 10/01 e 23/01 serão chave para validar o canto e o tempo de pista.',
      wiki: 'Acad%C3%AAmicos_do_Tucuruvi',
      ordemDestaque: ['enredo', 'bateria', 'harmonia', 'evolucao', 'samba-enredo', 'fantasia', 'alegoria', 'comissao-de-frente', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Thiago Meiners, Thiago Morganti, Cláudio Mattos, Sukata, Wilson Mineiro, André Valencio, Ítalo Pires, André Aranha, Serjão Português, Thiago Piccirillo, Don Souza, Daniel e Rafael Tubino.',
          letra: `Vai começar o Oriki (bis)\nOri o apere o... Ori yeye o\nIlê, vou me banhar na tua luz\nA paz que move a vida em teu ventre\nQue nos acolha, nos proteja na cabaça\nE a tristeza se desfaça, seja fruto e semente\nSe moldou a dinastia Ilê-Ifé iorubá\nContam que o rei Obatalá\nEnfrentou Oduduwá, quanto sangue derramou\nNa floresta os oprimidos resistiram\nOnde a cura foi abrigo, saber e fundamento\nClamora o Orunmilá\nE do búzio de Ifá\nEdan é quem comanda o juramento\n\nÉ culto a Orô, evoca Ajabô, Awô Orixá\nNo roncar do Agbá pra afastar todo mal (bis)\nÉ madrugada, é noite de luar...\nSegredos do antigo ritual\n\nO saber foi o preceito que ficou\nA verdade é luz dourada a clarear\nÉ o equilíbrio desejado que reinou\nBonança pro futuro que virá\nOrayêyê ô, mamãe do ouro é Oxum\nOgunhê ô, senhor do ferro é Ogum\nQue o tridente de Exu faça o caminho alafiar\nPra falange do Orun me abençoar\n\nEsse chão é meu Ayê, o meu samba tem poder\nToda areia, todo céu, todo mar traz minha fé (bis)\nA mensagem de Ògbóni para o mundo entender\nOgbódìrin Tucuruvi... axé!`,
          fontesQuesito: [
            { nome: 'Sambarío (Letra Oficial)', url: 'https://www.sambariocarnaval.com/' },
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
          ],
        },
      },
    },
    {
      slug: 'tom-maior',
      nome: 'Tom Maior',
      sigla: 'TOM',
      grupo: 'especial',
      cores: ['#dc2626', '#facc15'],
      carnavalesco: 'Flávio Campello',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 4,
      enredo: 'Eu Sou o Pão da Vida',
      explicacaoEnredo: 'Aborda a história simbólica, sagrada e social do pão na humanidade: do alimento ancestral à partilha, fé e trabalho.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Desfila em posição nobre no sábado (4ª escola). Acompanhar nos ensaios de 16/01 e 24/01 a resposta da comunidade ao samba e a fluidez de evolução.',
      wiki: 'Tom_Maior',
      ordemDestaque: ['enredo', 'harmonia', 'bateria', 'mestre-sala-porta-bandeira', 'evolucao', 'samba-enredo', 'fantasia', 'alegoria', 'comissao-de-frente'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fábio Souza e Cláudio Russo.',
          letra: `À mesa, repartindo a união\nSe falta pão, transborda a fome\nMigalhas da nobreza no salão\nÉ o povo quem consome\nSerá que a queda da Bastilha ensinou\nA luta do irmão trabalhador\nQue não perdoa deboche\nMuito mais do que brioche\nA guilhotina fez rolar\nA massa na revolução\nDe grão em grão\nÉ preciso partilhar\n\nÉ na arena onde o circo pega fogo\nDuas partes desse jogo\nAlimento e diversão\nManipulado pelo pão de cada dia\nÉ ilusão, é fantasia\n\nSagrado corpo de Deus\nO pão da vida traduz devoção\nEm cada crença, alcançar\nA fé pra alimentar comunhão\nIdentidade do seu tempo\nTradição que faz história\nDe geração em geração\nPertencimento e afeto\nAlimento predileto da população\n\nOhhh, pão!\nReúne memória, família e sabor\nÔ ô ô\nSomos todos irmãos\nQue na fila do pão\nNunca falte o amor\n\nÉ paixão, razão do meu viver\nVou cantar pro mundo\nTom Maior, amo você`,
          fontesQuesito: [
            { nome: 'Letras.mus.br', url: 'https://www.letras.mus.br/' },
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
          ],
        },
      },
    },
    {
      slug: 'barroca-zona-sul',
      nome: 'Barroca Zona Sul',
      sigla: 'BZS',
      grupo: 'especial',
      cores: ['#16a34a', '#ec4899'],
      carnavalesco: 'Pedro Magoo',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 3,
      enredo: 'Elekô Obá Xirê',
      explicacaoEnredo: 'Exalta a força feminina ancestral, a festa dos orixás (Xirê) e a realeza das águas e das matas na cultura afro-brasileira.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Tradição de chão forte e bateria competitiva. Os ensaios de 09/01 e 23/01 permitirão avaliar o rendimento musical na pista do Anhembi.',
      wiki: 'Barroca_Zona_Sul',
      ordemDestaque: ['bateria', 'harmonia', 'enredo', 'samba-enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Thiago Meiners, Claudio Mattos, Sukata, Morganti, Fernando Negão, Daniel, Leonardo, Daniel Paixão, Jonathan Tenório, André Braga, Wilson Mineiro, Herval Neto, Daniel Rizzo e Tubino Valencio.',
          letra: `(Traz folha de palmeira, vem cantar pra Mãe Obá!)\nObá xirê, orò Obá, eléèkó a já òsì (bis)\nA caçadora do povo Nagô chegou\nAlabê bate o tambor...\nPra comandante do meu caminhar\nIncorpora o teu axé\nSenhora da minha fé\nQue jamais vai se curvar\n\nÔôôôôô...\nNão teme quebranto, guerreira mulher\nQuem enfrenta não fica de pé\nQuando a luta se mostra leal\nFúria que atravessa a corredeira\nNa magia feiticeira, feminina e ancestral\n\nMãe Iyami Agbá! Mãe Iyami Agbá!\nErgue a espada e a liberdade\nEis o amor que Xangô despertou\nNa rainha de Elekô, calmaria pra tempestade\n\nSenhora do metal avermelhado\nA lealdade que insiste em ficar\nNa desilusão desse palácio\nSer forte é saber continuar\nObá Iê! Revolução em forma de mulher\nIê Obá... É correnteza sempre a desaguar\nDas águas que abençoam o meu samba\nRenasce da lama\nE todo dia é quarta-feira pra cantar!\n\nObá Iê, Mamãe! Barroca é teu congá\nEm noite de xirê... É tempo de Alafiá\nQue toda preta seja dona dos ofás\nBato cabeça à General das Yabás`,
          fontesQuesito: [
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'camisa-verde-e-branco',
      nome: 'Camisa Verde e Branco',
      sigla: 'CVB',
      grupo: 'especial',
      cores: ['#15803d', '#f8fafc'],
      carnavalesco: 'Marcus Ferreira',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 7,
      enredo: 'Ajuruetês: O voo da Terra Brazil',
      explicacaoEnredo: 'Através do voo mítico dos papagaios (ajuruetês), celebra a fauna, os povos originários e as cores fundadoras da Terra Brasil.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Fecha a sexta-feira (05/02) com assinatura de Marcus Ferreira. Observar nos ensaios de 16/01 e 22/01 a disciplina de cronômetro e o vigor da Harmonia.',
      wiki: 'Camisa_Verde_e_Branco',
      ordemDestaque: ['enredo', 'harmonia', 'bateria', 'samba-enredo', 'evolucao', 'fantasia', 'alegoria', 'comissao-de-frente', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Claudio Russo, Turko, Rafa do Cavaco, Silas Augusto, Zé Paulo Sierra, Fabio Souza, Luis Jorge, Dr. Élio e Bruno Giannelli.',
          letra: `Auê, Tupyndorama!\nGanhou fama pelos mares\nDe sabores e falares: cara roxa e apará\nTestemunharam esse tal descobrimento\nPapagaio pelo vento, falatório se expandiu\nO rei mandou até fazer um benzimento\nCertidão de nascimento\nDescreveu o voo da Terra Brazil\n\nMas entre asas e penas coloridas\nO Jurueba encontrou o Acarau\nNeste recanto que encantos mil abriga\nA flor mais linda fascinou Caramuru\n\nÊh, êh, Chauá!\nAnakã foi apressado\nÊh! Êh! Chauá!\nGanhou asas pra voar (bis)\n\nO fofoqueiro abre o bico e sai da toca\nCurumim a mata invoca\nPro seu canto ecoar\nLevaram aos montes, parece bravata\nEmbasbacado viu Maurício de Nassau\nSerá que o demônio habita a mata?\nPapagaio de pirata ou arcanjo tropical?\n\nMacunaíma, vai, meu louro, dá o pé!\nPapagaiando, ele tem ginga do Zé\nMalandreando, a Barra Funda vem\nE a Furiosa não tem pena de ninguém (bis)\n\nNo alvorecer do Verde Eldorado\nTão lindo cenário, ajuruetê... (bis)\nEu sou Camisa por onde for\nCarrego no Trevo o meu grande amor`,
          fontesQuesito: [
            { nome: 'Sambarío (Letra Oficial)', url: 'https://www.sambariocarnaval.com/' },
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
          ],
        },
      },
    },
    {
      slug: 'colorado-do-bras',
      nome: 'Colorado do Brás',
      sigla: 'COL',
      grupo: 'especial',
      cores: ['#dc2626', '#f8fafc'],
      carnavalesco: 'David Eslavick',
      dataDesfile: '06/02/2027 (Sábado)',
      ordem: 6,
      enredo: 'Ojuara: O Homem que Desafiou o Diabo',
      explicacaoEnredo: 'Inspirado no cordel e na cultura popular nordestina, narra as peripécias do valente Ojuara em seu duelo lendário contra o Diabo.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Enredo leve, bem-humorado e de comunicação direta. Ensaios técnicos em 09/01 e 24/01 mostrarão a aderência do samba na pista.',
      wiki: 'Colorado_do_Br%C3%A1s',
      ordemDestaque: ['enredo', 'samba-enredo', 'harmonia', 'bateria', 'evolucao', 'comissao-de-frente', 'mestre-sala-porta-bandeira', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Henrique do HC, Abraão Santos, André Mattos, Marcus Lopes, Hyder Oliveira, Léo Augusto, Anderson Monks e Roberto Holanda.',
          letra: `Eu quero ver a terra seca tremer\nÉ Ojuara cabra macho pra valer\nNo arrudeio aperreado vem o Brás\nA Colorado espanta até o Satanás\n\nVem ponteando a viola\n"Homi" fagueiro, malandragem de cordel\nNo chão rachado ele caminha, o casco engrossa\nO viajeiro do sertão fez "mundaréu"\nNo seu cangote a serpente deu o nó\nUma bodega parecia xilindró\nChega dia quando a peste "arriégua"\nPega a trouxa e passa a régua\nRumo a São Saruê...\nO "preto véio" na fumaça do cachimbo\n"Oh mizifio", mil pelejas pra vencer\n\nO cão tinhoso arrepiou o espinhaço\nQuando viu o caboclo brabo, violeiro que contou\n"Aguniado"... "esbugaiou" os "zóio" da onça\nExpulsou "inté" a sombra e o cangaço encantou\n\nXodó danado nas veredas, um chamego\nLhe deu um cheiro a linda flor do cabaré\nEm cada gole manifesta poesia\n"Destila" valentia ante tudo o que vier\nO cavaleiro que se topa com a morte\nNão tem revólver, é na base do facão\nNo paraíso sertanejo não há fome\nSagrada seja Canaã do meu sertão\n\nEu quero ver a terra seca tremer\nÉ Ojuara cabra macho pra valer\nNo arrudeio aperreado vem o Brás\nA Colorado espanta até o Satanás`,
          fontesQuesito: [
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
            { nome: 'Letras.mus.br', url: 'https://www.letras.mus.br/' },
          ],
        },
      },
    },
    {
      slug: 'mocidade-unida-da-mooca',
      nome: 'Mocidade Unida da Mooca',
      sigla: 'MUM',
      grupo: 'especial',
      cores: ['#16a34a', '#dc2626'],
      carnavalesco: 'Renan Ribeiro',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 6,
      enredo: 'Modupé, Cardeais!',
      explicacaoEnredo: 'Um agradecimento ("Modupé") aos grandes Cardeais e baluartes que fundaram o samba paulistano, celebrando Pé Rachado, Carlão do Peruche, Inocêncio Tobias, Seu Nenê, Madrinha Eunice, a Praça da Sé e o Largo da Banana.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Escola reconhecida pela organização de chão. Ensaios em 17/01 e 23/01 serão o termômetro de Evolução e Harmonia para o Especial.',
      wiki: 'Mocidade_Unida_da_Mooca',
      ordemDestaque: ['evolucao', 'harmonia', 'samba-enredo', 'bateria', 'enredo', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Aquiles da Vila, Gui Cruz, Lucas Donato, Fabiano Sorriso, Santaninha, Vitor Gabriel, Mateus Pranto, Willian Tadeu, Rubens Gordinho e Biel.',
          letra: `Do Orun, a herança africana\nQuilombola paulistana\nVestindo a fina flor da malandragem\nProvou que o samba não é vadiagem\nNos terreiros de café\n"Nêga" cantava, espalhava a sua fé... (Axé!!)\nAté raiar o dia\n"Nêgo" tocava na zabumba e o boi gemia\n\nOh, tumba! Moleque tumba!\nEu vi, na Praça da Sé\nRoda de partido alto\nValente cair de pé\nBatucada de engraxate\nPandeiro e cuíca\nE no Largo da Banana\nMalandro jogar tiririca. (Tem que respeitar!)\n\nSou negritude nos cordões\nFiz do cortiço meus salões\nA burguesia se rendeu\nE o samba sobreviveu (E nunca vai morrer!)\nSe a Pauliceia tem memória\n"Resgatem os antigos carnavais"\nÉ preta a cor da nossa história\nModupé aos Cardeais!\n\nGira, ê Matamba! Ê Manaundê!\nVai buscar Pé Rachado\nCarlão, Inocêncio e Nenê\nOyá Matamba!\nLevanta poeira do chão\nTraz Madrinha Eunice... ôô...\nPra benzer meu pavilhão!\n\nOgã, mete a mão no tambor\nPra mostrar o valor dessa gente bamba!\nVem ver a cidade cantar\nQuem plantou a semente do samba!\nOgã, Ogã...\nMete a mão no tambor\nPra mostrar o valor da escola de samba\nVem ver o Anhembi balançar\nPra coroar essa gente bamba!`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'perola-negra',
      nome: 'Pérola Negra',
      sigla: 'PN',
      grupo: 'especial',
      cores: ['#dc2626', '#2563eb'],
      carnavalesco: 'André Machado',
      dataDesfile: '05/02/2027 (Sexta)',
      ordem: 1,
      enredo: 'Sem Vacilar, Sem Me Exibir… Sou Jovelina, a Pérola Negra',
      explicacaoEnredo: 'Homenageia a eterna sambista Jovelina Pérola Negra, celebrando sua voz marcante, sua trajetória e o partido-alto.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Abre oficialmente o Grupo Especial na sexta (05/02) com um tema de forte empatia. Acompanhar o ensaio técnico de 17/01 no Anhembi.',
      wiki: 'P%C3%A9rola_Negra_(escola_de_samba)',
      ordemDestaque: ['samba-enredo', 'harmonia', 'enredo', 'bateria', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Lucas Donato, Aquiles da Vila, Fabiano Sorriso, Marcos Vinícius, Mateus Pranto, Salgado Luz, Fábio Gonçalves, Leandro Flecha, Cabide, Wagner Forte e Chico Maia.',
          letra: `Ô partideiro, hoje vou improvisar...\nÔ partideiro, samba aqui, samba ali, samba lá!\nÉ, sem vacilar...\nSou Jovelina, da pele preta\n"Quando ouço um banjo bem tocado"\n"Com meus amigos chegados"\nDá vontade de cantar\n\nA vida me ensinou não me render\nBati de frente pra sobreviver\nEm becos e vielas, desci a favela\nE resisti\nO lará, gira baiana\nBrilha a coroa Imperiana\n\nEu vou me banhar de axé\n"Pensou me amarrar, marcou bobeira"\nDe corpo fechado, jamais me curvei\nE pra Xangô me dediquei (É...)\n\nE assim...\nFui à Feirinha da Pavuna ser feliz\nSó assim...\nViver do jeito que eu sempre quis\nVejo a minha pretinha contente e faceira\nHonrando o legado de ser partideira\nÀ luz do repente, pra ganhar o pão\nEsse é o meu recado pra todo sambista\nNão sou diamante, nem mesmo rubi\nSou joia rara, a Pérola Negra passou por aqui\n\nAbre a roda, manda a tristeza embora\nDeixa comigo, meu samba é de romper aurora\nE na Vila Madalena, firmei ponto no terreiro\n"Quem jogou pra mim, não pegou, caiu primeiro"\n"Quem jogou pra mim, não pegou, caiu primeiro"`,
          fontesQuesito: [
            { nome: 'Letras.mus.br', url: 'https://www.letras.mus.br/' },
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
          ],
        },
      },
    },

    // ==================== ACESSO I (8) ====================
    {
      slug: 'mancha-verde',
      nome: 'Mancha Verde',
      sigla: 'MV',
      grupo: 'acesso1',
      cores: ['#15803d', '#f8fafc'],
      carnavalesco: 'Rodrigo Meiners',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 6,
      enredo: 'Ruth Rocha: a Palavra que Ensina a Criança a Voar!',
      explicacaoEnredo: 'Tributo à escritora paulistana Ruth Rocha, celebrando a literatura infantil, a imaginação e o poder transformador da leitura.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Estrutura de Grupo Especial no Acesso I. Ensaios técnicos em 08/01 e 16/01 vão mostrar a força do canto e da bateria.',
      site: 'https://manchaverde.com.br',
      wiki: 'Mancha_Verde',
      ordemDestaque: ['bateria', 'harmonia', 'enredo', 'evolucao', 'alegoria', 'fantasia', 'samba-enredo', 'comissao-de-frente', 'mestre-sala-porta-bandeira'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Pedroca, Aquiles da Vila, Gui Cruz, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Fábio Gonçalves, Cabide e Chico Maia.',
          letra: `Vem voar e voltar a sorrir\nCelebrar o prazer de brincar\nRoda Ciranda, Cirandeiro ó\nEssa é a lição de um Brasil melhor!\n\nO tempo lembrou de sonhar\nDeixa a magia reinar\nVem ser criança na imaginação\nA sua infância, na palma da mão!\n\nE lá no quintal\nVovô me contou\nO bem vence o mal\nEm versos de amor\nCenário de inspiração\nLembranças de um sonhador!\n\nE se o medo tentar me destruir?\nVale a pena lutar e resistir\nQuem sabe um livro nos braços do povo?\nÉ um caminho para um mundo novo\nTantos personagens pra viver e admirar\nPáginas do livro da vida\nBasta ler e acreditar\n\nMancha...\nComo é lindo ser criança\nSou Rocha da educação\nRuth coroada nesse chão\nVerde...\nSempre foi a cor da esperança\nA Norma da superação\nHerança do meu pavilhão!`,
          fontesQuesito: [{ nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'rosas-de-ouro',
      nome: 'Rosas de Ouro',
      sigla: 'RDO',
      grupo: 'acesso1',
      cores: ['#ec4899', '#2563eb'],
      carnavalesco: 'Bruno de Oliveira e Yago Duarte',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 3,
      enredo: 'Mar de Rosas',
      reeditado: true,
      explicacaoEnredo: 'Reedição do clássico enredo de 2005, navegando pelo simbolismo das águas, da navegação e da beleza das rosas.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Reedição de um samba já conhecido pela comunidade tende a impulsionar Samba-Enredo e Harmonia nos ensaios de 09/01 e 16/01.',
      site: 'https://sociedaderosasdeouro.com.br',
      wiki: 'Sociedade_Rosas_de_Ouro',
      ordemDestaque: ['samba-enredo', 'harmonia', 'bateria', 'enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Reedição de 2005. Compositores: Osmar Costa, Emerson de Paula e Dema de Deus.',
          letra: `Conta a lenda...\nDe uma prova de amor, uma transformação\nAfrodite chorou, derramou seu encanto\nUma rosa nasceu, o mar se perfumou\nUm mundo pleno de vida, maravilhoso jardim\nSonho enfeitado, com flores e rubis\nPro rei se deslumbrar, do reino de Sabá\nA rainha mandou levar\nGente jovem pra agradar\nMil belezas de encantar\nCidade eterna... ôôô\nOrnada com rosas\nFestas e banquetes\nLoucuras no ar\n\nDivina imagem com rosas aos pés\nÉ o amor\nDo alto homenagens em forma de flor\nQue esplendor!\n\nNa Guerra das Rosas, muito sangue derramou\nA ordem criada, por Dom Pedro imperador\nA Rosa de Hiroshima, poetinha criador\nA musa de Caymmi, que Cartola eternizou\nLinda mulher, a mais perfeita flor\n\nUm mar de Rosas de Ouro pra entregar Iemanjá...\nAbra os caminhos, minha escola vai passar!`,
          fontesQuesito: [
            { nome: 'YouTube (Samba 2027)', url: 'https://www.youtube.com/' },
            { nome: 'Letras.mus.br', url: 'https://www.letras.mus.br/' },
          ],
        },
      },
    },
    {
      slug: 'aguia-de-ouro',
      nome: 'Águia de Ouro',
      sigla: 'ADO',
      grupo: 'acesso1',
      cores: ['#2563eb', '#facc15'],
      carnavalesco: 'Leandro Barboza',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 4,
      enredo: 'Águia na Encantaria de Fés, Folguedos e Milagres que Deságuam no Sertão',
      explicacaoEnredo: 'Travessia pela fé popular, festas tradicionais, romarias e folguedos que moldam a alma cultural do sertão.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Comunidade experiente e bateria técnica. Ensaios marcados para 10/01 e 23/01 no Anhembi.',
      wiki: '%C3%81guia_de_Ouro',
      ordemDestaque: ['bateria', 'harmonia', 'enredo', 'evolucao', 'samba-enredo', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Aquiles da Vila, Fabiano Sorriso, Lucas Donato, Marcos Vinícius, Chico Maia, Gui Cruz, Fábio Gonçalves, Salgado Luz, Leandro Flecha, Wagner Forte e Gabriel Tadeu. Intérpretes: Douglinhas Aguiar e Serginho do Porto.',
          letra: `Oxente!\nÉ sol que arde, é terra seca\nEu perguntei: meu Deus, o que será?\nPedi às mães benzedeiras, juremeiras\nE aos erveiros pra tristeza acabar\nMeu Padim Ciço faz milagre no sertão\nE cada reza seja nossa proteção\nVixi Maria, oia lá pro céu\nAnuviou...\nQuem sabe vem o chuvaréu\n\nMeu boi, bumba meu boi\nRoda ciranda nesse arraiá\nTem maracatu e cavalhada\nToca sanfoneiro, traz o povo inteiro\nPra dançar na arquibancada!\n\nViva, os milagreiros desse chão\nMeu São José e a Santa do trovão\nSão Pedro faz chuvê\nMandacaru vai florescer\nTu vens... Tu vens...\nJá escuto os teus sinais\nVou festejar a vitória da fé\nPegue seu par, vai começar\nPompéia te chama pro arrasta-pé!\n\nIsso aqui tá muito bom, tá bom demais!\nQuem tá fora quer entrar e quem tá dentro não sai\nAcreditar é minha sina\nEu sou da Águia nordestina!`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'unidos-de-vila-maria',
      nome: 'Unidos de Vila Maria',
      sigla: 'UVM',
      grupo: 'acesso1',
      cores: ['#16a34a', '#2563eb'],
      carnavalesco: 'Mario Quintaes',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 5,
      enredo: 'Sonho e Realidade no Circo da Vida',
      reeditado: true,
      explicacaoEnredo: 'Reedição do enredo de 2005, celebrando a magia do circo, seus artistas e a metáfora do picadeiro como reflexo da vida.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Reedição lúdica e comunicativa. Já entra na pista no primeiro dia de ensaios técnicos (19/12) e volta em 16/01.',
      wiki: 'Unidos_de_Vila_Maria',
      ordemDestaque: ['samba-enredo', 'harmonia', 'enredo', 'comissao-de-frente', 'bateria', 'evolucao', 'mestre-sala-porta-bandeira', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Reedição de 2005. Compositores: Paulo da Magia, Vitor Santos, Makumba, Paulinho Chiclete e Toninho 44.',
          letra: `A banda vai tocar... ô, ô, ô, ô!\nHoje tem alegria? Sim, senhor!\nO show vai começar, o povo vai aplaudir\nVila Maria e o grande circo vem aí!\n\nÉ pura emoção\nFaz meu coração... sonhar!\nVejam, é o circo da vida que vai passar!\nO sonho é arte\nQue parte rumo à realidade\nDo povo que não para de insistir\nNa corda bamba a sorrir\nQue usa a magia do artista\nDe balançar e não cair\n\nJá clareou, eu quero mais\nPaz e amor!\nVou sambar... porque\nO show tem que continuar!\n\nNo picadeiro da ilusão\nA fantasia arrasta a multidão\nNo palco da vida\nFadas que passeiam na imaginação\nHaja coração!\nÁgua que também entrou na dança\nÉ esperança,\nDe um amanhã melhor!\n\nÉ... são tantos circos diferentes\nSão emoções que de repente\nNos fazem apaixonar!\nE assim, as cortinas vão fechar\nMas nunca deixe de sonhar\nPois a magia não vai acabar!`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'independente-tricolor',
      nome: 'Independente Tricolor',
      sigla: 'IND',
      grupo: 'acesso1',
      cores: ['#dc2626', '#111827'],
      carnavalesco: 'Yuri Aguiar e Luiz Marques',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 8,
      enredo: 'Os Três Obás do Rei: Na Bahia da Poesia, dos Traços e das Canções',
      explicacaoEnredo: 'Homenagem à tríade baiana formada por Jorge Amado, Carybé e Dorival Caymmi.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Fecha o Acesso I no domingo (07/02). Observar nos ensaios de 10/01 e 16/01 a energia de canto e compactação.',
      wiki: 'Independente_Tricolor',
      ordemDestaque: ['harmonia', 'bateria', 'enredo', 'samba-enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Márcio André, Thiago Meiners, Myngauzinho, André Valêncio, Rafael Aranha, Sergião da Vila, Daniel Rizzo, Fabrício SP, Nederson Iglas e Rafael Tubino.',
          letra: `Respeite os filhos do dendê\nÊ laroyê, pro senhor do amanhã\nE na poeira do chão do terreiro\nA Bahia, orun por inteiro, é de iaô, é de ogã\nNo candomblé do preceito e àdúrà\nSanta Trindade do meu altar\nBanho de abô, batismo de cada ori\nCatulagem firmada no axé, no mar...\nE todo dia 2 de fevereiro\nOferenda e capoeira pra rainha Iemanjá\n\nTem atabaque, toca o berimbau\nJangadeiro leva toda fé\nMoça baiana roda saia colorida\nPra ver a vida com sabor de acarajé\n\nAs ruas de Salvador foram paisagens\nLindas imagens, inspiração\nNo coração do Pelô, um cadinho de amor\nEm cada tinta, cada verso e canção\n"É doce morrer no mar"...\nPra seguir sonhando feito Gabriela\nO trio da Bahia, sentinela\nNo Opô Afonjá vem coroar os Obás de Xangô\nSob o machado e os tambores da macumba\nQue se cumpra a homenagem, Kabecilê Kaô\n\nAirá Odó! Oba ní sá, Airá Odó! (bis)\nNa Bahia de Caymmi, Jorge Amado e Carybé\nO alujá da Independente Tricolor`,
          fontesQuesito: [{ nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'x9-paulistana',
      nome: 'X-9 Paulistana',
      sigla: 'X9P',
      grupo: 'acesso1',
      cores: ['#16a34a', '#dc2626'],
      carnavalesco: 'Amauri Santos',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 1,
      enredo: 'Se o Rio Muda de Curso... Poderá Mudar o Curso da História',
      reeditado: true,
      explicacaoEnredo: 'Reedição do aclamado enredo de 2003 sobre as águas, rios brasileiros e a relação entre natureza e civilização.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Abre o domingo do Acesso I com um samba histórico. Ensaios técnicos em 19/12 e 15/01.',
      wiki: 'X-9_Paulistana',
      ordemDestaque: ['samba-enredo', 'harmonia', 'bateria', 'enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Reedição de 2003. Compositores: Royce do Cavaco, Léo do Cavaco e Edson Dino.',
          letra: `Amanheceu\nVai clareando, um novo dia se anuncia\nÉ a X-9\nNa passarela feito um rio de alegria\nA mão de Deus abençoou\nSua água já foi cristalina\nPi ie rê, Jeribatiba\nUma história que fascina\nÉ o Rio Pinheiros\nPresente da mãe natureza\nRelembro o povo nativo a cantar\nEm seu leito a navegar\n\nCanoeiro, ê... Canoeiro, á...\nRemando, remando\nPra lá e pra cá\n(Ayê Yêo) Ayê Yêo Oxum (bis)\nClamava o negro pra se libertar\n\nEm busca de riquezas\nO bandeirante passou\nUsinas, turbinas giraram\nA energia chegou\nSão Paulo...\nCom o progresso, a poluição\nVive o tempo de degradação\nTemos que refletir\nMarginal Pinheiros:\nArquitetura, um pomar de cultura\n\nChora...\nA natureza implora\nSe o rio muda de curso (bis)\nPoderá mudar o curso da história`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'dom-bosco-de-itaquera',
      nome: 'Dom Bosco de Itaquera',
      sigla: 'DBI',
      grupo: 'acesso1',
      cores: ['#2563eb', '#facc15'],
      carnavalesco: 'Fábio Gouveia',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 2,
      enredo: 'O Auto do Boi: Morte e Ressurreição da Lenda do Touro Negro no Reino de Guaré',
      explicacaoEnredo: 'Histórias de resistência do Boi que pintou a cara de preto, colocou a estrela na testa e foi farrar em noite de São João.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Enredo autoral e folclórico. Ensaios técnicos em 09/01 e 22/01 no Anhembi.',
      wiki: 'Dom_Bosco_de_Itaquera',
      ordemDestaque: ['enredo', 'harmonia', 'bateria', 'evolucao', 'samba-enredo', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Gui Cruz, Douglas Chocolate, Darlan Alves, Portuga, Imperial, Luciano Rosa, Vitor Gabriel, Reinaldo Marques, Cacá Mascarenhas e Willian Tadeu.',
          letra: `Senhora dona da casa, dê licença pra contar\nA magia que encanta as matracas ao luar\nEle é forte destemido, aportou no Brasil\nDesejo de Catirina, sacrifício que surgiu\nTouro Negro do Guaré, desafio por amor\nNa peleja da vida, vibra o couro do tambor\nCicatrizes nas campinas, esperança sem dor\nÉ memória ancestral... (Ancestral)\nTodo bem venceu o mal\n\nÊ Boi... No suor dos Guajajaras\nNo batuque proibido, resistência é toada\nÊêê Boi... Ê Boi da Cara Preta\nO vaqueiro encantado não tem medo de careta\n\nPartiu meu cazumbá, no rio-mar, é soberano\nBrinquedo de criança, na chegança, meu boi de pano\nDança o sagrado pelo tempo\nE acende o segredo no céu feito fogueira\nEngerando a paixão, no coração, quando o bicho vira estrela\nPega na cara do boi, cuida pra não escapar\nQuem tem fé agarra ele; quem não tem que vá pra lá\n\nVaqueirada me chamou, vou bater caixa de guerra (bis)\nA Dom Bosco encantada, ninguém segura\nQuero ver desafiar, o meu boi solto na rua`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' },
          ],
        },
      },
    },
    {
      slug: 'morro-da-casa-verde',
      nome: 'Morro da Casa Verde',
      sigla: 'MCV',
      grupo: 'acesso1',
      cores: ['#16a34a', '#ec4899'],
      carnavalesco: 'Ulisses Bara',
      dataDesfile: '07/02/2027 (Domingo)',
      ordem: 7,
      enredo: 'Reconto Minha Fé: O Conto de um Ponto Catimbozeiro',
      explicacaoEnredo: 'Imersão na espiritualidade do Catimbó-Jurema, celebrando a sabedoria dos mestres, ervas sagradas e cantos de cura.',
      sinopseOficial: { divulgada: false },
      resumoIA: 'Enredo de identidade forte e bateria tradicional. Ensaio técnico marcado para 17/01.',
      wiki: 'Morro_da_Casa_Verde',
      ordemDestaque: ['bateria', 'enredo', 'harmonia', 'samba-enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Celsinho Mody, Rubens Gordinho, Thiago de Souza, Douglas Chocolate, André Ricardo, Márcia Macedo e Juninho FPA.',
          letra: `A lua brilha feito candeia\nIlumina a aldeia sob o encanto do pajé\nEu vim de longe com minha corrente forte\nOnde a vida vence a morte\nNos mistérios desse chão\nTrago no peito o canto que vem da mata\nFeito flecha que desata\nMeus caminhos no sertão\n\nYaya plantei na pedra\nNa pedra eu plantei a flor (bis)\nSemente que brotou foi a Jurema\nA justiça não tem pena daquele que o mal plantou (bis)\n\nDefuma ê! Defuma ê, camará! (bis)\n\nTrago imburana de cheiro, Angico e Vajucá,\nCachimbo de aroeira, o vinho do Juremá\n"Etâ Jurema, Etâ etâ Juremá" (bis)\n\nBate no couro embalando o maracá\nMe chamo José de Aguiar!\nAgora eu quero ver\nMalandro não pode correr!\nDe terno branco, quem vem?\nSamba no pé pra quem tem!\nMas não ando só, mainha, não ando só!\nQuando enfrento uma demanda, nem amasso o paletó\n\nFumaça subiu o morro\nOlha só quem vem de lá\nVem saravá, Seu Zé, vem saravá\nÉ o Rei do Catimbó, o seu ponto eu vou riscar!`,
          fontesQuesito: [
            { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' },
            { nome: 'SASP Carnaval', url: 'https://sasp.com.br' },
          ],
        },
      },
    },

    // ==================== ACESSO II (10) ====================
    {
      slug: 'nene-de-vila-matilde', nome: 'Nenê de Vila Matilde', sigla: 'NVM', grupo: 'acesso2', cores: ['#2563eb', '#f8fafc'], carnavalesco: 'Chico Ângelo', dataDesfile: '30/01/2027 (Sábado)', ordem: 6, enredo: 'Mulheres de Palmares: A Liberdade tem Rosto de Mulher', explicacaoEnredo: 'Exalta as guerreiras e lideranças femininas do Quilombo dos Palmares como Dandara e Aqualtune.', sinopseOficial: { divulgada: false }, resumoIA: 'Tradição e comunidade forte no Acesso II. Ensaio técnico já na abertura da temporada (19/12).', wiki: 'Nen%C3%AA_de_Vila_Matilde',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Tonn Queiroz, Renato Machado, Fabiano Sorriso e Santaninha.',
          letra: `A eternizar a face oculta da história\nAo declarar pertencimento e memória\nDesde a infância, o destino\nDeu tom feminino à negra missão\nUma aprendiz de griô\nSemeou o amor e a libertação\nOutra guerreira encarnou\nDeu seu nome e cuidou, fiel combatente\n\nKalunga é força pra quem sonhar\nMatamba é vento de paz na guerra\nE Dandalunda banha a fé que não se apaga\nPalmares... vive na mulher que não se cala!\n\nInspiração ao lutar\nPela justiça do olhar\nGinga pro seu camará, mata por dia um leão\nTens a arma contra a repressão\nFaz... herança viva pulsar\nE o seu legado ocupar\nLugares que conquistou\n\nNegra-flor...\nO meu respeito é gigante\nMas não seria o bastante...\nPra exaltar seu valor\nEm forma de canto e samba no pé\nA liberdade tem cor... tem rosto de mulher!\n\nLá vem a Nenê... pra te emocionar!\nÉ preta na cor, mulher quilombola, deixa ela sambar!`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }],
        },
      },
    },
    {
      slug: 'unidos-do-peruche', nome: 'Unidos do Peruche', sigla: 'PER', grupo: 'acesso2', cores: ['#16a34a', '#facc15'], carnavalesco: 'Mauro Pegoraro (Xuxa)', dataDesfile: '30/01/2027 (Sábado)', ordem: 3, enredo: 'Filhos de Mãe Preta', reeditado: true, explicacaoEnredo: 'Reedição do histórico enredo de 1988 celebrando a maternidade negra e a ancestralidade.', sinopseOficial: { divulgada: false }, resumoIA: 'Reedição de samba clássico tende a empolgar na pista. Ensaio técnico em 19/12.', wiki: 'Unidos_do_Peruche', ordemDestaque: ['samba-enredo', 'harmonia', 'bateria', 'enredo', 'evolucao', 'mestre-sala-porta-bandeira', 'comissao-de-frente', 'fantasia', 'alegoria'],
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Reedição de 1988. Compositores: Benê e Joaquinzinho.',
          letra: `Atôtô Obaluaiê (bis)\nVem, oh claridade\nA Peruche canta a liberdade\n\nÊh, Mãe África\nEspalhando seus filhos no mundo\nEsse banzo tão profundo\nQue desperta num segundo\nQuando alegre a caminhar\nTantas estrelas a brilhar ao léu\nNão é brinquedo de Isabel\nPixinguinha e Clementina\nUma força que domina\nUma luz que vem do céu\n\nOiá, ieo\nDa raiz a flor mais bela\nOiá, ieo\nÉ Zumbi, é Luther King e Mandela\n\nNegras pedras preciosas\nLevam o barco a remar\nEssa gente tão formosa\nIlumina meu cantar\nQuilombo, um canto livre ecoou\nMalê Jeje, filho de Zambi\nAnuanas que vem de nagô\n\nFilhos de mãe preta\nNetos de Iorùbá\nContagiando o mundo\nExaltando os orixás`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }, { nome: 'Sambarío', url: 'https://www.sambariocarnaval.com/' }],
        },
      },
    },
    {
      slug: 'camisa-12', nome: 'Camisa 12', sigla: 'C12', grupo: 'acesso2', cores: ['#111827', '#f8fafc'], carnavalesco: 'Delmo de Moraes, Fernando Dias e Lenon Vidal', dataDesfile: '30/01/2027 (Sábado)', ordem: 10, enredo: 'Meu Terreiro é Protegido: Ogunhê, a Força que Atravessa o Tempo', explicacaoEnredo: 'Saudação a Ogum e aos terreiros de fé, destacando proteção, coragem e tradições afro-brasileiras.', sinopseOficial: { divulgada: false }, resumoIA: 'Fecha o desfile do Acesso II (30/01). Ensaio técnico em 10/01.', wiki: 'Camisa_12',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Turko, Rafa do Cavaco, Cláudio Russo, Augusto e Imperial.',
          letra: `Onirê! Abre os caminhos\nPra que eu possa reverter\nE superar qualquer demanda que virá\nA injustiça não derruba o seu ilê\nOgum... A ferramenta nasce da sabedoria\nA evolução essencial no dia a dia\nCom tecnologias ancestrais\nOgum... É chama que forja o aço\nMetalurgia que abre o espaço\nPra reluzir o panteão dos Orixás\n\nNo peito a coragem e proteção\nEm meu terreiro, ô guerreiro guardião\nNa sua lança, confiança que não falha\nEnfrentar o dia a dia pra vencer toda batalha\n\nÔôô! Sua luta, meu destino\nConfiar no paladino do poder que move o mundo\nEm você tenho a força coletiva\nO suor que banha a vida é o desejo mais profundo\nRenasce a cada amanhecer, caminhos que vou desfilar\nAs armas me fazem vencer, Senhor, eu não posso parar\nEntrego a ti meu Ori, é tempo de transformação\nPatakori! Traz a vitória pro meu pavilhão\n\nAkorô ê Mariwô! Akorô Babá (bis)\nCamisa 12, filho teu não cai\nMeu santo é protetor, Ogunhê, meu Pai`,
          fontesQuesito: [{ nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'unidos-de-sao-lucas', nome: 'Unidos de São Lucas', sigla: 'USL', grupo: 'acesso2', cores: ['#dc2626', '#facc15'], carnavalesco: 'Danilo Dantas', dataDesfile: '30/01/2027 (Sábado)', ordem: 7, enredo: "N'Kodya: O Poder Supremo Africano", explicacaoEnredo: 'Celebra a sabedoria, realeza e poder espiritual das tradições africanas ancestrais.', sinopseOficial: { divulgada: false }, resumoIA: 'Projeto conduzido por Danilo Dantas. Ensaio técnico em 19/12.', wiki: 'Unidos_de_S%C3%A3o_Lucas',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Bruno Leite e Ricardinho Olaria.',
          letra: `Coroa de preto, poder encantado\nMeu amuleto sagrado\nVou te levar na palma da mão\nAbrindo os caminhos pra ser campeão\n\nSob as bênçãos da Mãe África\nVai São Lucas pelo tempo viajar\nPra história reviver\nNo reino do Kongo emana a voz do saber\nÉ tão divina sua criação\nHerança viva dos meus ancestrais\nCoroando a realeza\nSe fez um império de glória\nQue o povo Bakongo criou\nEm solo africano eternizou\n\nNem ganância nem cobiça\nSuplantaram seu valor\nNa batalha por justiça\nResistiu à ambição do invasor\n\nQuem renega N'Kodya não consegue superar\nLançados ao mar de tristeza transformam o seu caminhar\nSerá que o guardião levou embora?\nSerá que está no céu de Angola a brilhar?\nNo meu Opon Ifá eu vi e no meu coração senti\nUm novo amanhã há de chegar`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }],
        },
      },
    },
    {
      slug: 'imperador-do-ipiranga', nome: 'Imperador do Ipiranga', sigla: 'IMP', grupo: 'acesso2', cores: ['#16a34a', '#facc15'], carnavalesco: 'Romulo Souza', dataDesfile: '30/01/2027 (Sábado)', ordem: 5, enredo: 'Xetruá, Boiadeiro! A Saga de Fé e Luz no Cruzeiro de Bom Jesus da Lapa', explicacaoEnredo: 'Homenagem à entidade Boiadeiro e às romarias de fé em Bom Jesus da Lapa.', sinopseOficial: { divulgada: false }, resumoIA: 'Enredo popular e devocional. Ensaio técnico marcado para 15/01.', wiki: 'Imperador_do_Ipiranga',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Xandinho Nocera, Nando do Cavaco, André Filosofia, Daniel Covo, Vinicius Nobre, Alcides Jr., Dr. Edson, Diley Machado e Ronny Pótolski.',
          letra: `Xetrô marrumbá, xetrô, xetruá\nSalve o boiadeiro, saravá\nXetrô marrumbá, xetrô (bate o tambor)\nSou Ipiranga, sou Imperador\n\nNo chão rachado, castigado no sertão\nMeu povo pede clemência\nMandacaru é alento, proteção\nFloresce a resistência\nVaqueiro ê! Vaqueiro ah! Sopra o berrante ao me anunciar\nVaqueiro ê! Vaqueiro ah! Solta, segura, deixa cavalgar\nSou mais um filho sertanejo\nCom coragem e fé sigo o cortejo\nNa romaria, peguei a estrada\nFiz meu altar em Bom Jesus da Lapa\n\nLinda morena, sou boiadeiro "sô"\nEncontrei nessa porteira, meu amor maior\nMorena linda, tenha dó\nNão abandone esse cabra, você é o meu xodó\n\nDessa toada, nunca mais eu vou voltar\nFiz a passagem, Laroyê Exu, Mojubá!\nEternizado, vi minha alma renascer\nUm cavaleiro de Ogum! Ogunhê\nEnsinamentos de Odé! Ervas Ewê!\nKabecilê! Kaô! Meu pai Xangô, nos ventos de Oyá!\nEm Aruanda fui morar, sou "pedrinha miudinha"\nFirmo ponto no Congá, jogo o laço no terreiro!\nBate palma macumbeiro, a gira vai começar!`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }],
        },
      },
    },
    {
      slug: 'torcida-jovem', nome: 'Torcida Jovem', sigla: 'TJ', grupo: 'acesso2', cores: ['#111827', '#f8fafc'], carnavalesco: 'Comissão de Carnaval', dataDesfile: '30/01/2027 (Sábado)', ordem: 8, enredo: 'Porto de Santos: O Mundo se Encontra Aqui', explicacaoEnredo: 'A história, diversidade cultural e importância do maior porto da América Latina.', sinopseOficial: { divulgada: false }, resumoIA: 'Tema de fácil leitura visual e conexão com a comunidade. Ensaio técnico em 15/01.', wiki: 'Torcida_Jovem_(escola_de_samba)',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Capuava ABC, Glauco do Cavaco, Maurício Rocha Jr., Rafa Hecht, Dodô Ananias, Baco, Ricardo Bernardes, Alex do Cavaco, Ygor Dla Sant e Vila Ede. Intérprete: Ivan Ribeiro.',
          letra: `Embarcar no navio da Jovem, eu vou\nNa imensidão azul de amor\nOnde o meu coração escolheu aportar\nE fez de Santos o nosso lugar!\n\nLembro, ainda menino\nOuvia um apito à beira do cais\nFui o capitão da brincadeira\nNos trapiches de madeira não esqueço jamais\nCheiro de café misturado à maresia\nEm cada manhã a cidade sorria\nTerra de grandes barões, destino de tantas nações\nA irmandade a prosperar\nEstivadores com o brilho no olhar\nAos pés de um dom divino, o povo coroou\nNa "Vila", o rei da bola se consagrou\n\nOh Inaê, senhora do mar\nOdoyá, mamãe sereia\nE no balanço das águas de Yemanjá\nAbre caminhos... vou navegar\n\nNa madrugada, a neblina revelou\nSegredos do velho armazém\nEntre sacas e sombras o mistério assombrou\nDe geração em geração, no vai e vem do novo cais\nInovação transforma os terminais\nNo Valongo, a memória volta a sorrir\nHoje o mundo inteiro se encontra aqui\nMeu Porto é o destino da felicidade`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }, { nome: 'YouTube', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'imperatriz-da-pauliceia', nome: 'Imperatriz da Paulicéia', sigla: 'IDP', grupo: 'acesso2', cores: ['#2563eb', '#facc15'], carnavalesco: 'Fran da Vila, Francis e Leandro', dataDesfile: '30/01/2027 (Sábado)', ordem: 4, enredo: 'Ideval, Dom Marcos e Paulistinha: Os Poetas da Pauliceia', explicacaoEnredo: 'Tributo a grandes compositores e baluartes que escreveram a história do samba paulistano.', sinopseOficial: { divulgada: false }, resumoIA: 'Enredo afetivo voltado à memória do samba de São Paulo. Ensaio técnico em 08/01.', wiki: 'Imperatriz_da_Paulic%C3%A9ia',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Gui Cruz, Rafael Falanga, Marçal, Imperial, Portuga, Clayton Reis, Luizão, Luciano Rosa, Reinaldo Marques, Willian Tadeu e Vitor Gabriel.',
          letra: `O samba se curvou à poesia\nE fez minha São Paulo renascer\nÉ batuque de terreiro\nVelho fundamento ao anoitecer\nEu vi... nas várzeas a retinta inspiração\nBordando fio a fio um pavilhão\nMalandragem que o tempo imortaliza\nÉ banzo que nego tem\nDo Orun, canta o poeta\nQuem avisa é o baliza!\n\nChama Paulistinha, chama Ideval\nE o Dom que é imortal, pra coroar a ideia\nDesse encontro, um samba nascerá\nPro povo se emocionar\nDesvairar a Pauliceia!\n\nEra de manhã, Narainã chegou...\nVem a realeza de Aruanda\nEis a linda Mariana, todo esplendor\nPoetas que a tantos sonhos deram vida\nFizeram as peles muito mais unidas\nE hoje vem meu samba coroar!\n\nDerrama todo axé na avenida\nEspanta intriga e deixa o povo vadiar\nÉ preto o tambor da consagração\nCaneta de ouro em mais um refrão\nUm verso, um acorde e a negra raiz\nCompõem a vitória da Imperatriz`,
          fontesQuesito: [{ nome: 'YouTube (Samba Oficial 2027)', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'unidos-de-santa-barbara', nome: 'Unidos de Santa Bárbara', sigla: 'USB', grupo: 'acesso2', cores: ['#dc2626', '#f8fafc'], carnavalesco: 'Jair Souza', dataDesfile: '30/01/2027 (Sábado)', ordem: 1, enredo: 'Laroyê Pombo Gira: Salve a Força da Mulher', explicacaoEnredo: 'Homenagem à ancestralidade, coragem e empoderamento feminino sob a simbologia de Pombo Gira.', sinopseOficial: { divulgada: false }, resumoIA: 'Abre oficialmente a temporada de desfiles da Liga-SP (30/01) e os ensaios técnicos (19/12).', wiki: 'Unidos_de_Santa_B%C3%A1rbara',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Jorginho Soares, Edivaldo Gonçalves e André Ricardo.',
          letra: `É laroyê, é laroyê, é laroyê\nÊ mojubá, ê mojubá, ê mojubá\nDe saia rodada, Lebara que gira\nEla é dama... é rainha\nNão nasceu pra se curvar\n\nArreda homem que aí vem mulher\nCom a força da cura e sabedoria\nNem mesmo o fogo da Inquisição\nQueimou o encanto e a feitiçaria\nMeu sentinela, guardião da encruzilhada\nVela acesa iluminada pra proteger\nPortal sagrado, o ventre da vida\nA luz da jornada, o verdadeiro poder\n\nMulher... deusa do povo\nQue vence demanda pra sobreviver\nLutar é rotina, trabalha e ensina\nOh mãe guerreira, me orgulho de você\n\nO sangue na terra, brotou margarida\nMaria cuidou da ferida\nDas flores desse meu jardim\nNão é não, vê se aprende a me respeitar\nQuem manda em mim sou eu, iaiá\nUm laço de amor e paz\nGeledés... herança preta, fé nos ancestrais\nDas yabás, a negra voz\nSanta Bárbara, Oyá por nós`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }],
        },
      },
    },
    {
      slug: 'brinco-da-marquesa', nome: 'Brinco da Marquesa', sigla: 'BDM', grupo: 'acesso2', cores: ['#7c3aed', '#facc15'], carnavalesco: 'Comissão de Carnaval', dataDesfile: '30/01/2027 (Sábado)', ordem: 2, enredo: 'O Brinco É Só Felicidade!', explicacaoEnredo: 'Celebração vibrante da alegria, das festas populares e da identidade da agremiação.', sinopseOficial: { divulgada: false }, resumoIA: 'Proposta leve e festiva. Ensaio técnico em 19/12.', wiki: 'Brinco_da_Marquesa',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Buiu Muleke Travesso, Cacá Camargo e Tuca Maia.',
          letra: `A minha escola é só felicidade\nInvade seu coração\nCantando nos braços do povo\nOlha o Brinco aí de novo!\n\nDe onde vem a alegria dessa gente?\nUma semente que insiste em brotar\nEstá no olhar infantil\nBorboletas no ar a bailar\nNum lindo arco-íris no céu\nE no circo a chegar\nBasta ter fé e ouvir a voz\nDo bem que existe em nós\n\nVou daqui pra lá e trazer pra cá a bonança\nPois essa vida é um perde e ganha, meu bem\nMas quem batalha sempre alcança\n\nQuero celebrar a vida\nDar valor a quem eu amo\nValeu a pena lutar e se sacrificar\nA vitória vem!\nE hoje, nessa festa colorida\nVamos pra avenida, extravasar\nReceba o meu sorriso\nÉ dia de comemorar`,
          fontesQuesito: [{ nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }, { nome: 'YouTube', url: 'https://www.youtube.com/' }],
        },
      },
    },
    {
      slug: 'primeira-da-cidade-lider', nome: 'Primeira da Cidade Líder', sigla: 'PCL', grupo: 'acesso2', cores: ['#2563eb', '#dc2626'], carnavalesco: 'Pai Léo', dataDesfile: '30/01/2027 (Sábado)', ordem: 9, enredo: 'David Assayag: A Voz da Amazônia', explicacaoEnredo: 'Homenagem ao levantador de toadas David Assayag, celebrando Parintins, a cultura amazônica e os povos indígenas.', sinopseOficial: { divulgada: false }, resumoIA: 'Enredo amazônico assinado por Pai Léo e cantado por Igor Vianna. Ensaio técnico em 08/01.', wiki: 'Primeira_da_Cidade_L%C3%ADder',
      quesitosDados: {
        'samba-enredo': {
          status: 'fontes',
          fontesTexto: 'Compositores: Rafa Cria, Bruno Dallari, Ayr Júnior, Rafael Falanga, Rafael Moreira, Portuga, Vitor Gabriel, Gui Cruz, Luciano Rosa, Darlan Alves, Pai Léo, Rodolfo Minuetto, Rodrigo Minuetto e parceria. Intérprete: Igor Vianna.',
          letra: `Ecoam tambores na ribeira\nToré que clareia o fundo do rio\nDesperta o sobrenatural\nA chama ancestral que o tempo luziu\nE no banzeiro vai descendo o rio mar\nRenasce no sagrado de Anhum\nMelodia incomum\nSateré Mawé\nO meu sangue é Haussá\n\nHey Ah Hey\nEncantaria quando vibram Maracás\nHey Ah Hey\nO meu batuque é Caiapó, é Carajá\n\nDeságua em romaria\nA fé infinita, um pranto que rola\nNossa Senhora do Carmo\nDá vida ao sagrado que se renova\nMe chamam menino David\nA voz de Parintins, dos caboclos em festa\nNo azul das estrelas do céu\nNo vermelho cinzel dessa linda aquarela\nMostrando ao mundo meu valor\nO brilho e a expressão da minha cor\n\nPerreché Tupinambá... Auê Auá (bis)\nA minha voz, treme terra na floresta\nCidade Líder vai incorporar`,
          fontesQuesito: [{ nome: 'SRzd Carnaval SP', url: 'https://www.srzd.com/carnaval/sao-paulo/' }, { nome: 'Liga-SP (Samba 2027)', url: 'https://ligasp.com.br' }],
        },
      },
    },
  ];

  const MANUAL_MAP = Object.fromEntries(MANUAL_2027.map((q) => [q.id, q]));

  const SCHOOLS = RAW_SCHOOLS.map((s) => {
    const ordemDestaque = s.ordemDestaque || DEFAULT_ORDER;
    const quesitos = {};
    MANUAL_2027.forEach((q) => {
      const custom = (s.quesitosDados && s.quesitosDados[q.id]) || {};
      const status = custom.status || 'sem-fontes';
      let fontesTexto = custom.fontesTexto;
      if (!fontesTexto) {
        if (q.id === 'enredo') {
          fontesTexto = `Enredo: "${s.enredo}" (${s.carnavalesco}). ${s.explicacaoEnredo}`;
        } else if (q.visibilidadePadrao === 'desfile') {
          fontesTexto = 'Nenhuma divulgação específica deste quesito foi encontrada nas fontes monitoradas até o momento. Este quesito só pode ser avaliado integralmente na noite do desfile.';
        } else {
          fontesTexto = 'Ainda sem registros específicos deste quesito para 2027 nas fontes monitoradas. Será atualizado conforme a escola divulgar material ou passar pelos ensaios técnicos.';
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
        fontesQuesito: custom.fontesQuesito || [],
        fotos: custom.fotos || [],
      };
    });

    const ensaios = REHEARSALS.filter((r) => r.slug === s.slug);
    const fontes = [
      ...(s.site ? [{ nome: `Site Oficial: ${s.nome}`, url: s.site }] : []),
      { nome: 'Liga-SP Oficial', url: 'https://ligasp.com.br' },
      { nome: 'Manual do Julgador 2027', url: 'https://ligasp.com.br/regulamento-e-manual-do-julgador' },
      { nome: `Wikipedia: ${s.nome}`, url: `https://pt.wikipedia.org/wiki/${s.wiki}` },
      { nome: 'SASP Carnaval', url: 'https://sasp.com.br' },
      { nome: 'SRzd Carnaval SP', url: 'https://www.srzd.com/carnaval/sao-paulo/' },
    ];

    return { ...s, ordemDestaque, quesitos, ensaios, fontes };
  });

  const NEWS = [
    {
      id: 'n1',
      data: '17/12/2026',
      fonte: 'Liga-SP',
      titulo: 'Ensaios técnicos 2027 começam neste sábado (19/12) no Anhembi',
      resumo: 'Sete escolas abrem a temporada gratuita na passarela a partir das 18h25.',
      url: 'https://ligasp.com.br',
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg',
    },
    {
      id: 'n2',
      data: '16/12/2026',
      fonte: 'Mocidade Alegre',
      titulo: 'Mocidade Alegre leva centenário de Ariano Suassuna e a Nau Catarineta',
      resumo: 'Enredo de Caio Araújo e Leonardo Antan já tem apresentação oficial divulgada.',
      url: 'https://www.mocidadealegre.com.br/',
      wikiImagem: 'Mocidade_Alegre',
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg',
    },
    {
      id: 'n3',
      data: '15/12/2026',
      fonte: 'SASP Carnaval',
      titulo: 'Paulo Barros estreia na Estrela do Terceiro Milênio no sábado de Especial',
      resumo: 'Agremiação do Grajaú será a 5ª escola de sábado (06/02) no Anhembi.',
      url: 'https://sasp.com.br',
      wikiImagem: 'Estrela_do_Terceiro_Mil%C3%AAnio',
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg',
    },
    {
      id: 'n4',
      data: '14/12/2026',
      fonte: 'SRzd Carnaval SP',
      titulo: 'Reedições marcam a disputa do Acesso I e II em 2027',
      resumo: 'Rosas de Ouro, Vila Maria, X-9 Paulistana e Peruche resgatam sambas históricos.',
      url: 'https://www.srzd.com/carnaval/sao-paulo/',
      wikiImagem: 'Sociedade_Rosas_de_Ouro',
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Samb%C3%B3dromo_do_Anhembi_%C2%B9%C2%B2.jpg',
    },
  ];

  return { UPDATED_AT, GROUPS, MANUAL_2027, MANUAL_MAP, REHEARSALS, SCHOOLS, NEWS };
})();

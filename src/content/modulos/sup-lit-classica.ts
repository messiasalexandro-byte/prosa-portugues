import type { Modulo } from '../tipos';

const modulo: Modulo = {
  id: 'sup-lit-classica',
  titulo: 'Literatura: do Trovadorismo ao Arcadismo',
  nivel: 'Superior',
  icone: '📜',
  cor: '#A16207',
  resumo: 'Das cantigas medievais aos árcades mineiros: escolas, autores e obras que caem em prova.',
  teoria: [
    {
      h: 'Trovadorismo (Portugal, séc. XII–XV)',
      p: 'Poesia feita para ser cantada, reunida nos <b>cancioneiros</b> (da Ajuda, da Vaticana, da Biblioteca Nacional). Marco: a <b>"Cantiga da Ribeirinha"</b>, de Paio Soares de Taveirós (fins do séc. XII).<ul><li><b>Cantiga de amor</b>: eu lírico masculino; sofrimento (<i>coita</i>) por uma dama inacessível, a "mia senhor"; vassalagem amorosa; origem provençal.</li><li><b>Cantiga de amigo</b>: autor homem, mas <b>eu lírico feminino</b>, que lamenta a ausência do "amigo" (namorado); paralelismo e refrão.</li><li><b>Escárnio</b>: sátira indireta, com ironia e duplo sentido.</li><li><b>Maldizer</b>: sátira direta, às vezes nomeando a vítima e com linguagem grosseira.</li></ul>'
    },
    {
      h: 'Humanismo (séc. XV – início do XVI)',
      p: 'Transição entre a Idade Média teocêntrica e o Renascimento. Marco: <b>1418</b>, quando <b>Fernão Lopes</b> se torna guarda-mor da Torre do Tombo.<ul><li><b>Fernão Lopes</b>: crônica historiográfica (<i>Crônica de D. João I</i>), que valoriza o povo como agente da história.</li><li><b>Gil Vicente</b>: pai do teatro português; autos e farsas que satirizam a sociedade — <i>Auto da barca do inferno</i>, <i>Farsa de Inês Pereira</i>. Usa a redondilha (medida velha).</li><li><b>Poesia palaciana</b>: feita para leitura, reunida no <i>Cancioneiro geral</i> de Garcia de Resende.</li></ul>'
    },
    {
      h: 'Classicismo e Camões',
      p: 'Renascimento português: racionalismo, equilíbrio, imitação dos clássicos greco-latinos. Começa em <b>1527</b>, quando <b>Sá de Miranda</b> volta da Itália com a <b>medida nova</b> (verso <b>decassílabo</b> e o soneto), oposta à medida velha (redondilhas).<br><b>Luís de Camões</b> escreveu lírica (sonetos e redondilhas) e a epopeia <b>"Os Lusíadas"</b> (1572): 10 cantos em oitava rima e decassílabos, celebrando a viagem de Vasco da Gama.<br><i>"Amor é fogo que arde sem se ver, / É ferida que dói e não se sente"</i>'
    },
    {
      h: 'Quinhentismo no Brasil (séc. XVI)',
      p: 'Textos produzidos no Brasil ou sobre ele, sem ainda constituir literatura brasileira propriamente.<ul><li><b>Literatura de informação</b>: relatos de viajantes sobre a terra e os nativos. O principal é a <b>Carta de Pero Vaz de Caminha</b> (1500) ao rei D. Manuel, considerada a "certidão de nascimento" do Brasil.</li><li><b>Literatura de catequese</b>: produzida pelos jesuítas para converter os indígenas. Destaque: <b>José de Anchieta</b> — autos teatrais, poemas e a primeira gramática do tupi.</li></ul>'
    },
    {
      h: 'Barroco (séc. XVII)',
      p: 'Arte do conflito: fé × prazer, céu × terra, efemeridade da vida. Abusa de antíteses, paradoxos e hipérbatos. No Brasil, marco: <i>Prosopopeia</i> (1601), de Bento Teixeira.<ul><li><b>Cultismo</b> (gongorismo): jogo de <b>palavras</b> e imagens; rebuscamento formal.</li><li><b>Conceptismo</b> (quevedismo): jogo de <b>ideias</b> e raciocínios engenhosos.</li></ul><b>Gregório de Matos</b>, o "Boca do Inferno": poesia satírica, lírica e religiosa. <b>Padre Antônio Vieira</b>: sermões conceptistas (<i>Sermão da Sexagésima</i>, <i>Sermão de Santo Antônio aos Peixes</i>).<br><i>"Triste Bahia! Ó quão dessemelhante / Estás e estou do nosso antigo estado!"</i> (Gregório)'
    },
    {
      h: 'Arcadismo: características',
      p: 'Reação ao exagero barroco, sob influência do Iluminismo; volta à simplicidade clássica. No Brasil, marco: <b>1768</b>, com as <i>Obras</i> de Cláudio Manuel da Costa.<ul><li><b>Bucolismo</b>: vida no campo, pastores e ovelhas.</li><li><b>Fugere urbem</b>: "fugir da cidade".</li><li><b>Carpe diem</b>: "aproveite o dia".</li><li><b>Locus amoenus</b>: lugar ameno; <b>aurea mediocritas</b>: vida simples.</li><li><b>Pseudônimos pastoris</b>: o poeta se apresenta como pastor (Glauceste Satúrnio, Dirceu).</li></ul>'
    },
    {
      h: 'Árcades brasileiros e a Inconfidência',
      p: '<ul><li><b>Cláudio Manuel da Costa</b> (Glauceste Satúrnio): sonetos com a paisagem mineira.</li><li><b>Tomás Antônio Gonzaga</b> (Dirceu): <b>"Marília de Dirceu"</b>, liras de amor; também as satíricas <i>Cartas chilenas</i>.</li><li><b>Basílio da Gama</b>: <b>"O Uraguai"</b> (1769), épico sobre a guerra contra os indígenas das Missões.</li><li><b>Santa Rita Durão</b>: <b>"Caramuru"</b> (1781), épico sobre Diogo Álvares Correia na Bahia.</li></ul>Cláudio e Gonzaga participaram da <b>Inconfidência Mineira</b> (1789).<br><i>"Eu, Marília, não sou algum vaqueiro, / Que viva de guardar alheio gado"</i>'
    }
  ],
  exercicios: [
    {
      id: 'lc1',
      t: 'mc',
      q: 'Na cantiga de amigo, o eu lírico é:',
      o: ['masculino, que sofre por uma dama nobre', 'feminino, que lamenta a ausência do amado', 'um narrador que satiriza a corte', 'um pastor que celebra a natureza'],
      a: 1,
      e: 'Embora o autor seja homem, a voz da cantiga de amigo é <b>feminina</b>.'
    },
    {
      id: 'lc2',
      t: 'mc',
      q: 'Qual tipo de cantiga faz sátira <b>direta</b>, às vezes nomeando a pessoa criticada?',
      o: ['cantiga de escárnio', 'cantiga de amor', 'cantiga de maldizer', 'cantiga de amigo'],
      a: 2,
      e: 'O <b>maldizer</b> ataca diretamente; o escárnio critica de modo indireto, com ironia.'
    },
    {
      id: 'lc3',
      t: 'vf',
      q: 'A "Cantiga da Ribeirinha", de Paio Soares de Taveirós, é tradicionalmente considerada o marco inicial do Trovadorismo.',
      a: true,
      e: 'É o texto que a tradição escolar aponta como início da escola.'
    },
    {
      id: 'lc4',
      t: 'mc',
      q: 'Quem é considerado o pai do teatro português, autor do "Auto da barca do inferno"?',
      o: ['Fernão Lopes', 'Gil Vicente', 'Sá de Miranda', 'Garcia de Resende'],
      a: 1,
      e: '<b>Gil Vicente</b> é o grande nome do teatro humanista.'
    },
    {
      id: 'lc5',
      t: 'fill',
      q: 'A "medida nova", trazida da Itália por Sá de Miranda, tem como verso principal o ___ (10 sílabas poéticas).',
      a: ['decassílabo', 'decassílabo heroico', 'verso decassílabo'],
      e: 'A medida nova é o <b>decassílabo</b>; a medida velha são as redondilhas.'
    },
    {
      id: 'lc6',
      t: 'mc',
      q: 'Sobre "Os Lusíadas", é correto afirmar:',
      o: ['tem 10 cantos e narra a viagem de Vasco da Gama às Índias', 'é uma coletânea de sonetos amorosos', 'é um auto teatral satírico', 'foi escrito em redondilha maior'],
      a: 0,
      e: 'Epopeia de <b>10 cantos</b>, em oitavas decassílabas, publicada em 1572.'
    },
    {
      id: 'lc7',
      t: 'mc',
      q: 'A Carta de Pero Vaz de Caminha pertence à:',
      o: ['literatura de catequese', 'poesia palaciana', 'literatura de informação', 'épica árcade'],
      a: 2,
      e: 'Relato de viagem sobre a nova terra: <b>literatura de informação</b>.'
    },
    {
      id: 'lc8',
      t: 'vf',
      q: 'José de Anchieta foi o principal autor da literatura de informação no Brasil.',
      a: false,
      e: 'Anchieta, jesuíta, é o grande nome da literatura de <b>catequese</b>.'
    },
    {
      id: 'lc9',
      t: 'mc',
      q: 'O conceptismo barroco se caracteriza pelo:',
      o: ['jogo de ideias e raciocínios engenhosos', 'rebuscamento de palavras e imagens', 'uso do verso livre', 'retorno à vida pastoril'],
      a: 0,
      e: 'Conceptismo = jogo de <b>ideias</b>; cultismo = jogo de <b>palavras</b>.'
    },
    {
      id: 'lc10',
      t: 'mc',
      q: 'Qual autor barroco ficou conhecido como "Boca do Inferno" por sua poesia satírica?',
      o: ['Padre Antônio Vieira', 'Bento Teixeira', 'Gregório de Matos', 'Basílio da Gama'],
      a: 2,
      e: '<b>Gregório de Matos</b> satirizou a sociedade baiana do séc. XVII.'
    },
    {
      id: 'lc11',
      t: 'fill',
      q: 'O lema árcade que significa "aproveite o dia" é ___.',
      a: ['carpe diem', 'Carpe diem'],
      e: '<b>Carpe diem</b>: viver o presente, pois o tempo passa.'
    },
    {
      id: 'lc12',
      t: 'mc',
      q: 'Dirceu é o pseudônimo pastoril de:',
      o: ['Cláudio Manuel da Costa', 'Tomás Antônio Gonzaga', 'Santa Rita Durão', 'Basílio da Gama'],
      a: 1,
      e: '<b>Tomás Antônio Gonzaga</b> é o Dirceu de "Marília de Dirceu".'
    },
    {
      id: 'lc13',
      t: 'mc',
      q: 'Qual poema épico árcade trata da guerra contra os indígenas das Missões?',
      o: ['Caramuru', 'O Uraguai', 'Prosopopeia', 'Os Lusíadas'],
      a: 1,
      e: '<b>"O Uraguai"</b> (1769), de Basílio da Gama.'
    },
    {
      id: 'lc14',
      t: 'vf',
      q: 'Cláudio Manuel da Costa e Tomás Antônio Gonzaga envolveram-se na Inconfidência Mineira.',
      a: true,
      e: 'Ambos foram presos após a conjuração de 1789.'
    },
    {
      id: 'lc15',
      t: 'ordem',
      q: 'Ordene as escolas literárias cronologicamente.',
      a: ['Trovadorismo', 'Humanismo', 'Classicismo', 'Barroco', 'Arcadismo'],
      e: 'Trovadorismo → Humanismo → Classicismo → Barroco → Arcadismo.'
    }
  ],
};

export default modulo;

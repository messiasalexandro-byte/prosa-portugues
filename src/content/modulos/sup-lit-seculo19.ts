import type { Modulo } from '../tipos';

const modulo: Modulo = {
  id: 'sup-lit-seculo19',
  titulo: 'Literatura: do Romantismo ao Simbolismo',
  nivel: 'Superior',
  icone: '🪶',
  cor: '#9F1239',
  resumo: 'O século XIX na literatura brasileira: Romantismo, Realismo, Naturalismo, Parnasianismo e Simbolismo.',
  teoria: [
    {
      h: 'Romantismo: contexto e poesia',
      p: 'Valoriza o sentimento, o individualismo, a natureza e o nacionalismo. Marco: <b>"Suspiros poéticos e saudades"</b> (1836), de Gonçalves de Magalhães. A poesia costuma ser dividida em três gerações:<ul><li><b>1ª — nacionalista/indianista</b>: <b>Gonçalves Dias</b> ("Canção do exílio", "I-Juca-Pirama").</li><li><b>2ª — ultrarromântica</b> (mal do século): pessimismo, morte, tédio; <b>Álvares de Azevedo</b> (<i>Lira dos vinte anos</i>).</li><li><b>3ª — condoreira</b>: poesia social e abolicionista; <b>Castro Alves</b> ("O navio negreiro").</li></ul><i>"Minha terra tem palmeiras, / Onde canta o Sabiá"</i>'
    },
    {
      h: 'Romantismo: a prosa',
      p: '<b>José de Alencar</b> quis retratar todo o Brasil em romances:<ul><li><b>indianistas</b>: <i>O guarani</i>, <i>Iracema</i>, <i>Ubirajara</i>;</li><li><b>urbanos</b>: <i>Senhora</i>, <i>Lucíola</i>, <i>Diva</i>;</li><li><b>regionalistas</b>: <i>O gaúcho</i>, <i>O sertanejo</i>, <i>Til</i>;</li><li><b>históricos</b>: <i>As minas de prata</i>, <i>A guerra dos mascates</i>.</li></ul><b>Manuel Antônio de Almeida</b> escreveu <i>Memórias de um sargento de milícias</i>, que foge à idealização romântica ao retratar, com humor, as camadas populares do Rio no tempo do rei.'
    },
    {
      h: 'Realismo e Machado de Assis',
      p: 'Reação ao sentimentalismo: objetividade, crítica social, análise psicológica. Marco: <b>"Memórias póstumas de Brás Cubas"</b> (1881), de <b>Machado de Assis</b> — narrado por um "defunto autor", com ironia, digressões e conversa com o leitor.<br>Em <b>"Dom Casmurro"</b> (1899), Bentinho narra sua história com Capitu; a dúvida sobre a traição nunca é resolvida, pois só ouvimos a versão dele.<br><i>"Não tive filhos, não transmiti a nenhuma criatura o legado da nossa miséria."</i> (Brás Cubas)'
    },
    {
      h: 'Naturalismo',
      p: 'Radicaliza o Realismo com base nas ciências do séc. XIX. O ser humano é visto como produto do <b>determinismo</b>: <b>meio</b>, <b>raça</b> e <b>momento histórico</b>. Há zoomorfização, patologias e personagens coletivas.<br><b>Aluísio Azevedo</b> abriu a escola com <i>O mulato</i> (1881) e escreveu <b>"O cortiço"</b> (1890), em que a própria habitação coletiva funciona como personagem que molda o destino de seus moradores.'
    },
    {
      h: 'Parnasianismo',
      p: 'Defende a <b>arte pela arte</b>: culto à forma, rimas ricas, vocabulário raro, preferência pelo soneto e temas da Antiguidade clássica, com impessoalidade. Marco: <i>Fanfarras</i> (1882), de Teófilo Dias.<br>A "tríade parnasiana": <b>Olavo Bilac</b> ("Profissão de fé", "Via Láctea"), <b>Raimundo Correia</b> ("As pombas") e <b>Alberto de Oliveira</b> ("Vaso grego").<br><i>"Ora (direis) ouvir estrelas! Certo / Perdeste o senso!"</i> (Bilac)'
    },
    {
      h: 'Simbolismo',
      p: 'Reação ao materialismo: busca o espiritual, o mistério, o inconsciente. Recursos: <b>musicalidade</b> (aliterações, assonâncias), <b>sinestesia</b> (mistura de sentidos), letras maiúsculas alegorizantes, cor branca e imagens vagas. Marco: <b>"Missal"</b> (prosa poética) e <b>"Broquéis"</b> (poesia), ambos de 1893, de <b>Cruz e Sousa</b>, o "Cisne Negro". Outro nome: <b>Alphonsus de Guimaraens</b> ("Ismália"), poeta da morte da amada.<br><i>"Ó Formas alvas, brancas, Formas claras / De luares, de neves, de neblinas!"</i> (Cruz e Sousa)'
    }
  ],
  exercicios: [
    {
      id: 'l19-1',
      t: 'mc',
      q: 'Qual obra é o marco inicial do Romantismo no Brasil?',
      o: ['Suspiros poéticos e saudades', 'Primeiros cantos', 'Lira dos vinte anos', 'O guarani'],
      a: 0,
      e: '<b>"Suspiros poéticos e saudades"</b> (1836), de Gonçalves de Magalhães.'
    },
    {
      id: 'l19-2',
      t: 'fill',
      q: 'O autor de "Canção do exílio" e "I-Juca-Pirama", da 1ª geração romântica, é ___.',
      a: ['Gonçalves Dias', 'Antônio Gonçalves Dias'],
      e: '<b>Gonçalves Dias</b>, poeta nacionalista e indianista.'
    },
    {
      id: 'l19-3',
      t: 'mc',
      q: 'Pessimismo, tédio, obsessão pela morte e "mal do século" caracterizam qual geração romântica?',
      o: ['nacionalista', 'condoreira', 'ultrarromântica', 'indianista'],
      a: 2,
      e: 'É a 2ª geração, <b>ultrarromântica</b>, de Álvares de Azevedo.'
    },
    {
      id: 'l19-4',
      t: 'mc',
      q: 'Castro Alves, autor de "O navio negreiro", é o grande nome da poesia:',
      o: ['ultrarromântica', 'condoreira', 'parnasiana', 'simbolista'],
      a: 1,
      e: 'Poesia social e abolicionista: geração <b>condoreira</b>.'
    },
    {
      id: 'l19-5',
      t: 'mc',
      q: 'Qual romance de José de Alencar é <b>urbano</b>?',
      o: ['Iracema', 'O sertanejo', 'Senhora', 'As minas de prata'],
      a: 2,
      e: '<b>Senhora</b> retrata a sociedade carioca; os demais são indianista, regionalista e histórico.'
    },
    {
      id: 'l19-6',
      t: 'vf',
      q: '"Memórias de um sargento de milícias" foi escrito por Manuel Antônio de Almeida.',
      a: true,
      e: 'Romance romântico que já retrata as camadas populares com humor.'
    },
    {
      id: 'l19-7',
      t: 'fill',
      q: 'O Realismo brasileiro tem como marco "Memórias póstumas de Brás Cubas", publicado em ___.',
      a: ['1881'],
      e: 'Machado de Assis publicou o romance em livro em <b>1881</b>.'
    },
    {
      id: 'l19-8',
      t: 'mc',
      q: 'Em "Dom Casmurro", a suposta traição de Capitu fica sem resposta porque:',
      o: ['o narrador é onisciente e neutro', 'a história é narrada apenas pelo ponto de vista de Bentinho', 'Capitu narra o próprio julgamento', 'o romance foi deixado inacabado'],
      a: 1,
      e: 'Bentinho é narrador-personagem; só conhecemos a <b>versão dele</b>.'
    },
    {
      id: 'l19-9',
      t: 'mc',
      q: 'A ideia de que o ser humano é determinado pelo meio, pela raça e pelo momento histórico é típica do:',
      o: ['Romantismo', 'Naturalismo', 'Simbolismo', 'Parnasianismo'],
      a: 1,
      e: 'O <b>determinismo</b> é a base do Naturalismo.'
    },
    {
      id: 'l19-10',
      t: 'vf',
      q: '"O cortiço" é um romance naturalista de Aluísio Azevedo.',
      a: true,
      e: 'Publicado em 1890, é a obra-prima do Naturalismo brasileiro.'
    },
    {
      id: 'l19-11',
      t: 'mc',
      q: 'O lema "arte pela arte" e o culto à forma são marcas do:',
      o: ['Parnasianismo', 'Simbolismo', 'Realismo', 'Ultrarromantismo'],
      a: 0,
      e: '<b>Parnasianismo</b>: perfeição formal, rimas ricas, soneto.'
    },
    {
      id: 'l19-12',
      t: 'mc',
      q: 'Qual poeta NÃO pertence à tríade parnasiana?',
      o: ['Olavo Bilac', 'Raimundo Correia', 'Alberto de Oliveira', 'Cruz e Sousa'],
      a: 3,
      e: '<b>Cruz e Sousa</b> é simbolista.'
    },
    {
      id: 'l19-13',
      t: 'vf',
      q: 'O Simbolismo brasileiro começou em 1893, com "Missal" e "Broquéis", de Alphonsus de Guimaraens.',
      a: false,
      e: 'As duas obras são de <b>Cruz e Sousa</b>.'
    },
    {
      id: 'l19-14',
      t: 'mc',
      q: '"Um perfume macio e colorido." A mistura de sensações de sentidos diferentes, cara ao Simbolismo, chama-se:',
      o: ['sinestesia', 'hipérbato', 'antítese', 'onomatopeia'],
      a: 0,
      e: 'Olfato, tato e visão misturados: <b>sinestesia</b>.'
    },
    {
      id: 'l19-15',
      t: 'ordem',
      q: 'Ordene os marcos do século XIX no Brasil cronologicamente.',
      a: ['Suspiros poéticos e saudades', 'Memórias póstumas de Brás Cubas', 'Fanfarras', 'Broquéis'],
      e: '1836 → 1881 → 1882 → 1893.'
    }
  ],
};

export default modulo;

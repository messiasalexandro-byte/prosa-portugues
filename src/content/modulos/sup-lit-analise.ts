import type { Modulo } from '../tipos';

const modulo: Modulo = {
  id: 'sup-lit-analise',
  titulo: 'Gêneros e análise literária',
  nivel: 'Superior',
  icone: '🔍',
  cor: '#4D7C0F',
  resumo: 'Gêneros, narrador, tipos de discurso, métrica, rima e intertextualidade para analisar textos literários.',
  teoria: [
    {
      h: 'Gêneros literários',
      p: '<ul><li><b>Lírico</b>: expressão da subjetividade de um <b>eu lírico</b>; predomina a poesia (soneto, ode, elegia).</li><li><b>Épico/narrativo</b>: um narrador conta uma história com personagens, tempo e espaço (epopeia, romance, conto, novela, crônica).</li><li><b>Dramático</b>: texto feito para ser encenado; a história se desenvolve pelas falas e ações das personagens, sem narrador (tragédia, comédia, auto, farsa).</li></ul>'
    },
    {
      h: 'Elementos da narrativa',
      p: '<b>Narrador</b>: em <b>1ª pessoa</b> é narrador-personagem (participa da história); em <b>3ª pessoa</b> pode ser <b>observador</b> (só relata o que vê) ou <b>onisciente</b> (conhece pensamentos e sentimentos das personagens).<br><b>Personagem plana</b>: simples, previsível, sem mudanças. <b>Redonda</b>: complexa, contraditória, surpreende.<br><b>Tempo cronológico</b>: segue a ordem dos fatos; <b>psicológico</b>: segue a memória e as emoções.<br><b>Espaço</b>: onde a ação ocorre. <b>Enredo</b>: sequência de fatos (situação inicial, conflito, clímax, desfecho).'
    },
    {
      h: 'Discurso direto, indireto e indireto livre',
      p: '<ul><li><b>Direto</b>: reproduz a fala da personagem, com travessão ou aspas e verbo de elocução. <i>Ela disse: — Estou cansada.</i></li><li><b>Indireto</b>: o narrador relata a fala com suas palavras. <i>Ela disse que estava cansada.</i></li><li><b>Indireto livre</b>: a fala ou o pensamento da personagem se mistura à voz do narrador, sem marcas. <i>Ela olhou a pilha de louça. Que cansaço! Ninguém ajudava naquela casa.</i></li></ul>'
    },
    {
      h: 'Verso, estrofe e soneto',
      p: '<b>Verso</b> é cada linha do poema; <b>estrofe</b> é o grupo de versos: <b>dístico</b> (2), <b>terceto</b> (3), <b>quarteto</b> ou <b>quadra</b> (4), quintilha (5), sextilha (6), <b>oitava</b> (8).<br><b>Soneto</b>: 14 versos. O <b>petrarquiano</b> (italiano), o mais comum em português, tem <b>2 quartetos + 2 tercetos</b>. O <b>inglês</b> (shakespeariano) tem <b>3 quartetos + 1 dístico</b>. O último verso, que fecha a ideia, chama-se <b>chave de ouro</b>.'
    },
    {
      h: 'Escansão e metrificação',
      p: 'Escandir é contar as <b>sílabas poéticas</b>: conta-se <b>até a última sílaba tônica</b> do verso, e vogais átonas vizinhas podem se juntar (elisão).<ul><li><b>Redondilha menor</b>: 5 sílabas.</li><li><b>Redondilha maior</b>: 7 — <i>Mi/nha/ ter/ra/ tem/ pal/mei</i>(ras).</li><li><b>Decassílabo</b>: 10 — <i>A/mor/ é/ fo/go/ que ar/de/ sem/ se/ ver</i> ("que ar" forma uma só sílaba).</li><li><b>Alexandrino</b>: 12.</li></ul><b>Verso branco</b>: tem métrica, mas não rima. <b>Verso livre</b>: não segue métrica regular.'
    },
    {
      h: 'Rima',
      p: '<b>Rima rica</b>: entre palavras de <b>classes gramaticais diferentes</b> (estrela/revê-la). <b>Rima pobre</b>: entre palavras da <b>mesma classe</b> (amor/dor).<br>Esquemas:<ul><li><b>AABB</b>: emparelhada.</li><li><b>ABAB</b>: alternada (cruzada).</li><li><b>ABBA</b>: interpolada (oposta).</li></ul>'
    },
    {
      h: 'Eu lírico e intertextualidade',
      p: 'O <b>eu lírico</b> é a voz que fala no poema; não se confunde com o <b>autor</b> (pessoa real). Um poeta homem pode criar um eu lírico feminino, como nas cantigas de amigo.<br><b>Intertextualidade</b> é o diálogo entre textos:<ul><li><b>Paráfrase</b>: retoma o sentido do original, reafirmando-o.</li><li><b>Paródia</b>: retoma para subverter, criticar ou fazer humor.</li><li><b>Epígrafe</b>: citação no início de uma obra ou capítulo.</li><li><b>Alusão</b>: referência breve e indireta a outro texto.</li></ul>'
    }
  ],
  exercicios: [
    {
      id: 'la1',
      t: 'mc',
      q: 'Texto escrito para ser encenado, em que a história avança pelas falas das personagens, pertence ao gênero:',
      o: ['lírico', 'épico', 'dramático', 'narrativo'],
      a: 2,
      e: 'Teatro = gênero <b>dramático</b>.'
    },
    {
      id: 'la2',
      t: 'mc',
      q: 'O narrador que conhece os pensamentos e sentimentos de todas as personagens é:',
      o: ['observador', 'onisciente', 'narrador-personagem', 'eu lírico'],
      a: 1,
      e: 'O narrador <b>onisciente</b> "sabe tudo" sobre as personagens.'
    },
    {
      id: 'la3',
      t: 'vf',
      q: 'Personagem redonda é aquela simples e previsível, que não muda ao longo da narrativa.',
      a: false,
      e: 'Essa é a personagem <b>plana</b>; a redonda é complexa e surpreende.'
    },
    {
      id: 'la5',
      t: 'mc',
      q: '"O menino respondeu que não tinha visto nada." Qual é o tipo de discurso?',
      o: ['direto', 'indireto', 'indireto livre', 'nenhum'],
      a: 1,
      e: 'O narrador relata a fala com suas palavras, com "que": discurso <b>indireto</b>.'
    },
    {
      id: 'la6',
      t: 'mc',
      q: '"O vaqueiro olhou o céu limpo. Chuva, quando viria? Ia morrer ali, com os meninos?" As perguntas finais exemplificam o discurso:',
      o: ['direto', 'indireto', 'indireto livre', 'dramático'],
      a: 2,
      e: 'O pensamento da personagem se mistura à voz do narrador, sem marcas: <b>indireto livre</b>.'
    },
    {
      id: 'la7',
      t: 'fill',
      q: 'Uma estrofe de três versos chama-se ___.',
      a: ['terceto'],
      e: '2 versos: dístico; 3: <b>terceto</b>; 4: quarteto.'
    },
    {
      id: 'la8',
      t: 'mc',
      q: 'O soneto petrarquiano é formado por:',
      o: ['3 quartetos e 1 dístico', '2 quartetos e 2 tercetos', '4 tercetos e 1 dístico', '2 oitavas'],
      a: 1,
      e: '<b>2 quartetos + 2 tercetos</b> = 14 versos. O inglês tem 3 quartetos e 1 dístico.'
    },
    {
      id: 'la9',
      t: 'vf',
      q: 'Na escansão, contam-se as sílabas poéticas até a última sílaba tônica do verso.',
      a: true,
      e: 'As sílabas átonas finais não entram na contagem.'
    },
    {
      id: 'la10',
      t: 'mc',
      q: '"Minha terra tem palmeiras" tem 7 sílabas poéticas. Esse verso é uma:',
      o: ['redondilha menor', 'redondilha maior', 'decassílabo', 'alexandrino'],
      a: 1,
      e: 'Mi/nha/ ter/ra/ tem/ pal/<b>mei</b>(ras): 7 sílabas = <b>redondilha maior</b>.'
    },
    {
      id: 'la11',
      t: 'fill',
      q: 'O verso de 12 sílabas poéticas chama-se ___.',
      a: ['alexandrino', 'dodecassílabo'],
      e: '12 sílabas: <b>alexandrino</b>.'
    },
    {
      id: 'la12',
      t: 'mc',
      q: 'Verso que segue métrica regular, mas não tem rima, é chamado de:',
      o: ['verso livre', 'verso branco', 'redondilha', 'verso rico'],
      a: 1,
      e: '<b>Verso branco</b>: tem métrica, sem rima. Verso livre não tem métrica fixa.'
    },
    {
      id: 'la13',
      t: 'mc',
      q: 'Num quarteto, o 1º verso rima com o 4º e o 2º com o 3º. O esquema é:',
      o: ['AABB', 'ABAB', 'ABBA', 'ABCA'],
      a: 2,
      e: '<b>ABBA</b>: rima interpolada (oposta).'
    },
    {
      id: 'la14',
      t: 'vf',
      q: 'A rima entre "amor" e "dor" (dois substantivos) é uma rima rica.',
      a: false,
      e: 'Mesma classe gramatical: rima <b>pobre</b>.'
    },
    {
      id: 'la15',
      t: 'mc',
      q: 'Um texto que retoma um poema famoso para ridicularizá-lo ou subverter seu sentido faz uma:',
      o: ['paráfrase', 'epígrafe', 'paródia', 'alusão'],
      a: 2,
      e: 'Subverter com humor ou crítica: <b>paródia</b>. A paráfrase reafirma o original.'
    },
    {
      id: 'la16',
      t: 'ordem',
      q: 'Ordene os versos do menor para o maior número de sílabas poéticas.',
      a: ['redondilha menor', 'redondilha maior', 'decassílabo', 'alexandrino'],
      e: '5 → 7 → 10 → 12 sílabas.'
    }
  ],
};

export default modulo;

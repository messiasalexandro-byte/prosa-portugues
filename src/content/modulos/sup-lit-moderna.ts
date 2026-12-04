import type { Modulo } from '../tipos';

const modulo: Modulo = {
  id: 'sup-lit-moderna',
  titulo: 'Literatura: Modernismo e contemporâneos',
  nivel: 'Superior',
  icone: '🏙️',
  cor: '#1D4ED8',
  resumo: 'Do Pré-Modernismo à literatura contemporânea, com Fernando Pessoa e Saramago em Portugal.',
  teoria: [
    {
      h: 'Pré-Modernismo (1902–1922)',
      p: 'Período de transição que denuncia a realidade social brasileira.<ul><li><b>Euclides da Cunha</b>: <b>"Os sertões"</b> (1902), sobre a Guerra de Canudos — "a terra", "o homem", "a luta".</li><li><b>Lima Barreto</b>: <i>Triste fim de Policarpo Quaresma</i>, crítica ao nacionalismo ufanista e à República.</li><li><b>Monteiro Lobato</b>: <i>Urupês</i> e a figura do Jeca Tatu.</li><li><b>Augusto dos Anjos</b>: <i>Eu</i> (1912), poesia com vocabulário científico e visão mórbida.</li></ul><i>"Vês?! Ninguém assistiu ao formidável / Enterro de tua última quimera."</i> (Augusto dos Anjos)'
    },
    {
      h: 'Semana de 1922 e a 1ª fase',
      p: 'A <b>Semana de Arte Moderna</b> ocorreu em fevereiro de 1922, no Theatro Municipal de São Paulo. A 1ª fase (1922–1930) é a mais radical: ruptura com o passado, verso livre, humor, linguagem coloquial, nacionalismo crítico.<ul><li><b>Mário de Andrade</b>: <i>Pauliceia desvairada</i> e <b>"Macunaíma"</b> (1928), "o herói sem nenhum caráter".</li><li><b>Oswald de Andrade</b>: <i>Manifesto da Poesia Pau-Brasil</i> e <b>Manifesto Antropófago</b> (1928) — "devorar" a cultura estrangeira e criar algo brasileiro. <i>"Tupi or not tupi, that is the question."</i></li><li><b>Manuel Bandeira</b>: "Os sapos", lido na Semana, satiriza os parnasianos.</li></ul>'
    },
    {
      h: '2ª fase (Geração de 30): o romance',
      p: 'Fase de consolidação: o <b>romance regionalista</b> de denúncia social, sobretudo nordestino (seca, coronelismo, miséria).<ul><li><b>Rachel de Queiroz</b>: <b>"O quinze"</b> (1930), sobre a seca de 1915.</li><li><b>Graciliano Ramos</b>: <b>"Vidas secas"</b> (1938), com Fabiano, Sinhá Vitória e a cachorra Baleia; também <i>São Bernardo</i>.</li><li><b>Jorge Amado</b>: <i>Capitães da areia</i>, <i>Gabriela, cravo e canela</i>.</li><li><b>José Lins do Rego</b>: ciclo da cana-de-açúcar — <i>Menino de engenho</i>, <i>Fogo morto</i>.</li></ul>'
    },
    {
      h: '2ª fase: a poesia',
      p: '<ul><li><b>Carlos Drummond de Andrade</b>: ironia, "gauche" diante do mundo, questões sociais e existenciais; <i>Alguma poesia</i>, <i>Sentimento do mundo</i>, <i>A rosa do povo</i>.</li><li><b>Cecília Meireles</b>: lirismo intimista, musical, marcado pela fugacidade do tempo; <i>Romanceiro da Inconfidência</i>.</li><li><b>Vinicius de Moraes</b>: começou com poesia religiosa e voltou-se ao amor e ao cotidiano; mestre do soneto ("Soneto de fidelidade").</li></ul>'
    },
    {
      h: 'Geração de 45 (3ª fase)',
      p: 'Pesquisa formal e de linguagem, prosa intimista e universal.<ul><li><b>Guimarães Rosa</b>: <b>"Grande sertão: veredas"</b> (1956), monólogo de Riobaldo; neologismos e o sertão como espaço universal.</li><li><b>Clarice Lispector</b>: romance introspectivo, fluxo de consciência e <b>epifania</b>; <i>A hora da estrela</i> (Macabéa), <i>A paixão segundo G.H.</i></li><li><b>João Cabral de Melo Neto</b>: poesia objetiva, "engenheira", antilírica; <b>"Morte e vida severina"</b>, auto de Natal pernambucano sobre o retirante Severino.</li></ul>'
    },
    {
      h: 'Panorama contemporâneo',
      p: '<ul><li><b>Concretismo</b> (anos 1950): poema como objeto visual; abandona o verso e explora o espaço da página. Nomes: Augusto e Haroldo de Campos, Décio Pignatari.</li><li><b>Ferreira Gullar</b>: participou do concretismo, liderou o neoconcretismo e depois fez poesia engajada; <i>Poema sujo</i>.</li><li><b>Conceição Evaristo</b>: criou o conceito de <b>escrevivência</b> — escrita nascida da vivência, em especial das mulheres negras; <i>Ponciá Vicêncio</i>, <i>Olhos d\'água</i>.</li></ul>'
    },
    {
      h: 'Portugal: Pessoa e Saramago',
      p: '<b>Fernando Pessoa</b> criou <b>heterônimos</b>, poetas com biografia e estilo próprios:<ul><li><b>Alberto Caeiro</b>: o mestre; poeta da natureza e das sensações, antimetafísico.</li><li><b>Ricardo Reis</b>: odes clássicas, <i>carpe diem</i>, serenidade epicurista.</li><li><b>Álvaro de Campos</b>: engenheiro; futurista e depois angustiado ("Ode triunfal", "Tabacaria").</li></ul><i>"O poeta é um fingidor. / Finge tão completamente / Que chega a fingir que é dor / A dor que deveras sente."</i><br><b>José Saramago</b> recebeu o <b>Nobel de Literatura em 1998</b>, o primeiro em língua portuguesa; <i>Ensaio sobre a cegueira</i>, <i>Memorial do convento</i>.'
    }
  ],
  exercicios: [
    {
      id: 'lm1',
      t: 'mc',
      q: '"Os sertões", sobre a Guerra de Canudos, foi escrito por:',
      o: ['Lima Barreto', 'Euclides da Cunha', 'Monteiro Lobato', 'Graça Aranha'],
      a: 1,
      e: '<b>Euclides da Cunha</b> publicou "Os sertões" em 1902.'
    },
    {
      id: 'lm2',
      t: 'vf',
      q: 'Augusto dos Anjos, autor de "Eu", usava vocabulário científico e temas mórbidos.',
      a: true,
      e: 'Sua poesia mistura ciência, decomposição e angústia.'
    },
    {
      id: 'lm3',
      t: 'fill',
      q: 'A Semana de Arte Moderna aconteceu em fevereiro de ___, no Theatro Municipal de São Paulo.',
      a: ['1922'],
      e: 'A Semana de <b>1922</b> é o marco do Modernismo brasileiro.'
    },
    {
      id: 'lm4',
      t: 'mc',
      q: '"Macunaíma, o herói sem nenhum caráter" é obra de:',
      o: ['Oswald de Andrade', 'Manuel Bandeira', 'Mário de Andrade', 'Graciliano Ramos'],
      a: 2,
      e: '<b>Mário de Andrade</b> publicou "Macunaíma" em 1928.'
    },
    {
      id: 'lm5',
      t: 'mc',
      q: 'A proposta de "devorar" a cultura estrangeira para produzir uma arte brasileira está no:',
      o: ['Manifesto Antropófago', 'Manifesto Neoconcreto', 'Prefácio interessantíssimo', 'Manifesto Futurista'],
      a: 0,
      e: 'O <b>Manifesto Antropófago</b> (1928) é de Oswald de Andrade.'
    },
    {
      id: 'lm6',
      t: 'mc',
      q: 'Fabiano, Sinhá Vitória e a cachorra Baleia são personagens de:',
      o: ['O quinze', 'Vidas secas', 'Menino de engenho', 'Capitães da areia'],
      a: 1,
      e: '<b>"Vidas secas"</b> (1938), de Graciliano Ramos.'
    },
    {
      id: 'lm7',
      t: 'fill',
      q: 'A autora de "O quinze" (1930), romance sobre a seca no Ceará, é ___.',
      a: ['Rachel de Queiroz', 'Raquel de Queiroz', 'Rachel de Queirós'],
      e: '<b>Rachel de Queiroz</b> estreou com esse romance aos 19 anos.'
    },
    {
      id: 'lm8',
      t: 'mc',
      q: 'O "ciclo da cana-de-açúcar", com "Menino de engenho" e "Fogo morto", é de:',
      o: ['Jorge Amado', 'José Lins do Rego', 'Érico Veríssimo', 'Graciliano Ramos'],
      a: 1,
      e: '<b>José Lins do Rego</b> retratou a decadência dos engenhos.'
    },
    {
      id: 'lm9',
      t: 'mc',
      q: 'Riobaldo é o narrador de:',
      o: ['A hora da estrela', 'Morte e vida severina', 'Grande sertão: veredas', 'São Bernardo'],
      a: 2,
      e: '<b>"Grande sertão: veredas"</b> (1956), de Guimarães Rosa.'
    },
    {
      id: 'lm10',
      t: 'vf',
      q: '"Morte e vida severina", que acompanha o retirante Severino, foi escrito por Clarice Lispector.',
      a: false,
      e: 'É de <b>João Cabral de Melo Neto</b>.'
    },
    {
      id: 'lm11',
      t: 'mc',
      q: 'O conceito de "escrevivência" foi criado por:',
      o: ['Cecília Meireles', 'Conceição Evaristo', 'Clarice Lispector', 'Rachel de Queiroz'],
      a: 1,
      e: '<b>Conceição Evaristo</b>: a escrita nascida da vivência.'
    },
    {
      id: 'lm12',
      t: 'mc',
      q: 'Qual heterônimo de Fernando Pessoa é o "mestre", poeta da natureza e das sensações?',
      o: ['Álvaro de Campos', 'Ricardo Reis', 'Alberto Caeiro', 'Bernardo Soares'],
      a: 2,
      e: '<b>Alberto Caeiro</b>, autor de "O guardador de rebanhos".'
    },
    {
      id: 'lm13',
      t: 'vf',
      q: 'José Saramago foi o primeiro escritor de língua portuguesa a receber o Nobel de Literatura, em 1998.',
      a: true,
      e: 'Recebeu o prêmio em <b>1998</b>.'
    },
    {
      id: 'lm14',
      t: 'mc',
      q: 'O movimento dos anos 1950 que abandona o verso e explora o espaço visual da página é o:',
      o: ['Concretismo', 'Simbolismo', 'Parnasianismo', 'Pré-Modernismo'],
      a: 0,
      e: '<b>Concretismo</b>, dos irmãos Campos e Décio Pignatari.'
    },
    {
      id: 'lm15',
      t: 'ordem',
      q: 'Ordene as obras pela data de publicação.',
      a: ['Os sertões', 'Macunaíma', 'O quinze', 'Vidas secas', 'Grande sertão: veredas'],
      e: '1902 → 1928 → 1930 → 1938 → 1956.'
    }
  ],
};

export default modulo;

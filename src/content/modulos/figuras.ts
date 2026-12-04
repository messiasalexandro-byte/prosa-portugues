import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "figuras",
  "titulo": "Figuras de linguagem",
  "nivel": "Avançado",
  "icone": "❦",
  "cor": "#C026D3",
  "resumo": "Metáfora, metonímia, hipérbole, ironia e outras — para ler e escrever com mais força.",
  "teoria": [
    {
      "h": "Metáfora × comparação",
      "p": "<b>Comparação</b> usa conectivo (como, tal qual, feito): \"Forte <b>como</b> um touro.\"\n        <br><b>Metáfora</b> é a comparação sem conectivo: \"Você é o sol da minha vida.\""
    },
    {
      "h": "Metonímia",
      "p": "Troca de uma palavra por outra com a qual tem relação próxima:\n        <ul><li>autor pela obra: \"Li Machado de Assis.\"</li><li>recipiente pelo conteúdo: \"Bebeu dois copos.\"</li><li>marca pelo produto: \"Comprei uma gilete.\"</li></ul>"
    },
    {
      "h": "Hipérbole × eufemismo",
      "p": "<b>Hipérbole</b> exagera: \"Já te disse um milhão de vezes.\"\n        <br><b>Eufemismo</b> suaviza: \"Ele faltou com a verdade\" (mentiu); \"partiu desta para melhor\" (morreu)."
    },
    {
      "h": "Ironia, antítese e paradoxo",
      "p": "<b>Ironia</b>: diz o contrário do que se pensa. \"Que aluno exemplar! Faltou o mês inteiro.\"\n        <br><b>Antítese</b>: aproxima ideias opostas. \"Riso e choro se misturavam.\"\n        <br><b>Paradoxo</b>: une opostos numa ideia que parece impossível. \"Um silêncio ensurdecedor.\""
    },
    {
      "h": "Som e vida",
      "p": "<b>Prosopopeia</b> (personificação): dá ações humanas a seres inanimados. \"O vento sussurrava.\"\n        <br><b>Onomatopeia</b>: imita sons. \"O tique-taque do relógio.\"\n        <br><b>Aliteração</b>: repete sons consonantais. \"O rato roeu a roupa do rei de Roma.\""
    }
  ],
  "exercicios": [
    {
      "id": "fg1",
      "t": "mc",
      "q": "\"Você é uma flor.\" Qual figura?",
      "o": [
        "metáfora",
        "comparação",
        "hipérbole",
        "ironia"
      ],
      "a": 0,
      "e": "Comparação implícita, sem conectivo: <b>metáfora</b>."
    },
    {
      "id": "fg2",
      "t": "mc",
      "q": "\"Ela é delicada como uma flor.\" Qual figura?",
      "o": [
        "comparação",
        "metáfora",
        "metonímia",
        "eufemismo"
      ],
      "a": 0,
      "e": "Há conectivo (<b>como</b>): comparação."
    },
    {
      "id": "fg3",
      "t": "mc",
      "q": "\"Estou morrendo de fome.\" Qual figura?",
      "o": [
        "hipérbole",
        "eufemismo",
        "antítese",
        "prosopopeia"
      ],
      "a": 0,
      "e": "Exagero intencional: <b>hipérbole</b>."
    },
    {
      "id": "fg4",
      "t": "mc",
      "q": "\"Li Jorge Amado nas férias.\" Qual figura?",
      "o": [
        "metonímia",
        "metáfora",
        "ironia",
        "paradoxo"
      ],
      "a": 0,
      "e": "O autor no lugar da obra: <b>metonímia</b>."
    },
    {
      "id": "fg5",
      "t": "mc",
      "q": "\"Ele faltou com a verdade.\" (= mentiu) Qual figura?",
      "o": [
        "eufemismo",
        "hipérbole",
        "metáfora",
        "aliteração"
      ],
      "a": 0,
      "e": "Suaviza uma ideia desagradável: <b>eufemismo</b>."
    },
    {
      "id": "fg6",
      "t": "mc",
      "q": "\"As árvores dançavam com o vento.\" Qual figura?",
      "o": [
        "prosopopeia",
        "metonímia",
        "comparação",
        "antítese"
      ],
      "a": 0,
      "e": "Ação humana (dançar) atribuída às árvores: <b>prosopopeia</b>."
    },
    {
      "id": "fg7",
      "t": "mc",
      "q": "\"Que menino educado! Chutou a porta e saiu.\" Qual figura?",
      "o": [
        "ironia",
        "eufemismo",
        "metáfora",
        "hipérbole"
      ],
      "a": 0,
      "e": "Diz o contrário do que pensa: <b>ironia</b>."
    },
    {
      "id": "fg8",
      "t": "mc",
      "q": "\"O tique-taque do relógio me acordou.\" Qual figura?",
      "o": [
        "onomatopeia",
        "aliteração",
        "prosopopeia",
        "metonímia"
      ],
      "a": 0,
      "e": "Imitação de som: <b>onomatopeia</b>."
    },
    {
      "id": "fg9",
      "t": "mc",
      "q": "\"Riso e choro se misturavam na despedida.\" Qual figura?",
      "o": [
        "antítese",
        "paradoxo",
        "ironia",
        "metonímia"
      ],
      "a": 0,
      "e": "Ideias opostas lado a lado, sem contradição lógica: <b>antítese</b>."
    },
    {
      "id": "fg10",
      "t": "mc",
      "q": "\"Era um silêncio ensurdecedor.\" Qual figura?",
      "o": [
        "paradoxo",
        "metáfora",
        "eufemismo",
        "prosopopeia"
      ],
      "a": 0,
      "e": "Silêncio não ensurdece: opostos fundidos numa só ideia — <b>paradoxo</b>."
    },
    {
      "id": "fg-v1",
      "t": "vf",
      "q": "A comparação usa conectivo, como \"como\" ou \"tal qual\".",
      "a": true,
      "e": "Sem conectivo, vira metáfora."
    },
    {
      "id": "fg-v2",
      "t": "vf",
      "q": "Eufemismo é um exagero intencional.",
      "a": false,
      "e": "Exagero é <b>hipérbole</b>; eufemismo suaviza."
    }
  ]
};

export default modulo;

import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "estilo",
  "titulo": "Estilo e clareza",
  "nivel": "Avançado",
  "icone": "✎",
  "cor": "#475569",
  "resumo": "Pleonasmo, ambiguidade, \"a nível de\" e outros vícios que enfraquecem o texto.",
  "teoria": [
    {
      "h": "Pleonasmo vicioso",
      "p": "Repetição inútil de ideia:\n        <br><span class=\"ex no\">✘ subir para cima</span> <span class=\"ex no\">✘ entrar para dentro</span> <span class=\"ex no\">✘ elo de ligação</span> <span class=\"ex no\">✘ encarar de frente</span><br><span class=\"ex no\">✘ há anos atrás</span> <span class=\"ex no\">✘ surpresa inesperada</span> <span class=\"ex no\">✘ planejar antecipadamente</span> <span class=\"ex no\">✘ outra alternativa</span>\n        <br>Em literatura, o pleonasmo pode ser intencional (de estilo): \"Vi com meus próprios olhos\"."
    },
    {
      "h": "Ambiguidade",
      "p": "Frase com dois sentidos possíveis:\n        <br>\"O policial prendeu o ladrão <b>em sua casa</b>.\" — na casa de quem?\n        <br>Reescreva: \"O policial prendeu o ladrão na casa dele (do ladrão).\""
    },
    {
      "h": "\"A nível de\"",
      "p": "<span class=\"ex no\">✘ A nível de empresa, crescemos.</span><br><span class=\"ex ok\">✔ Em nível de empresa / No âmbito da empresa, crescemos.</span>\n        <br>\"Ao nível de\" só no sentido de altura: \"ao nível do mar\"."
    },
    {
      "h": "Cacofonia e eco",
      "p": "<b>Cacofonia</b>: som feio ou ridículo da junção de palavras: \"bo<b>ca dela</b>\", \"<b>por cada</b>\", \"ela <b>tinha</b>\".\n        <br><b>Eco</b>: rimas involuntárias: \"A <b>ação</b> da <b>população</b> causou <b>comoção</b>.\""
    },
    {
      "h": "Clareza acima de tudo",
      "p": "<ul><li>Prefira frases curtas: uma ideia por frase.</li>\n        <li>Prefira a ordem direta: sujeito + verbo + complemento.</li>\n        <li>Corte palavras vazias: \"no sentido de\", \"de forma que\", \"questão de\".</li>\n        <li>Prefira a voz ativa: \"A equipe aprovou o plano\" em vez de \"O plano foi aprovado pela equipe\".</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "es1",
      "t": "mc",
      "q": "Qual expressão NÃO é pleonasmo vicioso?",
      "o": [
        "descer as escadas",
        "subir para cima",
        "elo de ligação",
        "surpresa inesperada"
      ],
      "a": 0,
      "e": "\"Descer as escadas\" não repete a ideia. As demais são redundantes."
    },
    {
      "id": "es2",
      "t": "mc",
      "q": "Qual frase está adequada à norma-padrão?",
      "o": [
        "Em nível nacional, o índice caiu.",
        "A nível nacional, o índice caiu."
      ],
      "a": 0,
      "e": "Use <b>em nível de</b> (ou \"no âmbito\"). \"A nível de\" é condenado pela norma."
    },
    {
      "id": "es3",
      "t": "mc",
      "q": "\"Vou estar verificando e vou estar retornando.\" Qual a melhor reescrita?",
      "o": [
        "Vou verificar e retorno em seguida.",
        "Vou estar verificando e retornando.",
        "Estarei verificando e estarei retornando.",
        "Vou estar a verificar e retornar."
      ],
      "a": 0,
      "e": "Corte o gerundismo: <b>vou verificar</b> e retorno."
    },
    {
      "id": "es4",
      "t": "mc",
      "q": "\"A mãe falou com a filha sobre seu namorado.\" Qual o problema?",
      "o": [
        "Ambiguidade",
        "Pleonasmo",
        "Cacofonia",
        "Erro de concordância"
      ],
      "a": 0,
      "e": "\"Seu namorado\" pode ser da mãe ou da filha: <b>ambiguidade</b>."
    },
    {
      "id": "es5",
      "t": "mc",
      "q": "Qual expressão é redundante?",
      "o": [
        "há dez anos atrás",
        "há dez anos",
        "dez anos atrás",
        "faz dez anos"
      ],
      "a": 0,
      "e": "<b>Há</b> e <b>atrás</b> indicam passado: usar os dois é pleonasmo."
    },
    {
      "id": "es6",
      "t": "mc",
      "q": "Em \"Beijei a boca dela\", que vício de linguagem aparece?",
      "o": [
        "Cacofonia",
        "Eco",
        "Pleonasmo",
        "Gerundismo"
      ],
      "a": 0,
      "e": "A junção \"bo<b>ca dela</b>\" forma um som desagradável (\"cadela\"): <b>cacofonia</b>."
    },
    {
      "id": "es7",
      "t": "mc",
      "q": "Qual opção é mais clara e direta?",
      "o": [
        "A diretoria aprovou o orçamento.",
        "O orçamento foi aprovado por parte da diretoria.",
        "No que tange ao orçamento, houve a aprovação dele por parte da diretoria.",
        "Foi aprovado, pela diretoria, no sentido do orçamento."
      ],
      "a": 0,
      "e": "Ordem direta e voz ativa: sujeito + verbo + complemento."
    },
    {
      "id": "es-v1",
      "t": "vf",
      "q": "\"Elo de ligação\" é um pleonasmo vicioso.",
      "a": true,
      "e": "Todo elo liga: a ideia se repete."
    },
    {
      "id": "es-v2",
      "t": "vf",
      "q": "Na voz ativa, o sujeito pratica a ação.",
      "a": true,
      "e": "A equipe (sujeito) aprovou o plano."
    },
    {
      "id": "es-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "A",
        "nível",
        "de",
        "empresa,",
        "crescemos."
      ],
      "a": 0,
      "correcao": "Em",
      "e": "Use <b>em nível de</b>, não \"a nível de\"."
    },
    {
      "id": "es-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Vamos",
        "subir",
        "para",
        "cima."
      ],
      "a": 3,
      "correcao": "Vamos subir. (sem \"para cima\")",
      "e": "Quem sobe só pode ir para cima: pleonasmo."
    },
    {
      "id": "es-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "A",
        "equipe",
        "aprovou",
        "o",
        "plano."
      ],
      "e": "Ordem direta: sujeito + verbo + complemento."
    }
  ]
};

export default modulo;

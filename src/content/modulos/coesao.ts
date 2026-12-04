import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "coesao",
  "titulo": "Coesão e conectivos",
  "nivel": "Intermediário",
  "icone": "∞",
  "cor": "#0D9488",
  "resumo": "Como ligar ideias: conectivos certos, retomadas e o uso de \"onde\" e \"o mesmo\".",
  "teoria": [
    {
      "h": "O que é coesão",
      "p": "É a \"costura\" do texto: as palavras que ligam frases e parágrafos e retomam o que já foi dito. Sem coesão, o texto vira uma lista de frases soltas."
    },
    {
      "h": "Conectivos e o que eles indicam",
      "p": "<ul>\n        <li><b>Adição</b>: e, também, além disso, não só… mas também.</li>\n        <li><b>Oposição</b>: mas, porém, contudo, todavia, no entanto, entretanto.</li>\n        <li><b>Concessão</b>: embora, ainda que, apesar de, mesmo que.</li>\n        <li><b>Causa</b>: porque, pois, já que, visto que, uma vez que.</li>\n        <li><b>Conclusão</b>: portanto, logo, por isso, assim, dessa forma.</li>\n        <li><b>Condição</b>: se, caso, desde que.</li>\n        <li><b>Finalidade</b>: para que, a fim de que.</li>\n        <li><b>Tempo</b>: quando, enquanto, assim que, logo que.</li></ul>"
    },
    {
      "h": "Embora × apesar de",
      "p": "<b>Embora</b> pede verbo no subjuntivo: <span class=\"ex ok\">✔ Embora estivesse cansado, foi trabalhar.</span> <span class=\"ex no\">✘ Embora estava cansado</span>\n        <br><b>Apesar de</b> vem com substantivo ou infinitivo: <span class=\"ex ok\">✔ Apesar do cansaço, foi trabalhar.</span> <span class=\"ex ok\">✔ Apesar de estar cansado…</span>"
    },
    {
      "h": "Retomar sem repetir",
      "p": "Use pronomes, sinônimos e expressões que resumem:\n        <br>\"Machado de Assis nasceu no Rio. <b>O escritor</b> fundou a Academia Brasileira de Letras, e <b>sua</b> obra é estudada até hoje.\"\n        <br>Evite \"o mesmo\" como pronome: <span class=\"ex no\">✘ Verifique se o mesmo está parado.</span> <span class=\"ex ok\">✔ Verifique se ele está parado.</span>"
    },
    {
      "h": "ONDE só para lugar",
      "p": "<b>Onde</b> retoma lugar físico. Para tempo, situação ou ideia, use <b>em que</b> ou <b>no qual</b>:\n        <br><span class=\"ex ok\">✔ A cidade onde nasci.</span><br><span class=\"ex ok\">✔ Foi uma época em que tudo mudou.</span> <span class=\"ex no\">✘ Foi uma época onde tudo mudou.</span>"
    }
  ],
  "exercicios": [
    {
      "id": "co1",
      "t": "mc",
      "q": "Estudou muito; ___, foi aprovado.",
      "o": [
        "portanto",
        "contudo",
        "embora",
        "caso"
      ],
      "a": 0,
      "e": "Relação de conclusão: <b>portanto</b>."
    },
    {
      "id": "co2",
      "t": "mc",
      "q": "Saiu cedo, ___ chegou atrasado.",
      "o": [
        "mas",
        "portanto",
        "pois",
        "logo"
      ],
      "a": 0,
      "e": "Ideia contrária à esperada: oposição — <b>mas</b>."
    },
    {
      "id": "co3",
      "t": "mc",
      "q": "___ estivesse cansado, terminou o trabalho.",
      "o": [
        "Embora",
        "Porque",
        "Portanto",
        "Assim que"
      ],
      "a": 0,
      "e": "Concessão com verbo no subjuntivo: <b>embora</b> estivesse."
    },
    {
      "id": "co4",
      "t": "mc",
      "q": "Qual conectivo indica condição?",
      "o": [
        "caso",
        "contudo",
        "portanto",
        "embora"
      ],
      "a": 0,
      "e": "<b>Caso</b> chova, ficaremos em casa."
    },
    {
      "id": "co5",
      "t": "mc",
      "q": "\"Não fui à aula, pois estava doente.\" O \"pois\" indica:",
      "o": [
        "causa",
        "oposição",
        "conclusão",
        "finalidade"
      ],
      "a": 0,
      "e": "\"Pois\" antes do verbo explica o motivo: <b>causa</b>."
    },
    {
      "id": "co6",
      "t": "mc",
      "q": "Qual frase está adequada à norma-padrão?",
      "o": [
        "Antes de entrar no elevador, verifique se ele está parado.",
        "Antes de entrar no elevador, verifique se o mesmo está parado."
      ],
      "a": 0,
      "e": "Evite \"o mesmo\" como pronome; use <b>ele</b>."
    },
    {
      "id": "co7",
      "t": "mc",
      "q": "Qual frase está adequada à norma-padrão?",
      "o": [
        "Foi uma época em que tudo mudou.",
        "Foi uma época onde tudo mudou."
      ],
      "a": 0,
      "e": "<b>Onde</b> só retoma lugar. Para tempo: <b>em que</b>."
    },
    {
      "id": "co8",
      "t": "mc",
      "q": "Escolha o trecho com melhor coesão:",
      "o": [
        "Comprei um livro. Ele é ótimo, e já o li duas vezes.",
        "Comprei um livro. O livro é ótimo, e já li o livro duas vezes.",
        "Comprei um livro. O mesmo é ótimo, e já li o mesmo duas vezes."
      ],
      "a": 0,
      "e": "Pronomes (<b>ele</b>, <b>o</b>) retomam sem repetir."
    },
    {
      "id": "co-v1",
      "t": "vf",
      "q": "\"Contudo\" e \"no entanto\" expressam oposição.",
      "a": true,
      "e": "Ambos equivalem a \"mas\"."
    },
    {
      "id": "co-v2",
      "t": "vf",
      "q": "\"Portanto\" introduz uma causa.",
      "a": false,
      "e": "<b>Portanto</b> introduz conclusão."
    },
    {
      "id": "co-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Embora",
        "estava",
        "cansado,",
        "ele",
        "foi",
        "trabalhar."
      ],
      "a": 1,
      "correcao": "estivesse",
      "e": "<b>Embora</b> pede subjuntivo: embora estivesse."
    },
    {
      "id": "co-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Choveu",
        "muito;",
        "por",
        "isso,",
        "o",
        "jogo",
        "foi",
        "adiado."
      ],
      "e": "<b>Por isso</b> introduz a consequência."
    }
  ]
};

export default modulo;

import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "regencia",
  "titulo": "Regência",
  "nivel": "Avançado",
  "icone": "→",
  "cor": "#059669",
  "resumo": "Assistir ao filme, preferir A, ir ao, obedecer a: as preposições certas.",
  "teoria": [
    {
      "h": "O que é regência",
      "p": "É a relação entre um verbo (ou nome) e o termo que o completa — com ou sem preposição. Errar a preposição é um dos deslizes mais comuns em textos formais."
    },
    {
      "h": "ASSISTIR",
      "p": "<b>Ver, presenciar</b> → pede \"a\": <span class=\"ex ok\">✔ Assisti ao filme.</span> <span class=\"ex no\">✘ Assisti o filme.</span> (aceito na fala, mas não na norma-padrão)\n        <br><b>Ajudar, dar assistência</b> → sem preposição: <span class=\"ex ok\">✔ O médico assistiu o paciente.</span>"
    },
    {
      "h": "PREFERIR",
      "p": "Prefere-se <b>uma coisa a outra</b>. Sem \"mais\" e sem \"do que\":\n        <br><span class=\"ex ok\">✔ Prefiro chá a café.</span><br><span class=\"ex no\">✘ Prefiro mais chá do que café.</span>"
    },
    {
      "h": "IR e CHEGAR",
      "p": "Verbos de movimento pedem <b>a</b>, não \"em\":\n        <br><span class=\"ex ok\">✔ Cheguei ao trabalho.</span> <span class=\"ex no\">✘ Cheguei no trabalho.</span><br><span class=\"ex ok\">✔ Fui ao cinema.</span> <span class=\"ex no\">✘ Fui no cinema.</span>\n        <br>Já <b>morar, residir, situar-se</b> pedem \"em\": Moro <b>na</b> Rua Augusta."
    },
    {
      "h": "Outros verbos importantes",
      "p": "<ul>\n        <li><b>Obedecer / desobedecer a</b>: Obedeça às regras.</li>\n        <li><b>Aspirar a</b> (desejar): Aspira ao cargo de diretor. (aspirar = respirar: aspirar o ar)</li>\n        <li><b>Visar a</b> (objetivar): O projeto visa ao lucro. (Hoje também se aceita \"visa o lucro\".)</li>\n        <li><b>Namorar</b> alguém (sem \"com\"): Ela namora o Pedro.</li>\n        <li><b>Implicar</b> (acarretar) — sem preposição: A mudança implica custos.</li>\n        <li><b>Pagar / perdoar</b>: algo (direto) a alguém (indireto): Paguei a conta ao garçom.</li>\n        <li><b>Simpatizar com</b> (não é pronominal): Simpatizo com ela. <span class=\"ex no\">✘ Me simpatizo</span></li>\n        <li><b>Esquecer / lembrar</b>: esqueci o nome · esqueci-me do nome.</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "rg1",
      "t": "mc",
      "q": "Ontem assistimos ___ jogo da final.",
      "o": [
        "ao",
        "o",
        "no"
      ],
      "a": 0,
      "e": "Assistir = ver pede preposição \"a\": assistimos <b>ao</b> jogo."
    },
    {
      "id": "rg2",
      "t": "mc",
      "q": "Qual frase está de acordo com a norma-padrão?",
      "o": [
        "Prefiro ler a ver televisão.",
        "Prefiro mais ler do que ver televisão.",
        "Prefiro ler do que ver televisão.",
        "Prefiro mais ler a ver televisão."
      ],
      "a": 0,
      "e": "<b>Preferir</b> algo <b>a</b> outra coisa, sem \"mais\" e sem \"do que\"."
    },
    {
      "id": "rg3",
      "t": "mc",
      "q": "Chegamos ___ aeroporto às 6h.",
      "o": [
        "ao",
        "no"
      ],
      "a": 0,
      "e": "Chegar pede \"a\": chegamos <b>ao</b> aeroporto."
    },
    {
      "id": "rg4",
      "t": "mc",
      "q": "Todos devem obedecer ___ leis.",
      "o": [
        "às",
        "as"
      ],
      "a": 0,
      "e": "Obedecer <b>a</b> + as leis = <b>às</b> leis."
    },
    {
      "id": "rg5",
      "t": "mc",
      "q": "Ela namora ___ Carlos há dois anos.",
      "o": [
        "o",
        "com o"
      ],
      "a": 0,
      "e": "Na norma-padrão, <b>namorar</b> não pede preposição: namora <b>o</b> Carlos."
    },
    {
      "id": "rg6",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Simpatizei com a nova colega.",
        "Me simpatizei com a nova colega.",
        "Simpatizei-me com a nova colega.",
        "Simpatizei a nova colega."
      ],
      "a": 0,
      "e": "<b>Simpatizar</b> não é pronominal: simpatizei <b>com</b>."
    },
    {
      "id": "rg7",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "A decisão implica riscos.",
        "A decisão implica em riscos.",
        "A decisão implica com riscos.",
        "A decisão implica nos riscos."
      ],
      "a": 0,
      "e": "<b>Implicar</b> no sentido de acarretar não pede preposição."
    },
    {
      "id": "rg8",
      "t": "mc",
      "q": "O enfermeiro assistiu ___ feridos.",
      "o": [
        "os",
        "aos"
      ],
      "a": 0,
      "e": "Assistir = ajudar, socorrer: sem preposição — assistiu <b>os</b> feridos."
    },
    {
      "id": "rg9",
      "t": "mc",
      "q": "Paguei ___ fornecedor.",
      "o": [
        "ao",
        "o"
      ],
      "a": 0,
      "e": "Paga-se algo <b>a</b> alguém: paguei <b>ao</b> fornecedor."
    },
    {
      "id": "rg10",
      "t": "mc",
      "q": "Ele aspira ___ cargo de gerente.",
      "o": [
        "ao",
        "o"
      ],
      "a": 0,
      "e": "Aspirar = desejar pede \"a\": aspira <b>ao</b> cargo."
    },
    {
      "id": "rg11",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Esqueci-me do aniversário dela.",
        "Esqueci-me o aniversário dela.",
        "Me esqueci o aniversário dela.",
        "Esqueci-me ao aniversário dela."
      ],
      "a": 0,
      "e": "Pronominal pede \"de\": <b>esqueci-me do</b>. Não pronominal, sem \"de\": esqueci o aniversário."
    },
    {
      "id": "rg-v1",
      "t": "vf",
      "q": "\"Namorar com alguém\" é a regência da norma-padrão.",
      "a": false,
      "e": "Na norma-padrão: namorar <b>alguém</b>."
    },
    {
      "id": "rg-v2",
      "t": "vf",
      "q": "\"Obedecer\" pede a preposição \"a\".",
      "a": true,
      "e": "Obedeça <b>às</b> regras."
    },
    {
      "id": "rg-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Assisti",
        "o",
        "filme",
        "ontem."
      ],
      "a": 1,
      "correcao": "ao",
      "e": "Assistir = ver: assisti <b>ao</b> filme."
    },
    {
      "id": "rg-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Cheguei",
        "no",
        "escritório",
        "cedo."
      ],
      "a": 1,
      "correcao": "ao",
      "e": "Chegar pede \"a\": cheguei <b>ao</b> escritório."
    },
    {
      "id": "rg-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Prefiro",
        "cinema",
        "a",
        "teatro."
      ],
      "e": "Preferir algo <b>a</b> outra coisa."
    }
  ]
};

export default modulo;

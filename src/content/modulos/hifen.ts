import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "hifen",
  "titulo": "Hífen",
  "nivel": "Avançado",
  "icone": "-",
  "cor": "#0F766E",
  "resumo": "As regras do hífen depois do Novo Acordo, com os truques que resolvem 90% dos casos.",
  "teoria": [
    {
      "h": "Vogais: iguais separam, diferentes juntam",
      "p": "Prefixo terminado em vogal + palavra começando pela <b>mesma</b> vogal: hífen.\n        <br><span class=\"ex ok\">✔ micro-ondas, anti-inflamatório, auto-observação</span>\n        <br>Vogais <b>diferentes</b>: junta. <span class=\"ex ok\">✔ autoescola, infraestrutura, extraoficial, semiaberto</span>"
    },
    {
      "h": "Consoantes: iguais separam, diferentes juntam",
      "p": "<span class=\"ex ok\">✔ inter-regional, super-resistente, sub-bibliotecário</span><br><span class=\"ex ok\">✔ hiperativo, superinteressante, intermunicipal</span>"
    },
    {
      "h": "Antes de H: hífen",
      "p": "<span class=\"ex ok\">✔ anti-higiênico, super-homem, pré-história, sobre-humano</span>"
    },
    {
      "h": "R e S: dobra e junta",
      "p": "Prefixo terminado em vogal + palavra começando por <b>r</b> ou <b>s</b>: dobra a consoante.\n        <br><span class=\"ex ok\">✔ antirrugas, autossuficiente, contrarregra, minissaia, ultrassom</span>"
    },
    {
      "h": "Sempre com hífen",
      "p": "<b>ex-, vice-, pós-, pré-, pró-</b> (tônicos), <b>além-, aquém-, recém-, sem-</b>:\n        <br><span class=\"ex ok\">✔ ex-presidente, vice-diretor, pós-graduação, pré-natal, recém-nascido, sem-terra</span>"
    },
    {
      "h": "Casos especiais",
      "p": "<ul>\n        <li><b>co-</b> junta sempre: coautor, coerdeiro, cooperar.</li>\n        <li><b>re-</b> junta sempre: reeleição, reedição.</li>\n        <li><b>mal-</b> antes de vogal, h e l: mal-estar, mal-humorado, mal-limpo; antes de consoante: malcriado, malvisto.</li>\n        <li><b>bem-</b>: bem-vindo, bem-estar, bem-te-vi.</li>\n        <li>Compostos sem ligação: mandachuva, paraquedas, girassol, pontapé.</li>\n        <li>Locuções perderam o hífen: dia a dia, fim de semana, café com leite. Exceções: cor-de-rosa, água-de-colônia, pé-de-meia, mais-que-perfeito.</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "hf1",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "micro-ondas",
        "microondas",
        "micro ondas",
        "microndas"
      ],
      "a": 0,
      "e": "Vogais iguais (o + o): hífen."
    },
    {
      "id": "hf2",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "autoescola",
        "auto-escola",
        "auto escola",
        "autosescola"
      ],
      "a": 0,
      "e": "Vogais diferentes (o + e): junta."
    },
    {
      "id": "hf3",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "antirrugas",
        "anti-rugas",
        "antirugas",
        "anti rugas"
      ],
      "a": 0,
      "e": "Vogal + r: dobra o r e junta."
    },
    {
      "id": "hf4",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "autossustentável",
        "auto-sustentável",
        "autosustentável",
        "auto sustentável"
      ],
      "a": 0,
      "e": "Vogal + s: dobra o s e junta."
    },
    {
      "id": "hf5",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "super-homem",
        "superhomem",
        "superomem",
        "super homem"
      ],
      "a": 0,
      "e": "Antes de h: hífen."
    },
    {
      "id": "hf6",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "infraestrutura",
        "infra-estrutura",
        "infra estrutura",
        "infrastrutura"
      ],
      "a": 0,
      "e": "Vogais diferentes (a + e): junta."
    },
    {
      "id": "hf7",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "ex-marido",
        "exmarido",
        "ex marido",
        "exs-marido"
      ],
      "a": 0,
      "e": "<b>Ex-</b> (no sentido de anterior) sempre leva hífen."
    },
    {
      "id": "hf8",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "coautor",
        "co-autor",
        "co autor",
        "cooautor"
      ],
      "a": 0,
      "e": "O prefixo <b>co-</b> sempre se junta: coautor, coordenar, coerdeiro."
    },
    {
      "id": "hf9",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "mal-humorado",
        "malhumorado",
        "mau-humorado",
        "mal humorado"
      ],
      "a": 0,
      "e": "<b>Mal-</b> antes de h: hífen."
    },
    {
      "id": "hf10",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "fim de semana",
        "fim-de-semana",
        "fim-de semana",
        "fimdesemana"
      ],
      "a": 0,
      "e": "As locuções perderam o hífen com o Novo Acordo: <b>fim de semana</b>, dia a dia."
    },
    {
      "id": "hf11",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "inter-regional",
        "interregional",
        "inter regional",
        "interrregional"
      ],
      "a": 0,
      "e": "Consoantes iguais (r + r): hífen."
    },
    {
      "id": "hf12",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "paraquedas",
        "para-quedas",
        "pára-quedas",
        "para quedas"
      ],
      "a": 0,
      "e": "Composto em que se perdeu a noção de composição: tudo junto."
    },
    {
      "id": "hf13",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "cor-de-rosa",
        "cor de rosa",
        "cor-de rosa",
        "cordirosa"
      ],
      "a": 0,
      "e": "<b>Cor-de-rosa</b> é uma das exceções que mantiveram o hífen."
    },
    {
      "id": "hf-v1",
      "t": "vf",
      "q": "\"Autoescola\" se escreve junto.",
      "a": true,
      "e": "Vogais diferentes (o + e): junta."
    },
    {
      "id": "hf-v2",
      "t": "vf",
      "q": "\"Fim-de-semana\" manteve o hífen depois do Novo Acordo.",
      "a": false,
      "e": "As locuções perderam o hífen: <b>fim de semana</b>."
    },
    {
      "id": "hf-v3",
      "t": "vf",
      "q": "\"Micro-ondas\" se escreve com hífen.",
      "a": true,
      "e": "Vogais iguais (o + o): hífen."
    },
    {
      "id": "hf-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Comprei",
        "um",
        "creme",
        "anti-rugas."
      ],
      "a": 3,
      "correcao": "antirrugas",
      "e": "Vogal + r: dobra o r e junta."
    },
    {
      "id": "hf-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Fizemos",
        "uma",
        "auto-avaliação."
      ],
      "a": 2,
      "correcao": "autoavaliação",
      "e": "Vogais diferentes: junta."
    }
  ]
};

export default modulo;

import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "ortografia",
  "titulo": "Ortografia",
  "nivel": "Básico",
  "icone": "ç",
  "cor": "#0E9F6E",
  "resumo": "S ou Z? Ç ou SS? X ou CH? G ou J? E as palavras que todo mundo escreve errado.",
  "teoria": [
    {
      "h": "-ês/-esa × -ez/-eza",
      "p": "<b>-ês, -esa</b>: origem, nacionalidade e títulos → português, francesa, princesa, baronesa.\n        <br><b>-ez, -eza</b>: substantivos abstratos que vêm de adjetivos → rapidez (rápido), beleza (belo), tristeza (triste)."
    },
    {
      "h": "-isar × -izar",
      "p": "Se a palavra de origem já tem <b>s</b>, use <b>-isar</b>: análise → analisar, pesquisa → pesquisar, aviso → avisar, paralisia → paralisar.\n        <br>Se não tem, use <b>-izar</b>: real → realizar, útil → utilizar, civil → civilizar."
    },
    {
      "h": "-ção, -são, -ssão",
      "p": "Pense no verbo de origem:\n        <ul><li>-ter → <b>-tenção</b>: deter → detenção, reter → retenção.</li>\n        <li>-nder → <b>-nsão</b>: compreender → compreensão, pretender → pretensão.</li>\n        <li>-tir → <b>-ssão</b>: discutir → discussão, permitir → permissão.</li>\n        <li>-ceder → <b>-cessão</b>: conceder → concessão. -gredir → <b>-gressão</b>: agredir → agressão.</li></ul>"
    },
    {
      "h": "X ou CH?",
      "p": "<ul><li>Depois de ditongo: cai<b>x</b>a, pei<b>x</b>e, fai<b>x</b>a.</li>\n        <li>Depois de <b>en-</b> inicial: enxada, enxergar, enxugar. Exceção: encher, encharcar (de cheio, charco).</li>\n        <li>Depois de <b>me-</b> inicial: mexer, mexerica, México. Exceção: mecha.</li></ul>"
    },
    {
      "h": "G ou J?",
      "p": "Substantivos em <b>-gem</b>: garagem, coragem, viagem (exceções: pajem, lambujem).\n        <br>Verbos terminados em <b>-jar</b> mantêm o j: viajar → que eles <b>viajem</b>.\n        <br>Logo: \"a <b>viagem</b>\" (substantivo) × \"que eles <b>viajem</b>\" (verbo)."
    },
    {
      "h": "As campeãs de erro",
      "p": "<span class=\"ex ok\">✔ exceção</span> <span class=\"ex no\">✘ excessão</span><br><span class=\"ex ok\">✔ privilégio</span> <span class=\"ex no\">✘ previlégio</span><br><span class=\"ex ok\">✔ cabeleireiro</span> <span class=\"ex no\">✘ cabelereiro</span><br><span class=\"ex ok\">✔ beneficente</span> <span class=\"ex no\">✘ beneficiente</span><br><span class=\"ex ok\">✔ empecilho</span> <span class=\"ex no\">✘ impecilho</span><br><span class=\"ex ok\">✔ adivinhar</span> <span class=\"ex no\">✘ advinhar</span><br><span class=\"ex ok\">✔ com certeza</span> <span class=\"ex no\">✘ concerteza</span><br><span class=\"ex ok\">✔ de repente</span> <span class=\"ex no\">✘ derrepente</span><br><span class=\"ex ok\">✔ menos</span> <span class=\"ex no\">✘ menas</span><br><span class=\"ex ok\">✔ mortadela</span> <span class=\"ex no\">✘ mortandela</span><br><span class=\"ex ok\">✔ iogurte</span> <span class=\"ex no\">✘ iorgute</span><br><span class=\"ex ok\">✔ salsicha</span> <span class=\"ex no\">✘ salchicha</span>"
    },
    {
      "h": "Conserto × concerto",
      "p": "<b>Conserto</b> = reparo (consertar o carro). <b>Concerto</b> = apresentação musical (concerto de piano).\n        <br>Do mesmo jeito: <b>cessão</b> (ceder), <b>sessão</b> (reunião, filme), <b>seção</b> (setor, divisão)."
    }
  ],
  "exercicios": [
    {
      "id": "or1",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "exceção",
        "excessão",
        "esceção",
        "exseção"
      ],
      "a": 0,
      "e": "<b>Exceção</b> vem de <i>exceto</i>: x + c + ç."
    },
    {
      "id": "or2",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "privilégio",
        "previlégio",
        "privilégeo",
        "previlêgio"
      ],
      "a": 0,
      "e": "O correto é <b>privilégio</b>, com i nas duas primeiras sílabas."
    },
    {
      "id": "or3",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "cabeleireiro",
        "cabelereiro",
        "cabeleleiro",
        "cabeleiro"
      ],
      "a": 0,
      "e": "<b>Cabeleireiro</b> tem dois \"ei\": cabe-lei-rei-ro."
    },
    {
      "id": "or4",
      "t": "mc",
      "q": "A festa ___ arrecadou alimentos.",
      "o": [
        "beneficente",
        "beneficiente",
        "beneficênte",
        "benificente"
      ],
      "a": 0,
      "e": "<b>Beneficente</b> — não existe o \"i\" depois do c."
    },
    {
      "id": "or5",
      "t": "mc",
      "q": "Precisamos ___ os dados antes da reunião.",
      "o": [
        "analisar",
        "analizar",
        "annalisar",
        "analissar"
      ],
      "a": 0,
      "e": "De <i>análise</i> (com s) vem <b>analisar</b>."
    },
    {
      "id": "or6",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Espero que eles viajem bem; a viagem é longa.",
        "Espero que eles viagem bem; a viajem é longa.",
        "Espero que eles viajem bem; a viajem é longa.",
        "Espero que eles viagem bem; a viagem é longa."
      ],
      "a": 0,
      "e": "<b>Viajem</b> é verbo (que eles viajem); <b>viagem</b> é substantivo (a viagem)."
    },
    {
      "id": "or7",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "empecilho",
        "impecilho",
        "impessilho",
        "empessilho"
      ],
      "a": 0,
      "e": "O correto é <b>empecilho</b>, com e inicial."
    },
    {
      "id": "or8",
      "t": "mc",
      "q": "Levei o carro para o ___.",
      "o": [
        "conserto",
        "concerto"
      ],
      "a": 0,
      "e": "<b>Conserto</b> = reparo. <i>Concerto</i> = apresentação musical."
    },
    {
      "id": "or9",
      "t": "mc",
      "q": "Qual palavra está escrita corretamente?",
      "o": [
        "enxergar",
        "encherxar",
        "enchergar",
        "enxergarr"
      ],
      "a": 0,
      "e": "Depois de <b>en-</b> inicial usa-se x: enxergar, enxada, enxugar."
    },
    {
      "id": "or10",
      "t": "mc",
      "q": "Qual par está correto?",
      "o": [
        "princesa / beleza",
        "princeza / belesa",
        "princesa / belesa",
        "princeza / beleza"
      ],
      "a": 0,
      "e": "Títulos usam <b>-esa</b> (princesa). Substantivos abstratos de adjetivos usam <b>-eza</b> (beleza, de belo)."
    },
    {
      "id": "or11",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "discussão",
        "discução",
        "discursão",
        "discusão"
      ],
      "a": 0,
      "e": "Verbo em -tir → -ssão: discutir → <b>discussão</b>."
    },
    {
      "id": "or12",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "pretensão",
        "pretenção",
        "pretenssão",
        "pretensção"
      ],
      "a": 0,
      "e": "Verbo em -nder → -nsão: pretender → <b>pretensão</b>."
    },
    {
      "id": "or13",
      "t": "fill",
      "q": "Escreva corretamente a expressão que significa \"certamente\": ___",
      "a": [
        "com certeza"
      ],
      "e": "<b>Com certeza</b> são duas palavras. \"Concerteza\" não existe."
    },
    {
      "id": "or14",
      "t": "mc",
      "q": "A ___ da Câmara começa às 14h.",
      "o": [
        "sessão",
        "seção",
        "cessão"
      ],
      "a": 0,
      "e": "<b>Sessão</b> = reunião, tempo de duração. <i>Seção</i> = divisão. <i>Cessão</i> = ato de ceder."
    },
    {
      "id": "or-v1",
      "t": "vf",
      "q": "\"Concerteza\" é a forma correta de escrever \"com certeza\".",
      "a": false,
      "e": "<b>Com certeza</b> são duas palavras."
    },
    {
      "id": "or-v2",
      "t": "vf",
      "q": "Substantivos abstratos derivados de adjetivos terminam em -eza: beleza, tristeza.",
      "a": true,
      "e": "belo → beleza, triste → tristeza."
    },
    {
      "id": "or-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ela",
        "abriu",
        "uma",
        "excessão",
        "à",
        "regra."
      ],
      "a": 3,
      "correcao": "exceção",
      "e": "<b>Exceção</b> vem de <i>exceto</i>."
    },
    {
      "id": "or-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Vou",
        "analizar",
        "o",
        "contrato",
        "amanhã."
      ],
      "a": 1,
      "correcao": "analisar",
      "e": "De <i>análise</i>: <b>analisar</b>."
    },
    {
      "id": "or-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "O",
        "cabelereiro",
        "atrasou",
        "hoje."
      ],
      "a": 1,
      "correcao": "cabeleireiro",
      "e": "<b>Cabeleireiro</b> tem dois \"ei\"."
    }
  ]
};

export default modulo;

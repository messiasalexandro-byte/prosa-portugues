import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "verbos",
  "titulo": "Verbos que dão trabalho",
  "nivel": "Avançado",
  "icone": "V",
  "cor": "#B45309",
  "resumo": "Ver × vir, intervir, pôr, reaver, seja/esteja e o gerundismo.",
  "teoria": [
    {
      "h": "VER × VIR no futuro do subjuntivo",
      "p": "<b>Ver</b>: quando eu <b>vir</b>, se você <b>vir</b>, quando nós <b>virmos</b>.\n        <br><b>Vir</b>: quando eu <b>vier</b>, se você <b>vier</b>, quando nós <b>viermos</b>.\n        <br><span class=\"ex ok\">✔ Se eu vir o João, aviso.</span> <span class=\"ex no\">✘ Se eu ver o João</span><br><span class=\"ex ok\">✔ Quando você vier, traga o livro.</span>"
    },
    {
      "h": "Derivados seguem o verbo base",
      "p": "<ul><li><b>Intervir, convir, provir</b> seguem <i>vir</i>: ele <b>interveio</b> (<span class=\"ex no\">✘ interviu</span>), se ele intervier.</li>\n        <li><b>Manter, deter, obter, conter</b> seguem <i>ter</i>: se ele <b>mantiver</b>, ele <b>deteve</b>.</li>\n        <li><b>Prever, rever</b> seguem <i>ver</i>: se eu <b>previr</b>… mas atenção: <b>prover</b> é regular em vários tempos (ele proveu).</li>\n        <li><b>Compor, propor, supor</b> seguem <i>pôr</i>: se eu <b>propuser</b>, quando ele <b>compuser</b>.</li></ul>"
    },
    {
      "h": "Formas que não existem",
      "p": "<span class=\"ex ok\">✔ seja / esteja</span> <span class=\"ex no\">✘ seje / esteje</span><br><span class=\"ex ok\">✔ pôr / ponho</span> <span class=\"ex no\">✘ ponhar</span><br><span class=\"ex ok\">✔ chegado (tinha chegado)</span> <span class=\"ex no\">✘ tinha chego</span><br><span class=\"ex ok\">✔ trouxe</span> <span class=\"ex no\">✘ trusse</span><br><span class=\"ex ok\">✔ fiz / fez</span> <span class=\"ex no\">✘ fazi</span>"
    },
    {
      "h": "REAVER (defectivo)",
      "p": "Só tem as formas em que aparece o <b>v</b>: nós reavemos, eu reouve, ele reouve, se eu reouvesse.\n        <br><span class=\"ex no\">✘ Eu reavejo / ele reavê</span> — não existem. Diga: \"Eu recupero\"."
    },
    {
      "h": "Particípios duplos",
      "p": "Com <b>ter/haver</b>, use a forma regular; com <b>ser/estar</b>, a irregular:\n        <br>Tinha aceitado / foi aceito · Tinha entregado / foi entregue · Tinha imprimido / foi impresso.\n        <br>Exceção: <b>pago, ganho, gasto</b> são usados com os dois: tinha pago, foi pago."
    },
    {
      "h": "Gerundismo",
      "p": "<span class=\"ex no\">✘ Vou estar enviando o arquivo.</span><br><span class=\"ex ok\">✔ Vou enviar o arquivo.</span> <span class=\"ex ok\">✔ Enviarei o arquivo.</span>\n        <br>O gerúndio indica ação em andamento; para ação pontual no futuro, use futuro simples ou \"ir + infinitivo\"."
    }
  ],
  "exercicios": [
    {
      "id": "vb1",
      "t": "mc",
      "q": "Se eu ___ o seu irmão, darei o recado.",
      "o": [
        "vir",
        "ver",
        "vier",
        "veja"
      ],
      "a": 0,
      "e": "Futuro do subjuntivo de <b>ver</b>: se eu <b>vir</b>."
    },
    {
      "id": "vb2",
      "t": "mc",
      "q": "Quando você ___ a São Paulo, me avise.",
      "o": [
        "vier",
        "vir",
        "ver",
        "viesse"
      ],
      "a": 0,
      "e": "Futuro do subjuntivo de <b>vir</b>: quando você <b>vier</b>."
    },
    {
      "id": "vb3",
      "t": "mc",
      "q": "O juiz ___ na discussão.",
      "o": [
        "interveio",
        "interviu",
        "intervio",
        "interveu"
      ],
      "a": 0,
      "e": "<b>Intervir</b> segue <i>vir</i>: ele veio → ele <b>interveio</b>."
    },
    {
      "id": "vb4",
      "t": "mc",
      "q": "Espero que ele ___ feliz.",
      "o": [
        "seja",
        "seje",
        "sejá",
        "sesse"
      ],
      "a": 0,
      "e": "Presente do subjuntivo de ser: <b>seja</b>."
    },
    {
      "id": "vb5",
      "t": "mc",
      "q": "Se ele ___ a calma, tudo dará certo.",
      "o": [
        "mantiver",
        "manter",
        "manteve",
        "mantesse"
      ],
      "a": 0,
      "e": "<b>Manter</b> segue <i>ter</i>: se ele tiver → se ele <b>mantiver</b>."
    },
    {
      "id": "vb6",
      "t": "mc",
      "q": "Eu já tinha ___ quando ela ligou.",
      "o": [
        "chegado",
        "chego",
        "chegue",
        "chegando"
      ],
      "a": 0,
      "e": "O particípio de chegar é <b>chegado</b>. \"Chego\" é presente (eu chego)."
    },
    {
      "id": "vb7",
      "t": "mc",
      "q": "Qual frase é mais adequada em um e-mail profissional?",
      "o": [
        "Enviarei a proposta amanhã.",
        "Vou estar enviando a proposta amanhã."
      ],
      "a": 0,
      "e": "Evite o gerundismo. Use futuro simples ou \"vou enviar\"."
    },
    {
      "id": "vb8",
      "t": "mc",
      "q": "Se ele ___ uma solução, aceitaremos.",
      "o": [
        "propuser",
        "propor",
        "propôr",
        "propusesse"
      ],
      "a": 0,
      "e": "<b>Propor</b> segue <i>pôr</i>: se ele puser → se ele <b>propuser</b>."
    },
    {
      "id": "vb9",
      "t": "mc",
      "q": "A encomenda já foi ___.",
      "o": [
        "entregue",
        "entregada"
      ],
      "a": 0,
      "e": "Com <b>ser</b>, usa-se o particípio irregular: foi <b>entregue</b>. Com ter: tinha entregado."
    },
    {
      "id": "vb10",
      "t": "mc",
      "q": "Ontem eu ___ o dinheiro que tinha perdido. (reaver)",
      "o": [
        "reouve",
        "reavi",
        "reavejei",
        "reavei"
      ],
      "a": 0,
      "e": "<b>Reaver</b> segue <i>haver</i> nas formas que existem: eu houve → eu <b>reouve</b>."
    },
    {
      "id": "vb11",
      "t": "fill",
      "q": "Complete com o verbo estar: \"Tomara que amanhã ___ tudo bem.\"",
      "a": [
        "esteja"
      ],
      "e": "A forma correta é <b>esteja</b>. \"Esteje\" não existe."
    },
    {
      "id": "vb-v1",
      "t": "vf",
      "q": "\"Tinha chego\" é uma forma correta.",
      "a": false,
      "e": "O particípio é <b>chegado</b>."
    },
    {
      "id": "vb-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Se",
        "eu",
        "ver",
        "o",
        "Pedro,",
        "aviso."
      ],
      "a": 2,
      "correcao": "vir",
      "e": "Futuro do subjuntivo de ver: se eu <b>vir</b>."
    },
    {
      "id": "vb-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "O",
        "prefeito",
        "interviu",
        "na",
        "greve."
      ],
      "a": 2,
      "correcao": "interveio",
      "e": "Intervir segue vir: <b>interveio</b>."
    },
    {
      "id": "vb-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Espero",
        "que",
        "você",
        "esteje",
        "bem."
      ],
      "a": 3,
      "correcao": "esteja",
      "e": "\"Esteje\" não existe."
    },
    {
      "id": "vb-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Quando",
        "você",
        "vier,",
        "traga",
        "o",
        "livro."
      ],
      "e": "Futuro do subjuntivo de vir: quando você <b>vier</b>."
    }
  ]
};

export default modulo;

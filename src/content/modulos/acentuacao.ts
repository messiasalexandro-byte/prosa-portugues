import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "acentuacao",
  "titulo": "Acentuação gráfica",
  "nivel": "Básico",
  "icone": "´",
  "cor": "#7C4DFF",
  "resumo": "Quando usar acento agudo e circunflexo, com as regras do Novo Acordo.",
  "teoria": [
    {
      "h": "Proparoxítonas",
      "p": "<b>Todas</b> são acentuadas: lâmpada, médico, árvore, último, sílaba."
    },
    {
      "h": "Paroxítonas",
      "p": "Acentuam-se as terminadas em: <b>l, n, r, x, ps, ã(s), ão(s), i(s), u(s), um/uns</b> e <b>ditongo oral</b>.\n        <br>fácil, hífen, açúcar, tórax, bíceps, ímã, órfão, táxi, vírus, álbum, história, sério.\n        <br><br><b>Não</b> se acentuam as terminadas em <b>a, e, o, em, ens</b>: casa, item, itens, jovem, hifens."
    },
    {
      "h": "Oxítonas e monossílabos",
      "p": "Oxítonas terminadas em <b>a(s), e(s), o(s), em, ens</b>: sofá, café, avó, também, parabéns.\n        <br>Monossílabos tônicos em <b>a(s), e(s), o(s)</b>: pá, pé, nó, mês, pós.\n        <br>Não se acentuam: caju, funil, ali, urubu."
    },
    {
      "h": "Hiatos com i e u",
      "p": "Leva acento o <b>i</b> ou <b>u</b> tônico que forma hiato e fica sozinho na sílaba (ou com s): sa-<b>ú</b>-de, pa-<b>ís</b>, ba-<b>ú</b>, sa-<b>í</b>-da.\n        <br>Não leva se vier seguido de <b>nh</b> (ra-i-nha) ou se formar sílaba com outra letra que não s (ru-im, ju-iz, Ra-ul)."
    },
    {
      "h": "O que o Novo Acordo mudou",
      "p": "<ul>\n        <li>Ditongos abertos <b>ei, oi</b> em paroxítonas perderam o acento: ideia, assembleia, jiboia, heroico. Nas oxítonas continua: herói, papéis, anéis.</li>\n        <li><b>oo</b> e <b>ee</b> perderam o circunflexo: voo, enjoo, leem, creem, deem, veem.</li>\n        <li>O <b>trema</b> acabou: linguiça, frequente, cinquenta.</li>\n        <li>Caiu o acento diferencial de para (verbo), pelo, polo, pera.</li></ul>"
    },
    {
      "h": "Acentos que continuam",
      "p": "<ul>\n        <li><b>pôde</b> (passado) × pode (presente).</li>\n        <li><b>pôr</b> (verbo) × por (preposição).</li>\n        <li><b>têm / vêm</b> (eles) × tem / vem (ele). E os derivados: ele mantém, eles mantêm.</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "ac1",
      "t": "mc",
      "q": "De acordo com o Novo Acordo Ortográfico, qual grafia está correta?",
      "o": [
        "ideia",
        "idéia",
        "idêia",
        "ideía"
      ],
      "a": 0,
      "e": "Ditongo aberto <b>ei</b> em paroxítona não leva mais acento: ideia, assembleia, plateia."
    },
    {
      "id": "ac2",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "voo",
        "vôo",
        "vóo",
        "voô"
      ],
      "a": 0,
      "e": "O circunflexo do hiato <b>oo</b> caiu: voo, enjoo, abençoo."
    },
    {
      "id": "ac3",
      "t": "mc",
      "q": "Qual palavra está grafada corretamente?",
      "o": [
        "tórax",
        "ítem",
        "jóvem",
        "hífens"
      ],
      "a": 0,
      "e": "Paroxítona terminada em <b>x</b> leva acento. Já <i>item, jovem e hifens</i> terminam em em/ens e não levam."
    },
    {
      "id": "ac4",
      "t": "mc",
      "q": "Eles ___ razão. (verbo ter)",
      "o": [
        "têm",
        "tem",
        "teem",
        "têem"
      ],
      "a": 0,
      "e": "Na 3ª pessoa do plural, <b>têm</b> leva circunflexo para se diferenciar do singular (ele tem)."
    },
    {
      "id": "ac5",
      "t": "mc",
      "q": "Os parentes ___ de São Paulo amanhã. (verbo vir)",
      "o": [
        "vêm",
        "veem",
        "vem",
        "vêem"
      ],
      "a": 0,
      "e": "<b>Vêm</b> é o plural de \"vir\". <i>Veem</i> é do verbo \"ver\" (eles veem o filme)."
    },
    {
      "id": "ac6",
      "t": "mc",
      "q": "Ontem ele não ___ comparecer.",
      "o": [
        "pôde",
        "pode",
        "póde",
        "podê"
      ],
      "a": 0,
      "e": "<b>Pôde</b> (passado) mantém o acento diferencial em relação a <i>pode</i> (presente)."
    },
    {
      "id": "ac7",
      "t": "mc",
      "q": "Qual palavra está grafada corretamente?",
      "o": [
        "caju",
        "cajú",
        "sofa",
        "cafe"
      ],
      "a": 0,
      "e": "Oxítonas terminadas em <b>u</b> não levam acento. <i>Sofá</i> e <i>café</i> levam (terminam em a e e)."
    },
    {
      "id": "ac8",
      "t": "mc",
      "q": "Qual par está correto?",
      "o": [
        "herói / heroico",
        "heroi / heróico",
        "herói / heróico",
        "heroi / heroico"
      ],
      "a": 0,
      "e": "<b>Herói</b> é oxítona e mantém o acento. <b>Heroico</b> é paroxítona com ditongo aberto oi: perdeu o acento."
    },
    {
      "id": "ac9",
      "t": "mc",
      "q": "Por que \"saúde\" tem acento?",
      "o": [
        "O u é tônico e forma hiato",
        "É proparoxítona",
        "Termina em e",
        "Tem ditongo aberto"
      ],
      "a": 0,
      "e": "Sa-<b>ú</b>-de: o <b>u</b> tônico do hiato fica sozinho na sílaba, por isso é acentuado."
    },
    {
      "id": "ac10",
      "t": "mc",
      "q": "Por que \"rainha\" não tem acento no i?",
      "o": [
        "Porque o i vem seguido de nh",
        "Porque é oxítona",
        "Porque tem ditongo",
        "Porque o Novo Acordo retirou"
      ],
      "a": 0,
      "e": "O <b>i</b> tônico de hiato seguido de <b>nh</b> não leva acento: rainha, moinho, bainha."
    },
    {
      "id": "ac11",
      "t": "mc",
      "q": "Qual grafia está correta?",
      "o": [
        "linguiça",
        "lingüiça",
        "linguíça",
        "lingüíça"
      ],
      "a": 0,
      "e": "O trema foi abolido no português (fica só em nomes estrangeiros, como Müller)."
    },
    {
      "id": "ac12",
      "t": "mc",
      "q": "O trânsito ___ na hora do rush.",
      "o": [
        "para",
        "pára"
      ],
      "a": 0,
      "e": "O acento diferencial de <b>para</b> (verbo parar) caiu com o Novo Acordo."
    },
    {
      "id": "ac13",
      "t": "fill",
      "q": "Vou ___ o livro na estante. (verbo pôr)",
      "a": [
        "pôr"
      ],
      "e": "O verbo <b>pôr</b> mantém o acento para se diferenciar da preposição <i>por</i>."
    },
    {
      "id": "ac14",
      "t": "mc",
      "q": "Qual palavra está acentuada corretamente?",
      "o": [
        "juízes",
        "juíz",
        "Raúl",
        "ruím"
      ],
      "a": 0,
      "e": "Em ju-<b>í</b>-zes, o i fica sozinho na sílaba: leva acento. Em ju-<b>iz</b>, forma sílaba com z: sem acento."
    },
    {
      "id": "ac-v1",
      "t": "vf",
      "q": "Depois do Novo Acordo, \"ideia\" não tem mais acento.",
      "a": true,
      "e": "Ditongo aberto <b>ei</b> em paroxítona perdeu o acento."
    },
    {
      "id": "ac-v2",
      "t": "vf",
      "q": "\"Pára\" (do verbo parar) ainda leva acento diferencial.",
      "a": false,
      "e": "O acento diferencial de <b>para</b> caiu."
    },
    {
      "id": "ac-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Os",
        "meninos",
        "tem",
        "fome."
      ],
      "a": 2,
      "correcao": "têm",
      "e": "Plural do verbo ter: eles <b>têm</b>."
    },
    {
      "id": "ac-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Fizemos",
        "um",
        "vôo",
        "tranquilo."
      ],
      "a": 2,
      "correcao": "voo",
      "e": "O hiato <b>oo</b> perdeu o circunflexo."
    },
    {
      "id": "ac-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ele",
        "não",
        "pode",
        "vir",
        "ontem."
      ],
      "a": 2,
      "correcao": "pôde",
      "e": "No passado, <b>pôde</b> mantém o acento."
    }
  ]
};

export default modulo;

import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "silabas",
  "titulo": "Sílabas e tonicidade",
  "nivel": "Básico",
  "icone": "Aa",
  "cor": "#2F6FEB",
  "resumo": "A base de tudo: sílaba tônica, divisão silábica e encontros vocálicos.",
  "teoria": [
    {
      "h": "Sílaba tônica",
      "p": "É a sílaba pronunciada com mais força. Pela posição dela, a palavra se classifica em:\n        <ul><li><b>Oxítona</b> — última sílaba: ca<b>fé</b>, ja-ca-<b>ré</b>, fu-<b>nil</b>.</li>\n        <li><b>Paroxítona</b> — penúltima: <b>ca</b>-sa, <b>lá</b>-pis, <b>fá</b>-cil. É o tipo mais comum no português.</li>\n        <li><b>Proparoxítona</b> — antepenúltima: <b>lâm</b>-pa-da, <b>mú</b>-si-ca.</li></ul>\n        Dica: diga a palavra chamando alguém de longe — a sílaba que você \"estica\" é a tônica."
    },
    {
      "h": "Divisão silábica: o que separa",
      "p": "<ul>\n        <li><b>rr</b> e <b>ss</b>: car-ro, pás-sa-ro.</li>\n        <li><b>sc</b>, <b>sç</b>, <b>xc</b>: nas-cer, des-ça, ex-ce-to.</li>\n        <li>Vogais de <b>hiato</b>: sa-ú-de, po-e-ta, vo-o.</li>\n        <li>Consoantes mudas no meio da palavra: ap-to, rit-mo, ad-mi-tir.</li></ul>"
    },
    {
      "h": "Divisão silábica: o que NÃO separa",
      "p": "<ul>\n        <li>Dígrafos <b>ch, lh, nh, qu, gu</b>: ca-ri-<b>nh</b>o, fi-<b>lh</b>o, <b>qu</b>e-ro, <b>gu</b>er-ra, <b>ch</b>u-va.</li>\n        <li><b>Ditongos</b> e <b>tritongos</b>: cai-xa, sau-da-de, Pa-ra-guai.</li>\n        <li>Encontros consonantais com <b>l</b> ou <b>r</b>: bra-ço, a-tle-ta, pro-ble-ma.</li></ul>"
    },
    {
      "h": "Encontros vocálicos",
      "p": "<ul>\n        <li><b>Ditongo</b> — duas vogais na mesma sílaba: p<b>ai</b>, c<b>éu</b>, m<b>ãe</b>.</li>\n        <li><b>Tritongo</b> — três: Para<b>guai</b>, sa<b>guão</b>.</li>\n        <li><b>Hiato</b> — vogais em sílabas diferentes: sa-<b>ú</b>-de, pa-<b>ís</b>, ra-<b>i</b>-nha.</li></ul>"
    },
    {
      "h": "Pronúncias que pegam",
      "p": "<span class=\"ex ok\">✔ ru-BRI-ca</span> <span class=\"ex no\">✘ RÚ-bri-ca</span><br><span class=\"ex ok\">✔ ru-IM (ruim)</span> <span class=\"ex no\">✘ RU-im</span><br><span class=\"ex ok\">✔ gra-TUI-to</span> <span class=\"ex no\">✘ gra-tu-I-to</span><br><span class=\"ex ok\">✔ Nobel (no-BEL)</span> <span class=\"ex no\">✘ NÓ-bel</span><br><span class=\"ex ok\">✔ re-COR-de</span> <span class=\"ex no\">✘ RÉ-cor-de</span>"
    }
  ],
  "exercicios": [
    {
      "id": "si1",
      "t": "mc",
      "q": "Qual destas palavras é proparoxítona?",
      "o": [
        "lâmpada",
        "jacaré",
        "cadeira",
        "funil"
      ],
      "a": 0,
      "e": "Em <b>lâm</b>-pa-da, a tônica é a antepenúltima sílaba. Toda proparoxítona é acentuada."
    },
    {
      "id": "si2",
      "t": "mc",
      "q": "Qual é a divisão silábica correta de \"pássaro\"?",
      "o": [
        "pás-sa-ro",
        "pá-ssa-ro",
        "páss-a-ro",
        "pás-sar-o"
      ],
      "a": 0,
      "e": "O <b>ss</b> se separa: pás-sa-ro."
    },
    {
      "id": "si3",
      "t": "mc",
      "q": "Qual é a divisão silábica correta de \"nascer\"?",
      "o": [
        "nas-cer",
        "na-scer",
        "nasc-er",
        "n-as-cer"
      ],
      "a": 0,
      "e": "O <b>sc</b> se separa: nas-cer, des-cer, cres-cer."
    },
    {
      "id": "si4",
      "t": "mc",
      "q": "Em qual palavra há hiato?",
      "o": [
        "saúde",
        "caixa",
        "pai",
        "céu"
      ],
      "a": 0,
      "e": "Em sa-ú-de, o <b>a</b> e o <b>u</b> ficam em sílabas diferentes: hiato. Nas outras há ditongo."
    },
    {
      "id": "si5",
      "t": "mc",
      "q": "Na pronúncia-padrão de \"rubrica\", a sílaba tônica é:",
      "o": [
        "bri",
        "ru",
        "ca"
      ],
      "a": 0,
      "e": "Diz-se ru-<b>BRI</b>-ca (paroxítona). A forma \"rúbrica\" não existe na norma-padrão."
    },
    {
      "id": "si6",
      "t": "mc",
      "q": "Qual divisão silábica está correta?",
      "o": [
        "ca-ri-nho",
        "car-i-nho",
        "ca-rin-ho",
        "ca-ri-nh-o"
      ],
      "a": 0,
      "e": "O dígrafo <b>nh</b> não se separa: ca-ri-nho."
    },
    {
      "id": "si7",
      "t": "mc",
      "q": "\"Paraguai\" apresenta:",
      "o": [
        "tritongo",
        "hiato",
        "ditongo decrescente apenas",
        "dígrafo vocálico"
      ],
      "a": 0,
      "e": "Em Pa-ra-<b>guai</b> há três vogais na mesma sílaba (u-a-i): tritongo."
    },
    {
      "id": "si8",
      "t": "mc",
      "q": "Quanto à sílaba tônica, \"fácil\" é:",
      "o": [
        "paroxítona",
        "oxítona",
        "proparoxítona",
        "monossílabo"
      ],
      "a": 0,
      "e": "<b>Fá</b>-cil: a tônica é a penúltima. Leva acento por terminar em <b>l</b>."
    },
    {
      "id": "si9",
      "t": "mc",
      "q": "Qual é a divisão silábica correta de \"excesso\"?",
      "o": [
        "ex-ces-so",
        "e-xces-so",
        "exc-es-so",
        "ex-ce-sso"
      ],
      "a": 0,
      "e": "Separam-se o <b>xc</b> e o <b>ss</b>: ex-ces-so."
    },
    {
      "id": "si10",
      "t": "mc",
      "q": "Qual palavra é oxítona?",
      "o": [
        "ruim",
        "útil",
        "pássaro",
        "mesa"
      ],
      "a": 0,
      "e": "ru-<b>IM</b>: a tônica é a última sílaba. Por isso \"ruim\" não leva acento (o i forma sílaba com m)."
    },
    {
      "id": "si11",
      "t": "mc",
      "q": "Qual é a divisão silábica correta de \"ritmo\"?",
      "o": [
        "rit-mo",
        "ri-tmo",
        "ritm-o",
        "ri-ti-mo"
      ],
      "a": 0,
      "e": "A consoante muda fica na sílaba anterior: rit-mo, ap-to, ad-mi-rar."
    },
    {
      "id": "si-v1",
      "t": "vf",
      "q": "Toda palavra proparoxítona é acentuada.",
      "a": true,
      "e": "Sim: lâmpada, médico, árvore — não há exceção."
    },
    {
      "id": "si-v2",
      "t": "vf",
      "q": "A divisão silábica correta de \"carro\" é ca-rro.",
      "a": false,
      "e": "O <b>rr</b> se separa: car-ro."
    },
    {
      "id": "si-v3",
      "t": "vf",
      "q": "\"Saída\" tem hiato.",
      "a": true,
      "e": "Sa-í-da: o a e o i ficam em sílabas diferentes."
    },
    {
      "id": "si-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "A",
        "pronúncia",
        "correta",
        "é",
        "rúbrica."
      ],
      "a": 4,
      "correcao": "rubrica",
      "e": "Diz-se ru-<b>BRI</b>-ca, paroxítona, sem acento."
    },
    {
      "id": "si-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Dividi",
        "assim:",
        "ca-rin-ho."
      ],
      "a": 2,
      "correcao": "ca-ri-nho",
      "e": "O dígrafo <b>nh</b> não se separa."
    }
  ]
};

export default modulo;

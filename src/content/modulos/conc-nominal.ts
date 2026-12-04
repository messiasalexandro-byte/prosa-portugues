import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "conc-nominal",
  "titulo": "Concordância nominal",
  "nivel": "Intermediário",
  "icone": "≡",
  "cor": "#DB2777",
  "resumo": "Meio, bastante, menos, anexo, obrigado, proibido e companhia.",
  "teoria": [
    {
      "h": "Regra geral",
      "p": "Artigos, adjetivos, numerais e pronomes concordam com o substantivo: <b>as</b> blusa<b>s</b> nova<b>s</b>."
    },
    {
      "h": "MEIO",
      "p": "Como <b>advérbio</b> (= um pouco), não varia: <span class=\"ex ok\">✔ Ela está meio cansada.</span> <span class=\"ex no\">✘ meia cansada</span>\n        <br>Como <b>numeral</b> (= metade), varia: <span class=\"ex ok\">✔ meia hora</span>, <span class=\"ex ok\">✔ meio-dia e meia (hora)</span>."
    },
    {
      "h": "MENOS e BASTANTE",
      "p": "<b>Menos</b> nunca varia: <span class=\"ex ok\">✔ menos pessoas</span> <span class=\"ex no\">✘ menas pessoas</span>\n        <br><b>Bastante</b> = muito(s): varia se acompanha substantivo. <span class=\"ex ok\">✔ bastantes livros</span>; não varia junto de adjetivo ou verbo: <span class=\"ex ok\">✔ Elas são bastante simpáticas.</span>"
    },
    {
      "h": "Palavras que variam",
      "p": "<b>Obrigado, anexo, incluso, mesmo, próprio, quite</b> concordam com quem/o que se refere:\n        <br><span class=\"ex ok\">✔ Ela disse: — Muito obrigada.</span><br><span class=\"ex ok\">✔ Seguem anexas as planilhas.</span><br><span class=\"ex ok\">✔ Elas mesmas resolveram.</span><br><span class=\"ex ok\">✔ Estamos quites.</span>\n        <br>A locução <b>em anexo</b> não varia: Seguem em anexo as planilhas."
    },
    {
      "h": "É proibido / é necessário",
      "p": "Sem artigo, a expressão fica no masculino singular: <span class=\"ex ok\">✔ É proibido entrada.</span> <span class=\"ex ok\">✔ Água é bom para a saúde.</span>\n        <br>Com artigo, concorda: <span class=\"ex ok\">✔ É proibida a entrada.</span> <span class=\"ex ok\">✔ A água é boa para a saúde.</span>"
    },
    {
      "h": "SÓ e A SÓS",
      "p": "<b>Só</b> = sozinho varia: Eles estão <b>sós</b>. <b>Só</b> = somente não varia: Só eles vieram. A expressão <b>a sós</b> é fixa."
    }
  ],
  "exercicios": [
    {
      "id": "cn1",
      "t": "mc",
      "q": "A porta estava ___ aberta.",
      "o": [
        "meio",
        "meia"
      ],
      "a": 0,
      "e": "<b>Meio</b> = um pouco (advérbio): invariável."
    },
    {
      "id": "cn2",
      "t": "mc",
      "q": "Hoje havia ___ gente na fila.",
      "o": [
        "menos",
        "menas"
      ],
      "a": 0,
      "e": "<b>Menos</b> é invariável. \"Menas\" não existe."
    },
    {
      "id": "cn3",
      "t": "mc",
      "q": "A aluna agradeceu: \"Muito ___, professor!\"",
      "o": [
        "obrigada",
        "obrigado"
      ],
      "a": 0,
      "e": "Quem fala é mulher: <b>obrigada</b>."
    },
    {
      "id": "cn4",
      "t": "mc",
      "q": "Seguem ___ as notas fiscais.",
      "o": [
        "anexas",
        "anexo",
        "anexa"
      ],
      "a": 0,
      "e": "<b>Anexo</b> concorda com o substantivo: notas → <b>anexas</b>. (Ou: seguem <i>em anexo</i>.)"
    },
    {
      "id": "cn5",
      "t": "mc",
      "q": "É ___ a entrada de animais.",
      "o": [
        "proibida",
        "proibido"
      ],
      "a": 0,
      "e": "Com artigo (<i>a</i> entrada), concorda: <b>proibida</b>."
    },
    {
      "id": "cn6",
      "t": "mc",
      "q": "É ___ entrada de animais.",
      "o": [
        "proibido",
        "proibida"
      ],
      "a": 0,
      "e": "Sem artigo, fica invariável: é <b>proibido</b> entrada."
    },
    {
      "id": "cn7",
      "t": "mc",
      "q": "Havia ___ motivos para desistir.",
      "o": [
        "bastantes",
        "bastante"
      ],
      "a": 0,
      "e": "Acompanhando substantivo (= muitos), varia: <b>bastantes</b> motivos."
    },
    {
      "id": "cn8",
      "t": "mc",
      "q": "As alunas são ___ dedicadas.",
      "o": [
        "bastante",
        "bastantes"
      ],
      "a": 0,
      "e": "Junto de adjetivo (= muito), é advérbio: invariável."
    },
    {
      "id": "cn9",
      "t": "mc",
      "q": "Já é meio-dia e ___.",
      "o": [
        "meia",
        "meio"
      ],
      "a": 0,
      "e": "Meio-dia e meia (hora): <b>meia</b>."
    },
    {
      "id": "cn10",
      "t": "mc",
      "q": "Elas ___ organizaram a festa.",
      "o": [
        "mesmas",
        "mesmo"
      ],
      "a": 0,
      "e": "<b>Mesmo</b> = próprio concorda: elas <b>mesmas</b>."
    },
    {
      "id": "cn11",
      "t": "mc",
      "q": "Paguei tudo; agora estou ___ com o banco.",
      "o": [
        "quite",
        "quites"
      ],
      "a": 0,
      "e": "Concorda com o sujeito (eu, singular): <b>quite</b>. No plural: estamos quites."
    },
    {
      "id": "cn-v1",
      "t": "vf",
      "q": "Uma mulher, ao agradecer, deve dizer \"obrigada\".",
      "a": true,
      "e": "<b>Obrigado</b> concorda com quem fala."
    },
    {
      "id": "cn-v2",
      "t": "vf",
      "q": "\"É proibida entrada\", sem artigo, está correto.",
      "a": false,
      "e": "Sem artigo: <b>é proibido entrada</b>. Com artigo: é proibida <b>a</b> entrada."
    },
    {
      "id": "cn-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ela",
        "ficou",
        "meia",
        "preocupada."
      ],
      "a": 2,
      "correcao": "meio",
      "e": "<b>Meio</b> = um pouco: invariável."
    },
    {
      "id": "cn-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Havia",
        "menas",
        "pessoas",
        "hoje."
      ],
      "a": 1,
      "correcao": "menos",
      "e": "\"Menas\" não existe."
    },
    {
      "id": "cn-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Seguem",
        "anexo",
        "as",
        "planilhas."
      ],
      "a": 1,
      "correcao": "anexas",
      "e": "<b>Anexo</b> concorda: planilhas anexas."
    }
  ]
};

export default modulo;

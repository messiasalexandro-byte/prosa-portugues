import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "crase",
  "titulo": "Crase",
  "nivel": "Intermediário",
  "icone": "à",
  "cor": "#0891B2",
  "resumo": "O acento grave sem medo: regra geral, truques, casos proibidos e facultativos.",
  "teoria": [
    {
      "h": "O que é crase",
      "p": "É a fusão da <b>preposição a</b> com o <b>artigo a</b> (ou com o \"a\" de aquele, aquela, aquilo). Marca-se com o acento grave: <b>à</b>.\n        <br>Vou + a (preposição) + a escola (artigo) = Vou <b>à</b> escola."
    },
    {
      "h": "O truque do masculino",
      "p": "Troque a palavra feminina por uma masculina. Se aparecer <b>ao</b>, tem crase:\n        <br>Vou <b>à</b> feira → Vou <b>ao</b> mercado. ✔\n        <br>Comprei a blusa → Comprei o casaco. (sem \"ao\": sem crase)"
    },
    {
      "h": "O truque do \"volto\"",
      "p": "Para lugares: <i>\"Se vou a e volto da, crase há. Se vou a e volto de, crase pra quê?\"</i>\n        <br>Vou <b>à</b> Bahia (volto da Bahia). Vou <b>a</b> Curitiba (volto de Curitiba)."
    },
    {
      "h": "Crase obrigatória",
      "p": "<ul>\n        <li>Horas exatas: às 8h, à uma hora, das 9h às 18h.</li>\n        <li>Locuções femininas: às vezes, à noite, à tarde, à medida que, à custa de, à vista.</li>\n        <li>\"À moda de\", mesmo oculto: bife à (moda) milanesa, gol à Pelé.</li>\n        <li>Aquele/aquela/aquilo depois de termo que pede \"a\": Refiro-me <b>àquele</b> livro.</li></ul>"
    },
    {
      "h": "Crase proibida",
      "p": "<ul>\n        <li>Antes de palavra masculina: andar a pé, a cavalo.</li>\n        <li>Antes de verbo: a partir de, começou a chover.</li>\n        <li>Antes da maioria dos pronomes: a ela, a você, a Vossa Excelência, a esta, a alguém.</li>\n        <li>\"A\" singular antes de palavra no plural: Falei a pessoas estranhas.</li>\n        <li>Entre palavras repetidas: cara a cara, gota a gota.</li>\n        <li>Antes de artigo indefinido: Fui a uma festa.</li></ul>"
    },
    {
      "h": "Crase facultativa",
      "p": "<ul><li>Antes de pronome possessivo feminino no singular: Fui a/à minha casa.</li>\n        <li>Antes de nome próprio feminino: Entreguei a/à Maria.</li>\n        <li>Depois de \"até\": Fui até a/à praia.</li></ul>"
    },
    {
      "h": "Casa, terra e distância",
      "p": "<b>Casa</b> (o próprio lar, sem especificar) não tem crase: Voltei a casa. Especificada, tem: Voltei <b>à</b> casa dos meus pais.\n        <br><b>Terra</b> (oposto de bordo): Os marinheiros desceram a terra. <b>Distância</b> só tem crase se especificada: à distância de 50 m."
    }
  ],
  "exercicios": [
    {
      "id": "cr1",
      "t": "mc",
      "q": "Amanhã vou ___ farmácia.",
      "o": [
        "à",
        "a",
        "há"
      ],
      "a": 0,
      "e": "Vou <b>ao</b> mercado → vou <b>à</b> farmácia."
    },
    {
      "id": "cr2",
      "t": "mc",
      "q": "Ele saiu ___ pé.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "Antes de palavra masculina (<i>pé</i>) não há crase."
    },
    {
      "id": "cr3",
      "t": "mc",
      "q": "A loja abre ___ 9h.",
      "o": [
        "às",
        "as",
        "ás",
        "há"
      ],
      "a": 0,
      "e": "Hora exata: <b>às</b> 9h."
    },
    {
      "id": "cr4",
      "t": "mc",
      "q": "Começou ___ chover forte.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "Antes de verbo não há crase."
    },
    {
      "id": "cr5",
      "t": "mc",
      "q": "Nas férias vamos ___ Curitiba.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "Volto <b>de</b> Curitiba → vou <b>a</b> Curitiba (sem crase)."
    },
    {
      "id": "cr6",
      "t": "mc",
      "q": "Nas férias vamos ___ Bahia.",
      "o": [
        "à",
        "a"
      ],
      "a": 0,
      "e": "Volto <b>da</b> Bahia → vou <b>à</b> Bahia."
    },
    {
      "id": "cr7",
      "t": "mc",
      "q": "Entreguei o relatório ___ ela.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "Antes de pronome pessoal não há crase."
    },
    {
      "id": "cr8",
      "t": "mc",
      "q": "Ficamos frente ___ frente com o problema.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "Entre palavras repetidas não há crase: frente a frente, cara a cara."
    },
    {
      "id": "cr9",
      "t": "mc",
      "q": "Pedi um filé ___ parmegiana.",
      "o": [
        "à",
        "a"
      ],
      "a": 0,
      "e": "Está implícito \"à moda\": filé <b>à</b> (moda) parmegiana."
    },
    {
      "id": "cr10",
      "t": "mc",
      "q": "Refiro-me ___ proposta apresentada ontem. (aquela)",
      "o": [
        "àquela",
        "aquela",
        "á aquela",
        "há aquela"
      ],
      "a": 0,
      "e": "Refiro-me <b>a</b> + <b>a</b>quela = <b>àquela</b>."
    },
    {
      "id": "cr11",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Saí às pressas e cheguei à noite.",
        "Saí as pressas e cheguei a noite.",
        "Saí às pressas e cheguei a noite.",
        "Saí as pressas e cheguei à noite."
      ],
      "a": 0,
      "e": "<b>Às pressas</b> e <b>à noite</b> são locuções adverbiais femininas: levam crase."
    },
    {
      "id": "cr12",
      "t": "mc",
      "q": "O pagamento será feito ___ vista.",
      "o": [
        "à",
        "a"
      ],
      "a": 0,
      "e": "Locução adverbial feminina: <b>à vista</b>."
    },
    {
      "id": "cr13",
      "t": "mc",
      "q": "Falei ___ pessoas que não conhecia.",
      "o": [
        "a",
        "à",
        "às"
      ],
      "a": 0,
      "e": "\"A\" no singular antes de palavra no plural é só preposição: sem crase. (Com \"as\": falei <b>às</b> pessoas.)"
    },
    {
      "id": "cr14",
      "t": "mc",
      "q": "O expediente vai das 8h ___ 17h.",
      "o": [
        "às",
        "as",
        "a"
      ],
      "a": 0,
      "e": "Se começa com \"das\", termina com \"<b>às</b>\". (Com \"de 8h a 17h\", sem crase.)"
    },
    {
      "id": "cr15",
      "t": "mc",
      "q": "Os marinheiros desceram ___ terra.",
      "o": [
        "a",
        "à"
      ],
      "a": 0,
      "e": "\"Terra\" no sentido de chão firme (oposto de bordo) não leva artigo: sem crase."
    },
    {
      "id": "cr-v1",
      "t": "vf",
      "q": "Antes de verbo no infinitivo não ocorre crase.",
      "a": true,
      "e": "Começou <b>a</b> chover; a partir de hoje."
    },
    {
      "id": "cr-v2",
      "t": "vf",
      "q": "\"Vou à Curitiba\" está correto.",
      "a": false,
      "e": "Volto <b>de</b> Curitiba → vou <b>a</b> Curitiba."
    },
    {
      "id": "cr-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Fomos",
        "à",
        "pé",
        "até",
        "o",
        "parque."
      ],
      "a": 1,
      "correcao": "a",
      "e": "Antes de palavra masculina (pé) não há crase."
    },
    {
      "id": "cr-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Entreguei",
        "o",
        "livro",
        "à",
        "ele."
      ],
      "a": 3,
      "correcao": "a",
      "e": "Antes de pronome pessoal não há crase."
    },
    {
      "id": "cr-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "A",
        "reunião",
        "começa",
        "as",
        "15h."
      ],
      "a": 3,
      "correcao": "às",
      "e": "Hora exata: <b>às</b> 15h."
    },
    {
      "id": "cr-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Chegamos",
        "à",
        "escola",
        "às",
        "sete",
        "horas."
      ],
      "e": "Chegar <b>a</b> + <b>a</b> escola; hora exata: <b>às</b>."
    }
  ]
};

export default modulo;

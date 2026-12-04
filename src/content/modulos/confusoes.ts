import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "confusoes",
  "titulo": "Palavras que confundem",
  "nivel": "Básico",
  "icone": "≠",
  "cor": "#E11D48",
  "resumo": "Mal × mau, mas × mais, há × a, onde × aonde, senão × se não e outras.",
  "teoria": [
    {
      "h": "MAL × MAU",
      "p": "<b>Mau</b> é o contrário de <b>bom</b>. <b>Mal</b> é o contrário de <b>bem</b>.\n        <br><span class=\"ex ok\">✔ Ele é um mau aluno. (bom aluno)</span><br><span class=\"ex ok\">✔ Ele se comportou mal. (bem)</span><br><span class=\"ex ok\">✔ Mal cheguei, começou a chover. (= assim que)</span>"
    },
    {
      "h": "MAS × MAIS",
      "p": "<b>Mas</b> = porém, contudo. <b>Mais</b> = quantidade, oposto de menos.\n        <br><span class=\"ex ok\">✔ Quis ir, mas choveu.</span> <span class=\"ex ok\">✔ Quero mais café.</span>"
    },
    {
      "h": "HÁ × A (tempo)",
      "p": "<b>Há</b> = tempo passado (troca por \"faz\"). <b>A</b> = futuro ou distância.\n        <br><span class=\"ex ok\">✔ Ele saiu há duas horas.</span><br><span class=\"ex ok\">✔ Daqui a duas horas ele chega.</span><br><span class=\"ex ok\">✔ Estamos a 5 km da praia.</span>\n        <br>Atenção: \"há dois anos <b>atrás</b>\" é redundante — use \"há dois anos\" ou \"dois anos atrás\"."
    },
    {
      "h": "ONDE × AONDE",
      "p": "<b>Onde</b> = lugar em que algo está (estático). <b>Aonde</b> = para onde (verbos de movimento com \"a\").\n        <br><span class=\"ex ok\">✔ Onde você mora?</span> <span class=\"ex ok\">✔ Aonde você vai?</span>"
    },
    {
      "h": "SENÃO × SE NÃO",
      "p": "<b>Senão</b> = caso contrário, a não ser, exceto. <b>Se não</b> = se + não (condição).\n        <br><span class=\"ex ok\">✔ Corra, senão vai perder o ônibus.</span><br><span class=\"ex ok\">✔ Se não chover, iremos à praia.</span>"
    },
    {
      "h": "A FIM DE × AFIM",
      "p": "<b>A fim de</b> = com a finalidade de. <b>Afim</b> = que tem afinidade, semelhante.\n        <br><span class=\"ex ok\">✔ Estudo a fim de passar.</span> <span class=\"ex ok\">✔ Biologia e química são áreas afins.</span>"
    },
    {
      "h": "MIM × EU",
      "p": "Antes de verbo no infinitivo que tem sujeito, use <b>eu</b>: <span class=\"ex ok\">✔ Isto é para eu fazer.</span>\n        <br>Sem verbo depois, use <b>mim</b>: <span class=\"ex ok\">✔ Isto é para mim.</span><br><span class=\"ex ok\">✔ Entre mim e você.</span> <span class=\"ex no\">✘ Entre eu e você.</span>"
    },
    {
      "h": "Outros pares",
      "p": "<ul>\n        <li><b>A gente</b> (nós) × <b>agente</b> (quem age: agente de saúde).</li>\n        <li><b>Em vez de</b> (no lugar de) × <b>ao invés de</b> (ao contrário de): \"Desceu ao invés de subir.\"</li>\n        <li><b>Acerca de</b> (sobre) × <b>há cerca de</b> (faz aproximadamente).</li>\n        <li><b>Demais</b> (excessivamente; os outros) × <b>de mais</b> (oposto de \"de menos\").</li>\n        <li><b>Tampouco</b> (também não) × <b>tão pouco</b> (muito pouco).</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "cf1",
      "t": "mc",
      "q": "Ele não é um ___ funcionário.",
      "o": [
        "mau",
        "mal"
      ],
      "a": 0,
      "e": "Oposto de \"bom funcionário\": <b>mau</b>."
    },
    {
      "id": "cf2",
      "t": "mc",
      "q": "Dormi ___ esta noite.",
      "o": [
        "mal",
        "mau"
      ],
      "a": 0,
      "e": "Oposto de \"dormi bem\": <b>mal</b>."
    },
    {
      "id": "cf3",
      "t": "mc",
      "q": "Eu queria ir, ___ estava sem dinheiro.",
      "o": [
        "mas",
        "mais"
      ],
      "a": 0,
      "e": "Ideia de oposição (= porém): <b>mas</b>."
    },
    {
      "id": "cf4",
      "t": "mc",
      "q": "Moro aqui ___ dez anos.",
      "o": [
        "há",
        "a",
        "à"
      ],
      "a": 0,
      "e": "Tempo passado (= faz dez anos): <b>há</b>."
    },
    {
      "id": "cf5",
      "t": "mc",
      "q": "A reunião será daqui ___ dez dias.",
      "o": [
        "a",
        "há",
        "à"
      ],
      "a": 0,
      "e": "Tempo futuro: <b>a</b>."
    },
    {
      "id": "cf6",
      "t": "mc",
      "q": "___ você vai com tanta pressa?",
      "o": [
        "Aonde",
        "Onde"
      ],
      "a": 0,
      "e": "Verbo de movimento (ir a): <b>aonde</b>."
    },
    {
      "id": "cf7",
      "t": "mc",
      "q": "___ fica a farmácia mais próxima?",
      "o": [
        "Onde",
        "Aonde"
      ],
      "a": 0,
      "e": "Lugar estático (ficar em): <b>onde</b>."
    },
    {
      "id": "cf8",
      "t": "mc",
      "q": "Estude, ___ não vai passar.",
      "o": [
        "senão",
        "se não"
      ],
      "a": 0,
      "e": "Equivale a \"caso contrário\": <b>senão</b>."
    },
    {
      "id": "cf9",
      "t": "mc",
      "q": "___ fizer sol, ficaremos em casa.",
      "o": [
        "Se não",
        "Senão"
      ],
      "a": 0,
      "e": "Condição (se + não): <b>se não</b> fizer sol. Dá para trocar por \"caso não\"."
    },
    {
      "id": "cf10",
      "t": "mc",
      "q": "Ela trabalha muito ___ comprar a casa própria.",
      "o": [
        "a fim de",
        "afim de",
        "afim"
      ],
      "a": 0,
      "e": "Finalidade: <b>a fim de</b>."
    },
    {
      "id": "cf11",
      "t": "mc",
      "q": "O professor deixou o exercício para ___ resolver.",
      "o": [
        "eu",
        "mim"
      ],
      "a": 0,
      "e": "\"Eu\" é sujeito do verbo <i>resolver</i>: para <b>eu</b> resolver."
    },
    {
      "id": "cf12",
      "t": "mc",
      "q": "Isso fica só entre ___ e você.",
      "o": [
        "mim",
        "eu"
      ],
      "a": 0,
      "e": "Depois de preposição, sem verbo: entre <b>mim</b> e você."
    },
    {
      "id": "cf13",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Ele chegou há dois anos.",
        "Ele chegou há dois anos atrás.",
        "Ele chegou a dois anos atrás.",
        "Ele chegou à dois anos."
      ],
      "a": 0,
      "e": "<b>Há</b> já indica passado; \"atrás\" seria redundante."
    },
    {
      "id": "cf14",
      "t": "mc",
      "q": "Os palestrantes falaram ___ da reforma tributária.",
      "o": [
        "acerca",
        "há cerca",
        "a cerca"
      ],
      "a": 0,
      "e": "<b>Acerca de</b> = sobre, a respeito de."
    },
    {
      "id": "cf15",
      "t": "mc",
      "q": "___ vamos viajar no feriado.",
      "o": [
        "A gente",
        "Agente"
      ],
      "a": 0,
      "e": "<b>A gente</b> = nós (duas palavras). <i>Agente</i> é quem age."
    },
    {
      "id": "cf-v1",
      "t": "vf",
      "q": "\"Mal\" é o contrário de \"bem\".",
      "a": true,
      "e": "<b>Mal</b> ↔ bem; <b>mau</b> ↔ bom."
    },
    {
      "id": "cf-v2",
      "t": "vf",
      "q": "\"Há dois anos atrás\" é a forma mais adequada.",
      "a": false,
      "e": "Redundante: use \"há dois anos\" ou \"dois anos atrás\"."
    },
    {
      "id": "cf-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ele",
        "é",
        "um",
        "mal",
        "motorista."
      ],
      "a": 3,
      "correcao": "mau",
      "e": "Oposto de \"bom motorista\": <b>mau</b>."
    },
    {
      "id": "cf-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Aonde",
        "você",
        "mora?"
      ],
      "a": 0,
      "correcao": "Onde",
      "e": "Morar <b>em</b>: lugar fixo, <b>onde</b>."
    },
    {
      "id": "cf-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Isso",
        "é",
        "para",
        "mim",
        "fazer."
      ],
      "a": 3,
      "correcao": "eu",
      "e": "Sujeito do infinitivo: para <b>eu</b> fazer."
    }
  ]
};

export default modulo;

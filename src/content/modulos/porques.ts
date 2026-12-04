import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "porques",
  "titulo": "Os porquês",
  "nivel": "Básico",
  "icone": "?",
  "cor": "#F59E0B",
  "resumo": "Por que, por quê, porque e porquê — sem nunca mais errar.",
  "teoria": [
    {
      "h": "POR QUE (separado, sem acento)",
      "p": "Em perguntas, diretas ou indiretas, e quando equivale a \"por qual motivo\" ou \"pelo qual\":\n        <br><span class=\"ex ok\">✔ Por que você saiu?</span><br><span class=\"ex ok\">✔ Não sei por que ele saiu.</span><br><span class=\"ex ok\">✔ O caminho por que passei (pelo qual).</span>"
    },
    {
      "h": "POR QUÊ (separado, com acento)",
      "p": "No <b>fim da frase</b> ou antes de uma pausa forte:\n        <br><span class=\"ex ok\">✔ Você saiu por quê?</span><br><span class=\"ex ok\">✔ Ele não veio e não disse por quê.</span>"
    },
    {
      "h": "PORQUE (junto, sem acento)",
      "p": "É conjunção de <b>causa ou explicação</b>. Dá para trocar por \"pois\":\n        <br><span class=\"ex ok\">✔ Saí porque estava cansado.</span><br><span class=\"ex ok\">✔ Leve o guarda-chuva, porque vai chover.</span>"
    },
    {
      "h": "PORQUÊ (junto, com acento)",
      "p": "É <b>substantivo</b> — vem com artigo ou outro determinante (o, um, este) e pode ir para o plural:\n        <br><span class=\"ex ok\">✔ Não entendi o porquê da briga.</span><br><span class=\"ex ok\">✔ Ele explicou os porquês da decisão.</span>"
    },
    {
      "h": "Resumo em uma linha",
      "p": "Pergunta → <b>por que</b>. Fim de frase → <b>por quê</b>. Resposta → <b>porque</b>. Com artigo → <b>o porquê</b>."
    }
  ],
  "exercicios": [
    {
      "id": "pq1",
      "t": "mc",
      "q": "___ você não veio à aula?",
      "o": [
        "Por que",
        "Porque",
        "Por quê",
        "Porquê"
      ],
      "a": 0,
      "e": "Pergunta direta no início: <b>por que</b>."
    },
    {
      "id": "pq2",
      "t": "mc",
      "q": "Você não veio à aula ___?",
      "o": [
        "por quê",
        "por que",
        "porque",
        "porquê"
      ],
      "a": 0,
      "e": "No fim da frase, o \"que\" fica tônico: <b>por quê</b>."
    },
    {
      "id": "pq3",
      "t": "mc",
      "q": "Não vim ___ estava doente.",
      "o": [
        "porque",
        "por que",
        "por quê",
        "porquê"
      ],
      "a": 0,
      "e": "Explicação/causa (= pois): <b>porque</b>."
    },
    {
      "id": "pq4",
      "t": "mc",
      "q": "Ninguém entendeu o ___ da demissão.",
      "o": [
        "porquê",
        "por quê",
        "porque",
        "por que"
      ],
      "a": 0,
      "e": "Com artigo (<i>o</i>), é substantivo: <b>porquê</b>."
    },
    {
      "id": "pq5",
      "t": "mc",
      "q": "Gostaria de saber ___ o voo atrasou.",
      "o": [
        "por que",
        "porque",
        "porquê",
        "por quê"
      ],
      "a": 0,
      "e": "Pergunta indireta (= por qual motivo): <b>por que</b>."
    },
    {
      "id": "pq6",
      "t": "mc",
      "q": "Estes são os desafios ___ passamos.",
      "o": [
        "por que",
        "porque",
        "porquê",
        "por quê"
      ],
      "a": 0,
      "e": "Equivale a \"pelos quais\": <b>por que</b>."
    },
    {
      "id": "pq7",
      "t": "mc",
      "q": "Ele chorou sem saber ___.",
      "o": [
        "por quê",
        "por que",
        "porque",
        "porquê"
      ],
      "a": 0,
      "e": "Fim de frase: <b>por quê</b>."
    },
    {
      "id": "pq8",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Fiquei em casa porque choveu.",
        "Fiquei em casa por que choveu.",
        "Fiquei em casa porquê choveu.",
        "Fiquei em casa por quê choveu."
      ],
      "a": 0,
      "e": "Causa (= pois): <b>porque</b>."
    },
    {
      "id": "pq9",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Há muitos porquês sem resposta.",
        "Há muitos por quês sem resposta.",
        "Há muitos porques sem resposta.",
        "Há muitos por ques sem resposta."
      ],
      "a": 0,
      "e": "Substantivo no plural: <b>porquês</b>."
    },
    {
      "id": "pq10",
      "t": "fill",
      "q": "Complete: \"Estudei muito, ___ queria passar.\" (= pois)",
      "a": [
        "porque"
      ],
      "e": "Explicação, troca por \"pois\": <b>porque</b>."
    },
    {
      "id": "pq-v1",
      "t": "vf",
      "q": "\"Porquê\", junto e com acento, é substantivo.",
      "a": true,
      "e": "Vem com artigo: <b>o porquê</b>."
    },
    {
      "id": "pq-v2",
      "t": "vf",
      "q": "No fim da pergunta, usa-se \"por que\" sem acento.",
      "a": false,
      "e": "No fim da frase é <b>por quê</b>."
    },
    {
      "id": "pq-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Porque",
        "você",
        "não",
        "me",
        "ligou?"
      ],
      "a": 0,
      "correcao": "Por que",
      "e": "Pergunta: <b>por que</b>, separado."
    },
    {
      "id": "pq-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ninguém",
        "sabe",
        "o",
        "porque",
        "da",
        "briga."
      ],
      "a": 3,
      "correcao": "porquê",
      "e": "Com artigo, é substantivo: <b>o porquê</b>."
    },
    {
      "id": "pq-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Não",
        "sei",
        "por",
        "que",
        "ele",
        "saiu."
      ],
      "e": "Pergunta indireta: <b>por que</b> separado."
    }
  ]
};

export default modulo;

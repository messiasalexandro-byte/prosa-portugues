import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "conc-verbal",
  "titulo": "Concordância verbal",
  "nivel": "Intermediário",
  "icone": "⇄",
  "cor": "#9333EA",
  "resumo": "Verbo combinando com o sujeito: haver, fazer, se, coletivos e mais.",
  "teoria": [
    {
      "h": "Regra geral",
      "p": "O verbo concorda em número e pessoa com o sujeito: <b>Os alunos chegaram.</b> Cuidado com o sujeito depois do verbo: <span class=\"ex ok\">✔ Chegaram as encomendas.</span> <span class=\"ex no\">✘ Chegou as encomendas.</span>"
    },
    {
      "h": "HAVER no sentido de existir",
      "p": "É <b>impessoal</b>: fica sempre no singular, inclusive quando ajudado por outro verbo.\n        <br><span class=\"ex ok\">✔ Havia muitas pessoas.</span> <span class=\"ex no\">✘ Haviam muitas pessoas.</span><br><span class=\"ex ok\">✔ Deve haver soluções.</span> <span class=\"ex no\">✘ Devem haver soluções.</span>\n        <br>Já <b>existir</b> concorda normalmente: Existem soluções."
    },
    {
      "h": "FAZER indicando tempo",
      "p": "Também é impessoal: <span class=\"ex ok\">✔ Faz dez anos que não o vejo.</span> <span class=\"ex no\">✘ Fazem dez anos.</span><br><span class=\"ex ok\">✔ Vai fazer dois meses.</span>"
    },
    {
      "h": "Verbo + SE",
      "p": "<b>Voz passiva</b> (verbo transitivo direto): concorda com o sujeito. <span class=\"ex ok\">✔ Vendem-se casas.</span> (casas são vendidas)\n        <br><b>Sujeito indeterminado</b> (verbo com preposição): fica no singular. <span class=\"ex ok\">✔ Precisa-se de vendedores.</span> <span class=\"ex ok\">✔ Trata-se de casos graves.</span>"
    },
    {
      "h": "Coletivos e partitivos",
      "p": "Com \"a maioria de\", \"grande parte de\" + plural, o verbo pode ficar no singular ou no plural:\n        <br><span class=\"ex ok\">✔ A maioria dos alunos faltou / faltaram.</span>\n        <br><b>Mais de um</b> pede singular: Mais de um candidato desistiu."
    },
    {
      "h": "Verbo SER com horas e datas",
      "p": "Concorda com o numeral: <span class=\"ex ok\">✔ São dez horas.</span> <span class=\"ex ok\">✔ É uma hora.</span> <span class=\"ex ok\">✔ É meio-dia.</span><br>Datas: Hoje <b>são</b> 4 de dezembro / Hoje <b>é</b> (dia) 4 de dezembro."
    },
    {
      "h": "Sujeito composto",
      "p": "Antes do verbo: plural. <span class=\"ex ok\">✔ Pedro e Ana viajaram.</span><br>Depois do verbo: plural ou concordância com o mais próximo. <span class=\"ex ok\">✔ Viajou Pedro e Ana.</span> <span class=\"ex ok\">✔ Viajaram Pedro e Ana.</span>"
    }
  ],
  "exercicios": [
    {
      "id": "cv1",
      "t": "mc",
      "q": "___ muitos problemas na obra.",
      "o": [
        "Havia",
        "Haviam"
      ],
      "a": 0,
      "e": "<b>Haver</b> = existir é impessoal: sempre no singular."
    },
    {
      "id": "cv2",
      "t": "mc",
      "q": "___ cinco anos que me formei.",
      "o": [
        "Faz",
        "Fazem"
      ],
      "a": 0,
      "e": "<b>Fazer</b> indicando tempo decorrido é impessoal: faz cinco anos."
    },
    {
      "id": "cv3",
      "t": "mc",
      "q": "___ apartamentos na praia.",
      "o": [
        "Alugam-se",
        "Aluga-se"
      ],
      "a": 0,
      "e": "Voz passiva: apartamentos são alugados → <b>alugam-se</b> apartamentos."
    },
    {
      "id": "cv4",
      "t": "mc",
      "q": "___ de funcionários com experiência.",
      "o": [
        "Precisa-se",
        "Precisam-se"
      ],
      "a": 0,
      "e": "Verbo com preposição (\"precisar <b>de</b>\") + se: sujeito indeterminado, singular."
    },
    {
      "id": "cv5",
      "t": "mc",
      "q": "Pode ___ várias explicações para isso.",
      "o": [
        "haver",
        "haverem"
      ],
      "a": 0,
      "e": "Haver impessoal não vai para o plural. E o auxiliar também fica no singular: <b>pode haver</b>."
    },
    {
      "id": "cv6",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Devem existir soluções.",
        "Deve existir soluções.",
        "Devem haver soluções.",
        "Deve existirem soluções."
      ],
      "a": 0,
      "e": "<b>Existir</b> concorda com o sujeito (soluções): devem existir. Com haver seria \"deve haver\"."
    },
    {
      "id": "cv7",
      "t": "mc",
      "q": "Já ___ dez horas.",
      "o": [
        "são",
        "é"
      ],
      "a": 0,
      "e": "O verbo ser concorda com as horas: <b>são</b> dez horas."
    },
    {
      "id": "cv8",
      "t": "mc",
      "q": "Mais de um aluno ___ a prova.",
      "o": [
        "perdeu",
        "perderam"
      ],
      "a": 0,
      "e": "\"Mais de um\" leva o verbo para o singular."
    },
    {
      "id": "cv9",
      "t": "mc",
      "q": "___ as inscrições para o concurso.",
      "o": [
        "Terminaram",
        "Terminou"
      ],
      "a": 0,
      "e": "O sujeito (as inscrições) está depois do verbo, mas continua no plural: <b>terminaram</b>."
    },
    {
      "id": "cv10",
      "t": "mc",
      "q": "Qual frase está INCORRETA?",
      "o": [
        "Houveram muitos acidentes.",
        "Houve muitos acidentes.",
        "Ocorreram muitos acidentes.",
        "Aconteceram muitos acidentes."
      ],
      "a": 0,
      "e": "\"Houveram\" está errado: haver = existir/ocorrer fica no singular. Ocorrer e acontecer concordam."
    },
    {
      "id": "cv11",
      "t": "mc",
      "q": "___ de questões delicadas.",
      "o": [
        "Trata-se",
        "Tratam-se"
      ],
      "a": 0,
      "e": "\"Tratar de\" pede preposição: sujeito indeterminado, verbo no singular: <b>trata-se</b>."
    },
    {
      "id": "cv12",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Consertam-se relógios.",
        "Conserta-se relógios.",
        "Precisam-se de ajudantes.",
        "Haviam três vagas."
      ],
      "a": 0,
      "e": "Relógios são consertados: <b>consertam-se</b>. As demais têm erro de concordância."
    },
    {
      "id": "cv-v1",
      "t": "vf",
      "q": "\"Existir\" é impessoal, como \"haver\".",
      "a": false,
      "e": "<b>Existir</b> concorda: existem problemas."
    },
    {
      "id": "cv-v2",
      "t": "vf",
      "q": "\"São duas horas\" está correto.",
      "a": true,
      "e": "O verbo ser concorda com as horas."
    },
    {
      "id": "cv-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Haviam",
        "muitas",
        "pessoas",
        "na",
        "festa."
      ],
      "a": 0,
      "correcao": "Havia",
      "e": "Haver = existir fica no singular."
    },
    {
      "id": "cv-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Fazem",
        "três",
        "anos",
        "que",
        "moro",
        "aqui."
      ],
      "a": 0,
      "correcao": "Faz",
      "e": "Fazer indicando tempo é impessoal."
    },
    {
      "id": "cv-e3",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Aluga-se",
        "casas",
        "na",
        "praia."
      ],
      "a": 0,
      "correcao": "Alugam-se",
      "e": "Casas são alugadas: <b>alugam-se</b>."
    }
  ]
};

export default modulo;

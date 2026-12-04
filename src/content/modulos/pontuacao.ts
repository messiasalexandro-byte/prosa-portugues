import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "pontuacao",
  "titulo": "Pontuação e vírgula",
  "nivel": "Intermediário",
  "icone": ",",
  "cor": "#EA580C",
  "resumo": "Quando a vírgula é obrigatória, quando é proibida e por quê.",
  "teoria": [
    {
      "h": "A regra de ouro",
      "p": "<b>Não</b> se separa com vírgula o sujeito do verbo, nem o verbo do complemento:\n        <br><span class=\"ex no\">✘ Os alunos da turma B, chegaram cedo.</span><br><span class=\"ex ok\">✔ Os alunos da turma B chegaram cedo.</span>"
    },
    {
      "h": "Vocativo",
      "p": "Quem é chamado vai sempre separado por vírgula:\n        <br><span class=\"ex ok\">✔ Maria, venha cá.</span> <span class=\"ex ok\">✔ Bom dia, pessoal!</span>\n        <br>Compare: \"Vamos comer, crianças!\" × \"Vamos comer crianças!\" — a vírgula muda tudo."
    },
    {
      "h": "Aposto e explicações",
      "p": "O aposto explicativo vai entre vírgulas: <span class=\"ex ok\">✔ Brasília, capital do Brasil, foi inaugurada em 1960.</span>\n        <br>Orações explicativas também: <span class=\"ex ok\">✔ O Sol, que é uma estrela, ilumina a Terra.</span>\n        <br>Restritivas, não: <span class=\"ex ok\">✔ Os alunos que estudaram passaram.</span> (só os que estudaram)"
    },
    {
      "h": "Adjunto adverbial deslocado",
      "p": "Termos de tempo, lugar e modo no início da frase costumam ir separados — obrigatoriamente quando longos:\n        <br><span class=\"ex ok\">✔ Depois de uma longa reunião com a diretoria, decidimos adiar.</span><br><span class=\"ex ok\">✔ Ontem (,) choveu muito.</span> (curto: vírgula opcional)"
    },
    {
      "h": "Conjunções",
      "p": "<b>Mas</b> pede vírgula antes: <span class=\"ex ok\">✔ Estudei, mas não passei.</span>\n        <br><b>Porém, contudo, entretanto, portanto</b> deslocados vão entre vírgulas: <span class=\"ex ok\">✔ Estudei; não passei, porém.</span> <span class=\"ex ok\">✔ Ele, portanto, foi aprovado.</span>\n        <br><b>E</b> normalmente não leva vírgula, exceto com sujeitos diferentes: <span class=\"ex ok\">✔ Eu limpei a casa, e ela fez o almoço.</span>"
    },
    {
      "h": "Outros usos",
      "p": "<ul><li>Enumerações: Comprei arroz, feijão e café.</li>\n        <li>Datas e lugares: São Paulo, 4 de dezembro de 2026.</li>\n        <li>Verbo subentendido: Eu prefiro café; ela, chá.</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "pt1",
      "t": "mc",
      "q": "Qual frase está pontuada corretamente?",
      "o": [
        "Os funcionários da empresa receberam o bônus.",
        "Os funcionários da empresa, receberam o bônus.",
        "Os funcionários, da empresa receberam o bônus.",
        "Os funcionários da empresa receberam, o bônus."
      ],
      "a": 0,
      "e": "Não se separa o sujeito do verbo, nem o verbo do complemento."
    },
    {
      "id": "pt2",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "João, feche a porta.",
        "João feche a porta.",
        "João feche, a porta.",
        "João, feche, a porta."
      ],
      "a": 0,
      "e": "Vocativo (quem é chamado) vai separado por vírgula."
    },
    {
      "id": "pt3",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Machado de Assis, autor de Dom Casmurro, nasceu no Rio.",
        "Machado de Assis autor de Dom Casmurro, nasceu no Rio.",
        "Machado de Assis, autor de Dom Casmurro nasceu no Rio.",
        "Machado de Assis autor de Dom Casmurro nasceu, no Rio."
      ],
      "a": 0,
      "e": "O aposto explicativo fica <b>entre</b> vírgulas — abre e fecha."
    },
    {
      "id": "pt4",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Tentei ligar, mas ninguém atendeu.",
        "Tentei ligar mas, ninguém atendeu.",
        "Tentei, ligar mas ninguém atendeu.",
        "Tentei ligar mas ninguém, atendeu."
      ],
      "a": 0,
      "e": "Usa-se vírgula <b>antes</b> do \"mas\"."
    },
    {
      "id": "pt5",
      "t": "mc",
      "q": "\"Os alunos que estudaram passaram.\" Essa frase significa que:",
      "o": [
        "Só os alunos que estudaram passaram.",
        "Todos os alunos estudaram e passaram.",
        "Nenhum aluno estudou.",
        "Ela está errada por falta de vírgula."
      ],
      "a": 0,
      "e": "Sem vírgulas, a oração é <b>restritiva</b>: restringe aos que estudaram. Com vírgulas, diria que todos estudaram."
    },
    {
      "id": "pt6",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Eu gosto de praia; meu irmão, de montanha.",
        "Eu gosto de praia; meu irmão de, montanha.",
        "Eu, gosto de praia; meu irmão de montanha.",
        "Eu gosto, de praia; meu irmão, de montanha."
      ],
      "a": 0,
      "e": "A vírgula marca o verbo subentendido: meu irmão (gosta) de montanha."
    },
    {
      "id": "pt7",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "A proposta, no entanto, foi recusada.",
        "A proposta no entanto, foi recusada.",
        "A proposta, no entanto foi recusada.",
        "A proposta no entanto foi, recusada."
      ],
      "a": 0,
      "e": "Conjunção deslocada para o meio da frase vai entre vírgulas."
    },
    {
      "id": "pt8",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Na reunião de ontem à tarde, discutimos o orçamento.",
        "Na reunião, de ontem à tarde discutimos o orçamento.",
        "Na reunião de ontem à tarde discutimos, o orçamento.",
        "Na reunião de ontem, à tarde discutimos, o orçamento."
      ],
      "a": 0,
      "e": "Adjunto adverbial longo deslocado para o início: vírgula depois dele."
    },
    {
      "id": "pt9",
      "t": "mc",
      "q": "Qual frase está correta?",
      "o": [
        "Comprei pão, leite, ovos e manteiga.",
        "Comprei, pão, leite, ovos e manteiga.",
        "Comprei pão, leite, ovos, e, manteiga.",
        "Comprei pão leite ovos, e manteiga."
      ],
      "a": 0,
      "e": "Na enumeração, vírgulas entre os itens e \"e\" antes do último, sem vírgula."
    },
    {
      "id": "pt-v1",
      "t": "vf",
      "q": "Não se separa o sujeito do verbo com vírgula.",
      "a": true,
      "e": "Regra de ouro da vírgula."
    },
    {
      "id": "pt-v2",
      "t": "vf",
      "q": "O vocativo sempre vem separado por vírgula.",
      "a": true,
      "e": "Maria, venha cá."
    },
    {
      "id": "pt-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "O",
        "diretor",
        "da",
        "escola,",
        "aprovou",
        "o",
        "projeto."
      ],
      "a": 3,
      "correcao": "escola (sem vírgula)",
      "e": "A vírgula separava o sujeito do verbo."
    },
    {
      "id": "pt-e2",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Estudei",
        "muito",
        "mas,",
        "não",
        "passei."
      ],
      "a": 2,
      "correcao": ", mas",
      "e": "A vírgula vem <b>antes</b> do \"mas\": Estudei muito, mas não passei."
    },
    {
      "id": "pt-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Bom",
        "dia,",
        "pessoal!"
      ],
      "e": "O vocativo (pessoal) vem separado por vírgula."
    }
  ]
};

export default modulo;

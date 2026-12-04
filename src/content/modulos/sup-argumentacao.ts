import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "sup-argumentacao",
  "titulo": "Linguagem acadêmica e argumentação",
  "nivel": "Superior",
  "icone": "⚖️",
  "cor": "#7C3AED",
  "resumo": "Impessoalidade, modalização, tipos de argumento, parágrafo argumentativo e falácias a evitar.",
  "teoria": [
    {
      "h": "Impessoalidade e precisão",
      "p": "O texto acadêmico privilegia a <b>3ª pessoa</b> e foca no objeto, não em quem escreve. (Algumas áreas aceitam a 1ª pessoa do plural; siga a orientação do curso ou da revista.)\n        <br><span class=\"ex no\">✘ Eu acho que a gente precisa de mais dados.</span> <span class=\"ex ok\">✔ São necessários mais dados.</span>\n        <br>Evite <b>coloquialismos</b> (tipo, pra, a gente, super) e <b>juízos vagos</b> (muito bom, coisa, hoje em dia, todo mundo sabe):\n        <span class=\"ex no\">✘ Hoje em dia todo mundo usa celular.</span> <span class=\"ex ok\">✔ Na amostra analisada, 88% dos entrevistados usam o celular diariamente.</span>"
    },
    {
      "h": "Voz passiva e sujeito indeterminado",
      "p": "<ul><li><b>Passiva analítica</b>: <i>Os dados foram analisados.</i></li>\n        <li><b>Passiva sintética</b> (verbo + <b>se</b> apassivador): o verbo concorda com o sujeito — <span class=\"ex ok\">✔ Analisaram-se os dados.</span> <span class=\"ex no\">✘ Analisou-se os dados.</span></li>\n        <li><b>Índice de indeterminação do sujeito</b> (verbo que pede preposição + <b>se</b>): o verbo fica no <b>singular</b> — <span class=\"ex ok\">✔ Precisa-se de novos estudos.</span> <span class=\"ex no\">✘ Precisam-se de novos estudos.</span></li></ul>"
    },
    {
      "h": "Modalização (hedging)",
      "p": "Ciência raramente “prova definitivamente”. Modalizar é ajustar o grau de certeza ao que os dados permitem afirmar:\n        <br><span class=\"ex ok\">✔ Os dados sugerem que…</span> <span class=\"ex ok\">✔ É provável que…</span> <span class=\"ex ok\">✔ Os resultados indicam uma tendência de…</span>\n        <span class=\"ex no\">✘ Isso prova, sem nenhuma dúvida, que…</span>\n        <br>Cuidado com o excesso: modalizar tudo deixa o texto sem posição. Afirme com segurança o que está comprovado."
    },
    {
      "h": "Tipos de argumento",
      "p": "<ul><li><b>Autoridade</b>: cita especialista ou instituição reconhecida <b>na área</b> do tema.</li>\n        <li><b>Exemplificação</b>: ilustra a tese com um caso concreto.</li>\n        <li><b>Dados</b> (comprovação): números, pesquisas, estatísticas com fonte.</li>\n        <li><b>Causa e consequência</b>: mostra por que algo acontece e o que provoca.</li>\n        <li><b>Contra-argumentação/concessão</b>: reconhece a objeção e a supera — <i>Embora o ensino remoto amplie o acesso, ele depende de infraestrutura que muitos não têm.</i></li></ul>"
    },
    {
      "h": "O parágrafo argumentativo",
      "p": "<ul><li><b>Tópico frasal</b>: a primeira frase, que apresenta a ideia central do parágrafo.</li>\n        <li><b>Desenvolvimento</b>: argumentos, dados, exemplos e citações que sustentam essa ideia.</li>\n        <li><b>Fechamento</b>: retoma a ideia ou conclui, preparando o próximo parágrafo.</li></ul>\n        Um parágrafo = uma ideia central. Se surgiu outra ideia, abra outro parágrafo."
    },
    {
      "h": "Operadores argumentativos",
      "p": "São as palavras que orientam o leitor sobre a relação entre as ideias:\n        <ul><li><b>Adição</b>: além disso, ademais, também.</li>\n        <li><b>Oposição</b>: contudo, entretanto, no entanto.</li>\n        <li><b>Concessão</b>: embora, ainda que, conquanto (com verbo no subjuntivo).</li>\n        <li><b>Conclusão</b>: portanto, logo, por conseguinte.</li>\n        <li><b>Explicação/reformulação</b>: isto é, ou seja.</li>\n        <li><b>Gradação</b>: até, inclusive, sobretudo.</li></ul>"
    },
    {
      "h": "Falácias comuns",
      "p": "Raciocínios que parecem válidos, mas não são:\n        <ul><li><b>Generalização apressada</b>: conclui sobre todos a partir de poucos casos.</li>\n        <li><b><i>Ad hominem</i></b>: ataca a pessoa, não o argumento dela.</li>\n        <li><b>Falso dilema</b>: apresenta só duas opções quando há outras.</li>\n        <li><b>Apelo à autoridade inadequada</b>: invoca alguém famoso, mas sem competência no assunto.</li></ul>"
    }
  ],
  "exercicios": [
    {
      "id": "sr1",
      "t": "mc",
      "q": "Qual frase é mais adequada a um artigo científico?",
      "o": [
        "Os resultados sugerem que o método reduz o tempo de aprendizagem.",
        "Eu acho que o método é muito bom e todo mundo deveria usar.",
        "Tipo, o método funciona superbem pra aprender.",
        "É óbvio que o método é perfeito e resolve tudo."
      ],
      "a": 0,
      "e": "Linguagem acadêmica: <b>impessoal</b>, precisa e <b>modalizada</b> (\"sugerem\"), sem coloquialismos nem exageros."
    },
    {
      "id": "sr2",
      "t": "mc",
      "q": "A frase \"Analisaram-se os questionários\" está na:",
      "o": [
        "voz passiva sintética",
        "voz passiva analítica",
        "voz ativa",
        "voz reflexiva"
      ],
      "a": 0,
      "e": "Verbo + <b>se</b> apassivador = passiva <b>sintética</b> (equivale a \"Os questionários foram analisados\")."
    },
    {
      "id": "sr3",
      "t": "mc",
      "q": "Em \"Precisa-se de novos estudos\", o \"se\" é:",
      "o": [
        "índice de indeterminação do sujeito",
        "partícula apassivadora",
        "pronome reflexivo",
        "conjunção condicional"
      ],
      "a": 0,
      "e": "Com verbo que exige preposição (precisar <b>de</b>), o <b>se</b> indetermina o sujeito e o verbo fica no singular."
    },
    {
      "id": "sr4",
      "t": "mc",
      "q": "\"Embora o ensino remoto amplie o acesso, ele depende de uma infraestrutura que muitos estudantes não têm.\" Que estratégia argumentativa foi usada?",
      "o": [
        "concessão",
        "exemplificação",
        "argumento de autoridade",
        "generalização"
      ],
      "a": 0,
      "e": "A <b>concessão</b> reconhece um ponto contrário (\"amplia o acesso\") para, em seguida, superá-lo."
    },
    {
      "id": "sr5",
      "t": "mc",
      "q": "\"Não se pode confiar na pesquisa dele, porque ele é antipático.\" Qual é a falácia?",
      "o": [
        "ad hominem",
        "falso dilema",
        "generalização apressada",
        "apelo à autoridade inadequada"
      ],
      "a": 0,
      "e": "<i>Ad hominem</i>: ataca a <b>pessoa</b> em vez de examinar o argumento ou os dados."
    },
    {
      "id": "sr6",
      "t": "mc",
      "q": "\"Ou proibimos o celular em sala de aula, ou a educação vai fracassar.\" Qual é a falácia?",
      "o": [
        "falso dilema",
        "ad hominem",
        "generalização apressada",
        "apelo à autoridade inadequada"
      ],
      "a": 0,
      "e": "<b>Falso dilema</b>: reduz a questão a duas saídas, ignorando outras (ex.: regras de uso pedagógico)."
    },
    {
      "id": "sr7",
      "t": "mc",
      "q": "\"Conheço dois alunos que colaram na prova; logo, os universitários são desonestos.\" Qual é a falácia?",
      "o": [
        "generalização apressada",
        "falso dilema",
        "ad hominem",
        "apelo à autoridade inadequada"
      ],
      "a": 0,
      "e": "<b>Generalização apressada</b>: tira uma conclusão sobre todos a partir de pouquíssimos casos."
    },
    {
      "id": "sr8",
      "t": "mc",
      "q": "\"Um famoso jogador de futebol garante que esse suplemento melhora a memória.\" Qual é a falácia?",
      "o": [
        "apelo à autoridade inadequada",
        "generalização apressada",
        "falso dilema",
        "ad hominem"
      ],
      "a": 0,
      "e": "O jogador é famoso, mas <b>não é especialista</b> no assunto: autoridade inadequada."
    },
    {
      "id": "sr9",
      "t": "vf",
      "q": "\"Os resultados indicam que a hipótese pode estar correta\" é um exemplo de modalização.",
      "a": true,
      "e": "\"Indicam\" e \"pode estar\" ajustam o grau de certeza: isso é <b>modalização</b> (hedging)."
    },
    {
      "id": "sr10",
      "t": "vf",
      "q": "Apresentar números de uma pesquisa confiável, com a fonte, é um argumento baseado em dados.",
      "a": true,
      "e": "Estatísticas e resultados de pesquisa com fonte constituem argumento por <b>dados</b> (comprovação)."
    },
    {
      "id": "sr11",
      "t": "vf",
      "q": "Na voz passiva sintética, o verbo fica sempre no singular.",
      "a": false,
      "e": "Na passiva sintética, o verbo <b>concorda com o sujeito</b>: \"Analisou-se o dado\" / \"Analisaram-se os dados\"."
    },
    {
      "id": "sr12",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Analisou-se",
        "os",
        "dados",
        "coletados",
        "na",
        "pesquisa."
      ],
      "a": 0,
      "correcao": "Analisaram-se",
      "e": "\"Os dados\" é o sujeito paciente, no plural: <b>analisaram-se</b> os dados (= os dados foram analisados)."
    },
    {
      "id": "sr13",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Precisam-se",
        "de",
        "novas",
        "pesquisas",
        "sobre",
        "o",
        "tema."
      ],
      "a": 0,
      "correcao": "Precisa-se",
      "e": "Com verbo + preposição (precisar <b>de</b>), o \"se\" indetermina o sujeito e o verbo fica no <b>singular</b>."
    },
    {
      "id": "sr14",
      "t": "fill",
      "q": "No parágrafo argumentativo, a frase inicial que apresenta a ideia central chama-se tópico ___.",
      "a": [
        "frasal"
      ],
      "e": "O <b>tópico frasal</b> anuncia a ideia central; o desenvolvimento a sustenta e o fechamento a conclui."
    },
    {
      "id": "sr15",
      "t": "fill",
      "q": "Complete com um operador de concessão: \"___ a amostra seja pequena, os resultados são relevantes.\"",
      "a": [
        "embora",
        "ainda que",
        "mesmo que",
        "conquanto"
      ],
      "e": "Operadores concessivos (<b>embora</b>, ainda que, mesmo que) pedem verbo no subjuntivo: \"seja\"."
    },
    {
      "id": "sr16",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Os",
        "dados",
        "sugerem",
        "uma",
        "relação",
        "entre",
        "as",
        "variáveis."
      ],
      "e": "\"Sugerem\" modaliza a afirmação: apresenta o achado sem certeza absoluta."
    }
  ]
};

export default modulo;

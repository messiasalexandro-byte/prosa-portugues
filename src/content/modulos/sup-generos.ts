import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "sup-generos",
  "titulo": "Gêneros acadêmicos",
  "nivel": "Superior",
  "icone": "🎓",
  "cor": "#4F46E5",
  "resumo": "Resumo, resenha, fichamento, artigo científico e TCC: para que serve e como se organiza cada um.",
  "teoria": [
    {
      "h": "Resumo",
      "p": "Apresenta de forma <b>concisa</b> os pontos principais de um texto, <b>sem opinião</b> de quem resume. Pela NBR 6028:2021, é uma sequência de frases afirmativas (não uma lista de tópicos), de preferência em <b>parágrafo único</b>.\n        <br><b>Extensão recomendada:</b> 100 a 250 palavras em artigos de periódicos; 150 a 500 em trabalhos acadêmicos (TCC, dissertação, tese).\n        <br><span class=\"ex ok\">✔ O estudo analisa… Os resultados indicam…</span> <span class=\"ex no\">✘ Achei o texto muito bom.</span>"
    },
    {
      "h": "Resenha: descritiva × crítica",
      "p": "<b>Resenha descritiva</b>: apresenta a obra (autor, tema, estrutura, ideias centrais) <b>sem julgamento</b>.\n        <br><b>Resenha crítica</b>: faz o mesmo e acrescenta uma <b>avaliação fundamentada</b> — pontos fortes, limitações, contribuição para a área, público a que se destina.\n        <br>A crítica precisa de argumentos, não de gosto pessoal: <span class=\"ex ok\">✔ A amostra reduzida limita a generalização dos resultados.</span> <span class=\"ex no\">✘ O livro é chato.</span>"
    },
    {
      "h": "Fichamento",
      "p": "Registro organizado da leitura, feito para estudo e para a escrita futura. Sempre começa pela <b>referência</b> da obra. Tipos mais comuns:\n        <ul><li><b>De citação</b>: transcreve trechos literais, entre aspas, com o número da página.</li>\n        <li><b>De resumo</b> (ou de conteúdo): sintetiza as ideias com as próprias palavras.</li>\n        <li><b>Bibliográfico</b> (ou de comentário): traz a referência e um comentário/avaliação do leitor sobre a obra.</li></ul>"
    },
    {
      "h": "Artigo científico (IMRaD)",
      "p": "Muitos artigos seguem a estrutura <b>IMRaD</b>:\n        <ul><li><b>I</b>ntrodução: tema, problema, justificativa e objetivos.</li>\n        <li><b>M</b>étodos: como a pesquisa foi feita (amostra, instrumentos, procedimentos).</li>\n        <li><b>R</b>esultados: o que foi encontrado, sem interpretação extensa.</li>\n        <li><b>D</b>iscussão: interpretação dos resultados e comparação com a literatura.</li></ul>\n        Depois vêm as considerações finais (ou conclusão) e as <b>referências</b>."
    },
    {
      "h": "Resumo, abstract e palavras-chave",
      "p": "No artigo e no TCC, o <b>resumo</b> na língua do texto é acompanhado do <b>abstract</b> — o resumo em língua estrangeira (geralmente inglês).\n        <br>As <b>palavras-chave</b> vêm <b>logo abaixo</b> do resumo, separadas por <b>ponto e vírgula</b> e finalizadas por ponto. Desde a NBR 6028:2021, ficam com inicial minúscula (exceto nomes próprios e científicos):\n        <br><span class=\"ex ok\">✔ Palavras-chave: letramento; ensino superior; Brasil.</span>"
    },
    {
      "h": "Monografia/TCC: estrutura",
      "p": "Pela NBR 14724, a parte interna do trabalho tem três grupos de elementos:\n        <ul><li><b>Pré-textuais</b>: folha de rosto, folha de aprovação, dedicatória, agradecimentos, epígrafe, resumo, abstract, listas, <b>sumário</b>.</li>\n        <li><b>Textuais</b>: introdução, desenvolvimento e conclusão.</li>\n        <li><b>Pós-textuais</b>: <b>referências</b> (obrigatório), glossário, apêndice, anexo, índice.</li></ul>\n        A capa é elemento da parte <b>externa</b>."
    },
    {
      "h": "Apêndice × anexo",
      "p": "<b>Apêndice</b>: material elaborado <b>pelo próprio autor</b> do trabalho (ex.: o questionário que ele aplicou).\n        <br><b>Anexo</b>: material <b>não elaborado</b> pelo autor (ex.: uma lei, um mapa oficial, um documento de outra instituição).\n        <br>Ambos vêm depois das referências e são identificados por letras: APÊNDICE A, ANEXO A."
    }
  ],
  "exercicios": [
    {
      "id": "sg1",
      "t": "mc",
      "q": "Qual gênero apresenta o conteúdo de uma obra e acrescenta uma avaliação fundamentada de quem escreve?",
      "o": [
        "Resenha crítica",
        "Resenha descritiva",
        "Fichamento de citação",
        "Abstract"
      ],
      "a": 0,
      "e": "A <b>resenha crítica</b> descreve e <b>avalia</b> a obra com argumentos; a descritiva apenas apresenta."
    },
    {
      "id": "sg2",
      "t": "mc",
      "q": "Na estrutura IMRaD de um artigo, a letra M corresponde a:",
      "o": [
        "Métodos",
        "Monografia",
        "Motivação",
        "Mapas"
      ],
      "a": 0,
      "e": "IMRaD = <b>I</b>ntrodução, <b>M</b>étodos, <b>R</b>esultados e <b>D</b>iscussão."
    },
    {
      "id": "sg3",
      "t": "mc",
      "q": "Segundo a NBR 6028:2021, qual é a extensão recomendada para o resumo de um artigo de periódico?",
      "o": [
        "100 a 250 palavras",
        "150 a 500 palavras",
        "50 a 100 palavras",
        "500 a 1.000 palavras"
      ],
      "a": 0,
      "e": "Artigos: <b>100 a 250</b> palavras. Trabalhos acadêmicos (TCC, teses): 150 a 500."
    },
    {
      "id": "sg4",
      "t": "mc",
      "q": "Qual destes é um elemento pós-textual obrigatório no TCC?",
      "o": [
        "Referências",
        "Sumário",
        "Dedicatória",
        "Introdução"
      ],
      "a": 0,
      "e": "As <b>referências</b> são pós-textuais e obrigatórias. Sumário e dedicatória são pré-textuais; introdução é textual."
    },
    {
      "id": "sg5",
      "t": "mc",
      "q": "O questionário criado e aplicado pelo próprio autor da pesquisa deve aparecer no TCC como:",
      "o": [
        "apêndice",
        "anexo",
        "glossário",
        "epígrafe"
      ],
      "a": 0,
      "e": "<b>Apêndice</b> é material elaborado pelo autor; <b>anexo</b> é material de terceiros."
    },
    {
      "id": "sg6",
      "t": "mc",
      "q": "Em que seção do artigo os resultados são interpretados e comparados com a literatura?",
      "o": [
        "Discussão",
        "Métodos",
        "Resumo",
        "Referências"
      ],
      "a": 0,
      "e": "Na <b>Discussão</b> o autor interpreta os achados e os relaciona com outros estudos."
    },
    {
      "id": "sg8",
      "t": "mc",
      "q": "O fichamento que transcreve trechos literais da obra, entre aspas e com o número da página, é o fichamento:",
      "o": [
        "de citação",
        "de resumo",
        "bibliográfico"
      ],
      "a": 0,
      "e": "No fichamento <b>de citação</b>, copiam-se trechos exatos, entre aspas e com a página, para citar depois."
    },
    {
      "id": "sg9",
      "t": "mc",
      "q": "Qual trecho é adequado a um resumo acadêmico?",
      "o": [
        "O estudo analisa o uso de redes sociais por universitários e conclui que o uso intenso se associa à menor concentração.",
        "Eu adorei esse estudo, que é superinteressante e todo mundo deveria ler.",
        "Tópicos: redes sociais / universitários / concentração."
      ],
      "a": 0,
      "e": "O resumo traz frases afirmativas e objetivas, <b>sem opinião</b> e <b>sem enumeração de tópicos</b>."
    },
    {
      "id": "sg10",
      "t": "vf",
      "q": "A resenha descritiva inclui juízo de valor sobre a obra.",
      "a": false,
      "e": "A descritiva apenas apresenta a obra. O juízo de valor fundamentado é próprio da <b>resenha crítica</b>."
    },
    {
      "id": "sg11",
      "t": "vf",
      "q": "Introdução, desenvolvimento e conclusão são os elementos textuais de um TCC.",
      "a": true,
      "e": "Os <b>textuais</b> formam o corpo do trabalho; os pré-textuais vêm antes e os pós-textuais, depois."
    },
    {
      "id": "sg12",
      "t": "vf",
      "q": "Pela NBR 6028:2021, as palavras-chave são separadas entre si por ponto e vírgula.",
      "a": true,
      "e": "Ex.: <i>Palavras-chave: letramento; ensino superior; Brasil.</i> — separadas por <b>ponto e vírgula</b> e finalizadas por ponto."
    },
    {
      "id": "sg13",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "A",
        "folha",
        "de",
        "rosto",
        "é",
        "um",
        "elemento",
        "pós-textual."
      ],
      "a": 7,
      "correcao": "pré-textual.",
      "e": "A folha de rosto vem <b>antes</b> do texto: é elemento <b>pré-textual</b> (e obrigatório)."
    },
    {
      "id": "sg14",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "As",
        "palavras-chave",
        "ficam",
        "logo",
        "acima",
        "do",
        "resumo."
      ],
      "a": 4,
      "correcao": "abaixo",
      "e": "As palavras-chave figuram <b>logo abaixo</b> do resumo."
    },
    {
      "id": "sg15",
      "t": "fill",
      "q": "A seção do artigo que apresenta o tema, o problema, a justificativa e os objetivos é a ___.",
      "a": [
        "introdução"
      ],
      "e": "A <b>introdução</b> situa o leitor: o que se estuda, por que e com que objetivo."
    },
    {
      "id": "sg16",
      "t": "fill",
      "q": "O resumo em língua estrangeira, geralmente em inglês, chama-se ___.",
      "a": [
        "abstract"
      ],
      "e": "<b>Abstract</b> é obrigatório em TCCs, dissertações e teses, logo após o resumo em português."
    },
    {
      "id": "sg17",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "O",
        "anexo",
        "não",
        "é",
        "elaborado",
        "pelo",
        "autor."
      ],
      "e": "<b>Anexo</b>: material de terceiros. Se foi o autor quem produziu, é <b>apêndice</b>."
    }
  ]
};

export default modulo;

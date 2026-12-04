import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "sup-abnt",
  "titulo": "Citações e referências (ABNT)",
  "nivel": "Superior",
  "icone": "❝",
  "cor": "#0369A1",
  "resumo": "Citar e referenciar pela ABNT: citações diretas e indiretas, apud, autor-data e lista de referências.",
  "teoria": [
    {
      "h": "Citação direta curta",
      "p": "É a <b>transcrição literal</b> de até <b>3 linhas</b>. Fica no próprio parágrafo, entre <b>aspas duplas</b>, com autor, ano e <b>página</b> (se houver):\n        <br><span class=\"ex ok\">✔ Segundo Lima (2020, p. 15), “a leitura crítica exige o confronto de fontes”.</span>\n        <span class=\"ex ok\">✔ “A leitura crítica exige o confronto de fontes” (Lima, 2020, p. 15).</span>\n        <br>Aspas dentro da citação viram <b>aspas simples</b>. Use <b>p.</b> para página (não “pág.”)."
    },
    {
      "h": "Citação direta longa",
      "p": "Transcrição com <b>mais de 3 linhas</b>. Vai em parágrafo destacado:\n        <ul><li><b>recuo</b> da margem esquerda (a NBR 10520:2023 <b>recomenda 4 cm</b>);</li>\n        <li><b>fonte menor</b> que a do texto;</li>\n        <li><b>espaçamento simples</b>;</li>\n        <li><b>sem aspas</b>.</li></ul>\n        A fonte (autor, ano e página) vem antes, na frase, ou ao final, entre parênteses."
    },
    {
      "h": "Citação indireta",
      "p": "É a <b>paráfrase</b>: você reescreve as ideias do autor com suas palavras, <b>sem aspas</b>. Autor e ano são obrigatórios; pela NBR 10520:2023, a <b>página é opcional</b>.\n        <br><span class=\"ex ok\">✔ Para Lima (2020), ler criticamente implica comparar fontes.</span>\n        <span class=\"ex ok\">✔ Ler criticamente implica comparar fontes (Lima, 2020).</span>\n        <br>Paráfrase não é trocar duas ou três palavras: copiar a estrutura do original sem aspas é plágio."
    },
    {
      "h": "Sistema autor-data (NBR 10520:2023)",
      "p": "Desde 2023, o sobrenome <b>entre parênteses</b> vai só com a <b>inicial maiúscula</b>:\n        <br><span class=\"ex ok\">✔ (Silva, 2021, p. 10)</span> <span class=\"ex no\">✘ (SILVA, 2021, p. 10) — forma da norma antiga, de 2002</span>\n        <ul><li>Vários autores entre parênteses: separados por <b>ponto e vírgula</b> — (Silva; Souza, 2021).</li>\n        <li><b>Quatro ou mais</b> autores: pode-se usar o primeiro seguido de <i>et al.</i> — (Silva <i>et al.</i>, 2022).</li>\n        <li>Instituições: nome por extenso ou sigla em maiúsculas — (IBGE, 2022).</li></ul>"
    },
    {
      "h": "Supressão, acréscimo, destaque e apud",
      "p": "<ul><li><b>[...]</b> supressão: trecho omitido do original.</li>\n        <li><b>[ ]</b> interpolação: acréscimo ou comentário seu dentro da citação.</li>\n        <li>Destaque seu (negrito ou itálico): indique <b>grifo nosso</b> após a página — (Lima, 2020, p. 15, grifo nosso).</li>\n        <li><b><i>apud</i></b> (“citado por”): quando você <b>não leu o original</b>, só a citação dele em outra obra — (Ramos, 1980 <i>apud</i> Costa, 2015, p. 42).</li></ul>\n        Use <i>apud</i> com moderação: o ideal é consultar a fonte original."
    },
    {
      "h": "Referências: livro e capítulo (NBR 6023)",
      "p": "Na lista de referências, o <b>sobrenome vem em maiúsculas</b>, seguido do prenome. O título principal recebe destaque (negrito ou itálico, sempre o mesmo):\n        <br><b>Livro:</b> SOUZA, Ana Maria. <b>Escrita acadêmica</b>: guia prático. 2. ed. São Paulo: Editora Alfa, 2020.\n        <br><b>Capítulo:</b> LIMA, Carlos. A leitura na universidade. <i>In</i>: SOUZA, Ana Maria (org.). <b>Escrita acadêmica</b>. São Paulo: Editora Alfa, 2020. p. 45-67.\n        <br>Note a ordem <b>Local: Editora, ano</b>."
    },
    {
      "h": "Artigo, site e ordem das referências",
      "p": "<b>Artigo de periódico</b> (o destaque vai no <b>nome da revista</b>):\n        <br>COSTA, Maria. Leitura e autoria. <b>Revista Modelo de Educação</b>, Rio de Janeiro, v. 12, n. 3, p. 10-25, 2021.\n        <br><b>Documento on-line</b>: acrescente <b>Disponível em:</b> (endereço eletrônico) e <b>Acesso em:</b> (data) — ex.: Acesso em: 10 mar. 2024.\n        <br>No sistema autor-data, as referências ficam em <b>ordem alfabética</b> de sobrenome. Com quatro ou mais autores, convém indicar todos, mas a NBR 6023 permite o primeiro seguido de <i>et al.</i>"
    }
  ],
  "exercicios": [
    {
      "id": "sa1",
      "t": "mc",
      "q": "Pela NBR 10520:2023, qual é a forma correta de indicar a fonte entre parênteses?",
      "o": [
        "(Silva, 2020, p. 15)",
        "(SILVA, 2020, p. 15)",
        "(Silva 2020 p 15)",
        "(Silva, p. 15, 2020)"
      ],
      "a": 0,
      "e": "A norma de 2023 aboliu a caixa alta: sobrenome com <b>inicial maiúscula</b>, depois ano e página, separados por vírgula."
    },
    {
      "id": "sa2",
      "t": "mc",
      "q": "Como se apresenta uma citação direta com mais de 3 linhas?",
      "o": [
        "Em parágrafo com recuo à esquerda, fonte menor, espaçamento simples e sem aspas",
        "No corpo do parágrafo, entre aspas duplas",
        "Com recuo, fonte maior e entre aspas duplas",
        "Centralizada, em negrito e entre aspas simples"
      ],
      "a": 0,
      "e": "Citação longa: <b>recuo</b> (recomendado 4 cm), <b>fonte menor</b>, <b>espaço simples</b> e <b>sem aspas</b>."
    },
    {
      "id": "sa3",
      "t": "mc",
      "q": "Em uma citação direta, o que indica o sinal [...]?",
      "o": [
        "Supressão de um trecho do original",
        "Acréscimo de comentário do autor do trabalho",
        "Destaque feito por quem cita",
        "Tradução feita por quem cita"
      ],
      "a": 0,
      "e": "<b>[...]</b> marca <b>supressão</b>. Acréscimos e comentários vão entre colchetes: <b>[ ]</b>."
    },
    {
      "id": "sa4",
      "t": "mc",
      "q": "Uma obra tem quatro autores: Silva, Souza, Lima e Costa. Qual forma abreviada está correta entre parênteses?",
      "o": [
        "(Silva et al., 2022)",
        "(Silva; et al., 2022)",
        "(SILVA et al, 2022)",
        "(Silva e outros, 2022)"
      ],
      "a": 0,
      "e": "Com <b>quatro ou mais</b> autores, pode-se citar o primeiro seguido de <i>et al.</i> (com ponto), sem ponto e vírgula antes."
    },
    {
      "id": "sa5",
      "t": "mc",
      "q": "Você leu uma ideia de Ramos (1980) apenas no livro de Costa (2015, p. 42). Como citar?",
      "o": [
        "(Ramos, 1980 apud Costa, 2015, p. 42)",
        "(Costa, 2015 apud Ramos, 1980, p. 42)",
        "(Ramos; Costa, 2015, p. 42)",
        "(Ramos, 1980, p. 42)"
      ],
      "a": 0,
      "e": "Primeiro o autor original, depois <i>apud</i> (“citado por”) e a obra que você <b>de fato leu</b>."
    },
    {
      "id": "sa6",
      "t": "mc",
      "q": "Qual referência de livro segue a ordem de elementos da NBR 6023?",
      "o": [
        "SOUZA, Ana. Escrita acadêmica. São Paulo: Editora Alfa, 2020.",
        "Ana Souza. Escrita acadêmica. 2020. São Paulo: Editora Alfa.",
        "SOUZA, Ana. Escrita acadêmica. Editora Alfa: São Paulo, 2020.",
        "Escrita acadêmica. SOUZA, Ana. São Paulo, 2020."
      ],
      "a": 0,
      "e": "Ordem: <b>SOBRENOME, Prenome. Título. Local: Editora, ano.</b>"
    },
    {
      "id": "sa7",
      "t": "mc",
      "q": "Na referência de um capítulo, qual expressão antecede os dados do livro completo?",
      "o": [
        "In:",
        "apud",
        "et al.",
        "Disponível em:"
      ],
      "a": 0,
      "e": "<i>In</i>: (“em”) indica que o capítulo está <b>dentro</b> da obra referenciada em seguida."
    },
    {
      "id": "sa8",
      "t": "mc",
      "q": "Na referência de um documento on-line, quais informações devem ser acrescentadas?",
      "o": [
        "Disponível em: (endereço) e Acesso em: (data)",
        "In: e apud",
        "grifo nosso e tradução nossa",
        "et al. e ibidem"
      ],
      "a": 0,
      "e": "Para documentos on-line: <b>Disponível em:</b> + endereço eletrônico e <b>Acesso em:</b> + data (ex.: 10 mar. 2024)."
    },
    {
      "id": "sa9",
      "t": "vf",
      "q": "Pela NBR 10520:2023, a indicação da página é opcional na citação indireta.",
      "a": true,
      "e": "Na <b>indireta</b> (paráfrase), a página é opcional; na <b>direta</b>, deve ser indicada sempre que houver."
    },
    {
      "id": "sa10",
      "t": "vf",
      "q": "A citação direta de até 3 linhas fica no próprio parágrafo, entre aspas duplas.",
      "a": true,
      "e": "Citação <b>curta</b>: no corpo do texto, entre <b>aspas duplas</b>. Só a longa vai em bloco recuado."
    },
    {
      "id": "sa11",
      "t": "vf",
      "q": "No sistema autor-data, as referências seguem a ordem em que as obras aparecem no texto.",
      "a": false,
      "e": "No autor-data, a lista segue a <b>ordem alfabética</b> de sobrenome. A ordem de aparição é a do sistema <b>numérico</b>."
    },
    {
      "id": "sa12",
      "t": "erro",
      "q": "Toque no trecho com erro (NBR 10520:2023).",
      "frase": [
        "A",
        "leitura",
        "é",
        "uma",
        "prática",
        "social",
        "(SILVA,",
        "2020)."
      ],
      "a": 6,
      "correcao": "(Silva,",
      "e": "Desde a NBR 10520:2023, o sobrenome entre parênteses vai com <b>inicial maiúscula</b> e as demais letras minúsculas."
    },
    {
      "id": "sa13",
      "t": "erro",
      "q": "Toque no trecho com erro.",
      "frase": [
        "Para",
        "Costa",
        "(2018,",
        "pág.",
        "12),",
        "“o",
        "método",
        "orienta",
        "a",
        "pesquisa”."
      ],
      "a": 3,
      "correcao": "p.",
      "e": "A ABNT abrevia página como <b>p.</b>: (2018, p. 12)."
    },
    {
      "id": "sa14",
      "t": "fill",
      "q": "Quando não se teve acesso ao original, usa-se a expressão latina ___, que significa “citado por”.",
      "a": [
        "apud"
      ],
      "e": "<i>Apud</i> liga o autor original à obra efetivamente consultada: (Ramos, 1980 <i>apud</i> Costa, 2015, p. 42)."
    },
    {
      "id": "sa15",
      "t": "fill",
      "q": "A citação que reproduz as ideias do autor com as palavras de quem escreve, sem aspas, é a citação ___.",
      "a": [
        "indireta"
      ],
      "e": "Citação <b>indireta</b> = paráfrase: sem aspas, com autor e ano; a página é opcional."
    },
    {
      "id": "sa16",
      "t": "ordem",
      "q": "Monte a citação indireta na ordem correta.",
      "a": [
        "Segundo",
        "Lima",
        "(2020),",
        "a",
        "leitura",
        "exige",
        "método."
      ],
      "e": "Autor na frase: <b>Sobrenome (ano)</b>. Por ser paráfrase, não há aspas."
    }
  ]
};

export default modulo;

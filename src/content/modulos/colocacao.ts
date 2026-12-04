import type { Modulo } from '../tipos';

const modulo: Modulo = {
  "id": "colocacao",
  "titulo": "Colocação pronominal",
  "nivel": "Avançado",
  "icone": "↔",
  "cor": "#4F46E5",
  "resumo": "Próclise, mesóclise e ênclise: onde pôr o me, te, se, o, lhe.",
  "teoria": [
    {
      "h": "Os três lugares",
      "p": "<ul><li><b>Próclise</b> — antes do verbo: Não <b>me</b> diga.</li>\n        <li><b>Ênclise</b> — depois do verbo: Diga-<b>me</b>.</li>\n        <li><b>Mesóclise</b> — no meio do verbo: Dir-<b>te</b>-ei.</li></ul>"
    },
    {
      "h": "Ênclise: o padrão",
      "p": "Na norma-padrão, não se começa frase com pronome oblíquo átono:\n        <br><span class=\"ex ok\">✔ Empresta-me o livro?</span> <span class=\"ex no\">✘ Me empresta o livro?</span> (comum e aceito na fala brasileira, mas evite em textos formais)\n        <br>Também é ênclise no imperativo afirmativo (Sente-se), no gerúndio (Olhando-me) e no infinitivo solto."
    },
    {
      "h": "Próclise: palavras que atraem",
      "p": "O pronome vai para antes do verbo quando há:\n        <ul><li>palavras negativas: <b>Não</b> me ligue. <b>Nunca</b> o vi.</li>\n        <li>pronomes relativos: O livro <b>que</b> me deram.</li>\n        <li>pronomes indefinidos: <b>Alguém</b> me chamou. <b>Tudo</b> se resolve.</li>\n        <li>advérbios (sem vírgula depois): <b>Aqui</b> se trabalha. <b>Sempre</b> te apoiei.</li>\n        <li>conjunções subordinativas: <b>Quando</b> me viu, sorriu.</li>\n        <li>frases de desejo e exclamativas: <b>Deus</b> te abençoe!</li>\n        <li>perguntas com pronome: <b>Quem</b> te contou?</li></ul>"
    },
    {
      "h": "Mesóclise",
      "p": "Só com verbo no <b>futuro do presente</b> ou <b>futuro do pretérito</b>, quando não há palavra atrativa:\n        <br><span class=\"ex ok\">✔ Far-se-á o possível.</span> <span class=\"ex ok\">✔ Contar-te-ia tudo.</span><br>Se houver atração, use próclise: Não <b>te</b> contaria."
    },
    {
      "h": "Nunca depois do particípio",
      "p": "<span class=\"ex no\">✘ Tinha avisado-me.</span><br><span class=\"ex ok\">✔ Tinha-me avisado.</span> <span class=\"ex ok\">✔ Me tinha avisado (uso brasileiro).</span>"
    }
  ],
  "exercicios": [
    {
      "id": "cp1",
      "t": "mc",
      "q": "Segundo a norma-padrão, qual frase está correta?",
      "o": [
        "Disseram-me que você viajou.",
        "Me disseram que você viajou."
      ],
      "a": 0,
      "e": "Não se inicia frase com pronome átono: <b>Disseram-me</b>."
    },
    {
      "id": "cp2",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Não me ligue mais.",
        "Não ligue-me mais."
      ],
      "a": 0,
      "e": "A negação atrai o pronome: próclise — <b>não me</b> ligue."
    },
    {
      "id": "cp3",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Alguém nos avisou.",
        "Alguém avisou-nos."
      ],
      "a": 0,
      "e": "Pronome indefinido (alguém) atrai: <b>alguém nos</b> avisou."
    },
    {
      "id": "cp4",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Entregar-te-ei o presente amanhã.",
        "Entregarei-te o presente amanhã.",
        "Te entregarei-o amanhã.",
        "Entregar-ei-te o presente amanhã."
      ],
      "a": 0,
      "e": "Futuro do presente no início da frase: mesóclise — <b>entregar-te-ei</b>."
    },
    {
      "id": "cp5",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Este é o rapaz que me ajudou.",
        "Este é o rapaz que ajudou-me."
      ],
      "a": 0,
      "e": "O pronome relativo <b>que</b> atrai: que <b>me</b> ajudou."
    },
    {
      "id": "cp6",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Deus te ajude!",
        "Deus ajude-te!"
      ],
      "a": 0,
      "e": "Frase de desejo (optativa): próclise."
    },
    {
      "id": "cp7",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Ele tinha-me prevenido.",
        "Ele tinha prevenido-me."
      ],
      "a": 0,
      "e": "Nunca se coloca pronome depois do particípio. Liga-se ao auxiliar: <b>tinha-me</b> prevenido."
    },
    {
      "id": "cp8",
      "t": "mc",
      "q": "Qual está correta?",
      "o": [
        "Quando o vi, corri.",
        "Quando vi-o, corri."
      ],
      "a": 0,
      "e": "Conjunção subordinativa (quando) atrai: <b>quando o</b> vi."
    },
    {
      "id": "cp9",
      "t": "mc",
      "q": "Em um texto formal, qual opção é a mais adequada?",
      "o": [
        "Encaminho-lhe o relatório em anexo.",
        "Lhe encaminho o relatório em anexo."
      ],
      "a": 0,
      "e": "Início de frase sem palavra atrativa: ênclise — <b>encaminho-lhe</b>."
    },
    {
      "id": "cp-v1",
      "t": "vf",
      "q": "Na norma-padrão, não se inicia frase com pronome oblíquo átono.",
      "a": true,
      "e": "Disseram-me, e não \"Me disseram\"."
    },
    {
      "id": "cp-v2",
      "t": "vf",
      "q": "Mesóclise é usada com o futuro do presente e o futuro do pretérito.",
      "a": true,
      "e": "Dir-te-ei; far-se-ia."
    },
    {
      "id": "cp-e1",
      "t": "erro",
      "q": "Toque na palavra com erro.",
      "frase": [
        "Ninguém",
        "avisou-me",
        "do",
        "atraso."
      ],
      "a": 1,
      "correcao": "me avisou",
      "e": "Pronome indefinido atrai: ninguém <b>me</b> avisou."
    },
    {
      "id": "cp-o1",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Não",
        "me",
        "diga",
        "isso."
      ],
      "e": "A negação atrai o pronome: <b>não me</b> diga."
    },
    {
      "id": "cp-o2",
      "t": "ordem",
      "q": "Monte a frase na ordem correta.",
      "a": [
        "Alguém",
        "me",
        "ligou",
        "ontem."
      ],
      "e": "Pronome indefinido atrai: <b>alguém me</b> ligou."
    }
  ]
};

export default modulo;

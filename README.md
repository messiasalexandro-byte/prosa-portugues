# Prosa · Aprenda Português

Aplicativo para aprender a língua portuguesa (norma-padrão do Brasil, com o Novo Acordo Ortográfico), com lições curtas, exercícios com correção na hora, ditado por voz e revisão inteligente dos erros.

Feito em HTML, CSS e JavaScript puro: sem instalação, sem build, sem dependências. Funciona offline e guarda o progresso apenas no aparelho de quem usa.

**Acesse online:** https://messiasalexandro-byte.github.io/prosa-portugues/

## Instalar no celular

- **Android — APK (como um app da loja):** baixe o `Prosa.apk` na página de [Releases](https://github.com/messiasalexandro-byte/prosa-portugues/releases/latest), abra o arquivo e permita "instalar apps desta fonte" quando o Android pedir.
- **Android — pelo Chrome:** abra o link → menu **⋮** → **Instalar app**.
- **iPhone (Safari):** abra o link → **Compartilhar** → **Adicionar à Tela de Início**.

## O que tem

| Tela | O que faz |
|---|---|
| **Início** | Meta diária (XP), sequência de dias, semana, "continue de onde parou", atalhos de treino e a dúvida do dia |
| **Lições** | 14 módulos em 3 níveis, cada um com teoria em cartões (com leitura em voz alta) e prática de 10 questões |
| **Treinar** | Revisão de erros (repetição espaçada), treino misturado, desafio relâmpago de 60 s e ditado por voz |
| **Dúvidas** | Consulta rápida de 32 pares que confundem (mal/mau, há/a, onde/aonde…) com busca sem acento |
| **Perfil** | Nível, estatísticas, 12 conquistas, meta diária, tema claro/escuro, sons, instalar, backup e restauração |

### Conteúdo

| Nível | Módulos |
|---|---|
| Básico | Sílabas e tonicidade · Acentuação gráfica · Ortografia · Os porquês · Palavras que confundem |
| Intermediário | Crase · Concordância verbal · Concordância nominal · Pontuação e vírgula |
| Avançado | Regência · Colocação pronominal · Verbos que dão trabalho · Hífen · Estilo e clareza |

São 162 exercícios (múltipla escolha e completar), 40 palavras de ditado e 32 dúvidas rápidas. Toda questão traz a explicação da regra depois da resposta.

### Como o app ensina

- **Teoria curta + prática imediata:** cada tópico cabe numa tela; os exemplos certos aparecem em verde e os errados, riscados em vermelho.
- **Repetição espaçada:** questão errada volta no dia seguinte; acertou, volta em 3 dias, depois em 7; acertou de novo, sai da lista.
- **Erro que se repete na sessão:** a questão errada volta no fim da mesma sessão, para fixar.
- **Acento conta:** nas questões de digitar, "excecao" não vale "exceção" — o app avisa "Quase! Atenção aos acentos.".

### Atalhos de teclado (computador)

`1`–`4` escolhem a opção · `Enter` verifica e continua

## Estrutura

```
index.html          página e barra de navegação
css/styles.css      visual (temas claro e escuro, celular primeiro)
js/content.js       todo o conteúdo: módulos, teoria, exercícios, ditado e dúvidas
js/app.js           telas, motor de exercícios, XP, sequência, revisão, voz e instalação
manifest.json       dados do app instalável (PWA)
service-worker.js   funcionamento offline
icons/              ícones do app
md/CONVERSA.md      registro das conversas que criaram o app
```

Para acrescentar uma lição, basta incluir um módulo em `js/content.js` (mesmo formato dos outros). Ao publicar uma versão nova, aumente o número de `CACHE` em `service-worker.js`.

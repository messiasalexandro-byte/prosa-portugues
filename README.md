# Prosa · Aprenda Português

Aplicativo para aprender a língua portuguesa (norma-padrão do Brasil, com o Novo Acordo Ortográfico), com lições curtas, exercícios com correção na hora, ditado por voz e revisão inteligente dos erros.

**Versão 2.0:** React + Vite + TypeScript, Tailwind CSS, Motion e Zustand. Funciona offline (PWA), guarda o progresso apenas no aparelho de quem usa e tem um assistente de IA opcional (Claude), ativado com a chave da própria pessoa.

**Acesse online:** https://messiasalexandro-byte.github.io/prosa-portugues/

## Instalar no celular

- **Android — APK (como um app da loja):** baixe o `Prosa.apk` na página de [Releases](https://github.com/messiasalexandro-byte/prosa-portugues/releases/latest), abra o arquivo e permita "instalar apps desta fonte" quando o Android pedir.
- **Android — pelo Chrome:** abra o link → menu **⋮** → **Instalar app**.
- **iPhone (Safari):** abra o link → **Compartilhar** → **Adicionar à Tela de Início**.

## O que tem

| Tela | O que faz |
|---|---|
| **Início** | Anel da meta diária, próxima ação recomendada, ofensiva, XP da semana e precisão (com variação contra a semana anterior), mapa de calor de 12 semanas, domínio por tema e dúvida do dia |
| **Lições** | 30 módulos em 4 níveis (incluindo o **Superior**, com conteúdo de faculdade), teoria em cartões deslizáveis com leitura em voz alta, maestria e estrelas |
| **Exercícios** | 6 tipos: múltipla escolha, complete (com teclado de acentos), verdadeiro ou falso, encontre o erro, ordene a frase e ditado; atalhos de teclado e "Explique melhor" com IA |
| **Treinar** | Revisão espaçada (SM-2), misturado adaptativo, simulado com relatório por tema, ditado e desafio relâmpago de 60 s |
| **Dúvidas** | 32 pares que confundem, com busca sem acento, e busca rápida geral (**Ctrl K** ou **/**) |
| **Assistente** | Corretor de texto, tutor em chat e gerador de exercícios com IA (opcional, chave da Anthropic de quem usa) |
| **Perfil** | Nível, XP de 30 dias, precisão por tipo, 17 conquistas, ajustes, lembrete diário no calendário, instalar, backup e restauração |

### Sobre a IA

Cada pessoa cola a própria chave da API da Anthropic no Assistente. A chave fica só no aparelho (não vai para o backup nem para o repositório) e o uso é cobrado na conta da própria pessoa. Sem chave, todo o resto funciona normalmente e offline.

## Desenvolvimento

```bash
npm install
npm run dev        # servidor local
npm test           # testes de conteúdo e regras
npm run build      # gera dist/ (publicado pelo GitHub Actions no Pages)
```

O código antigo (1.0) está em `legado/`.

### Conteúdo

| Nível | Módulos |
|---|---|
| Básico | Sílabas e tonicidade · Acentuação gráfica · Ortografia · Os porquês · Palavras que confundem |
| Intermediário | Crase · Concordância verbal · Concordância nominal · Pontuação e vírgula · Coesão e conectivos |
| Avançado | Regência · Colocação pronominal · Verbos que dão trabalho · Hífen · Estilo e clareza · Figuras de linguagem |
| **Superior** (faculdade) | **Escrita acadêmica:** Gêneros acadêmicos · Citações e referências (ABNT, NBR 10520:2023) · Linguagem acadêmica e argumentação — **Gramática:** Estrutura e formação de palavras · Análise sintática · Período composto e vozes verbais — **Linguística:** Fonética e fonologia · Variação linguística · Semântica e pragmática · História da língua — **Literatura:** do Trovadorismo ao Arcadismo · do Romantismo ao Simbolismo · Modernismo e contemporâneos · Gêneros e análise literária |

São 472 exercícios em 5 formatos, 40 palavras de ditado e 32 dúvidas rápidas. Toda questão traz a explicação da regra depois da resposta.

### Como o app ensina

- **Teoria curta + prática imediata:** cada tópico cabe numa tela; os exemplos certos aparecem em verde e os errados, riscados em vermelho.
- **Repetição espaçada (SM-2):** a questão errada volta no dia seguinte e, a cada acerto, o intervalo cresce conforme a facilidade daquela questão para você; dominada, sai da lista.
- **Erro que se repete na sessão:** a questão errada volta no fim da mesma sessão, para fixar.
- **Acento conta:** nas questões de digitar, "excecao" não vale "exceção" — o app avisa "Quase! Atenção aos acentos.".

### Atalhos de teclado (computador)

`Ctrl K` ou `/` abre a busca · `1`–`9` escolhem a opção · `Enter` verifica e continua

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

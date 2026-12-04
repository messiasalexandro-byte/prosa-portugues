# Registro da conversa — criação do app Prosa

Conversas com o Claude Code (Claude Opus 5.5) que criaram e evoluíram este aplicativo. Cada nova conversa é acrescentada ao final.

---

## 1. Pedido inicial — 04/12/2026

> **Usuário:** Aja como especialista da língua portuguesa e também como especialista em aplicativos e faça um aplicativo que tem como finalidade ensinar a língua portuguesa. Quero que esse aplicativo rode fora do Claude. Faça commit e salve sempre nossa conversa pela pasta md. Publique isso no meu dev. E outra: quero baixar esse aplicativo no meu celular igual acontece na Play Store.

### Decisões

- **Mesmo caminho do app Fluxo** (já publicado pelo usuário): app web em HTML, CSS e JavaScript puro, sem dependências, instalável (PWA), publicado no **GitHub Pages** e empacotado como **APK Android** pelo PWABuilder.
- **"Meu dev"** foi entendido como a conta do GitHub `messiasalexandro-byte`, onde estão os outros apps.
- **Nome:** Prosa. Identidade "Tinta & Papel": azul-tinta, papel creme, âmbar de destaque, títulos com serifa.
- **Conteúdo pela norma-padrão brasileira**, já com o Novo Acordo Ortográfico, indicando quando um uso é aceito na fala mas evitado em texto formal (ex.: "Me empresta", "assisti o filme").

### O que foi feito

1. **Conteúdo pedagógico** (`js/content.js`): 14 módulos em 3 níveis, 162 exercícios com explicação, 40 palavras de ditado e 32 dúvidas rápidas.
2. **App** (`index.html`, `css/styles.css`, `js/app.js`):
   - boas-vindas com nome e meta diária;
   - Início com meta, sequência de dias, semana, continuar lição, atalhos e dúvida do dia;
   - Lições com teoria em cartões e leitura em voz alta;
   - motor de exercícios (múltipla escolha, completar e ditado) com feedback imediato, sequência de acertos, repetição da questão errada no fim da sessão, sons e vibração;
   - revisão espaçada (1, 3 e 7 dias), treino misturado, desafio relâmpago de 60 s e ditado;
   - consulta de dúvidas com busca que ignora acentos;
   - perfil com nível, estatísticas, 12 conquistas, tema, sons, instalação, backup e restauração.
3. **App instalável:** `manifest.json`, `service-worker.js` (offline) e ícones.
4. **Testes** em navegador automático (Chromium), no celular (tema claro) e no computador (tema escuro): boas-vindas, Início, Lições, teoria, uma sessão completa de crase, resultado, Treinar, Dúvidas com busca, Perfil, revisão, relâmpago e ditado. Sem erros no console e sem rolagem lateral.
   - Correção feita a partir dos prints: a seta "voltar" aparecia em telas principais (o CSS sobrepunha o atributo `hidden`).

### Publicação

- Repositório público: https://github.com/messiasalexandro-byte/prosa-portugues (branch `main`).
- Site no GitHub Pages: https://messiasalexandro-byte.github.io/prosa-portugues/
- **APK Android 1.0.0** gerado pelo serviço do PWABuilder (pacote `io.github.messiasalexandro_byte.prosa`, Android 7 ou superior), publicado na release v1.0.0: https://github.com/messiasalexandro-byte/prosa-portugues/releases/latest/download/Prosa.apk
- Arquivos de assinatura guardados **fora do repositório**, na pasta `Prosa - APK Android` da Área de Trabalho: `Prosa.apk`, `Prosa.aab` (para a Play Store), `signing.keystore` e `signing-key-info.txt` (senhas). Sem eles não dá para publicar atualizações que instalem por cima.
- O Prosa foi acrescentado ao `.well-known/assetlinks.json` do site raiz `messiasalexandro-byte.github.io` (junto com o Fluxo), para o app abrir em tela cheia, sem barra de endereço. Verificação confirmada pela API do Google.

## 2. Prosa 2.0 — "algo mais robusto, mais visual e moderno" — 04/12/2026

**Pedido:** "Quero algo mais robusto e mais visual e funcionabilidade modernas. Um aplicativo de ponta."

### Decisões (respondidas pelo usuário)

- **Tecnologia:** reescrita em React + Vite + TypeScript (Tailwind CSS v4, Motion para animações, Zustand para o estado, vite-plugin-pwa).
- **IA:** sim, com a chave da própria pessoa (API da Anthropic). A chave fica só no aparelho, nunca vai para o backup nem para o repositório; cada um paga o próprio uso. Sem chave, todo o resto funciona offline.
- **Conta:** não — progresso só no aparelho, com backup por arquivo.
- **Visual:** moderno minimalista, estilo app de banco digital (cartões, indicadores, gráficos, modo escuro caprichado).
- O trabalho é feito no branch `v2` para não derrubar o site publicado; a troca acontece na etapa 6.

### Etapa 1 — base e design system (commit e7d99d3)
Projeto Vite/React/TS, tokens de cor claro/escuro, componentes base (cartão, botão, selo, barra, anel, segmentado, chave, folha inferior, estado vazio) e workflow do GitHub Actions para publicar no Pages.

### Etapa 2 — conteúdo e regras (commit 733224c)
- 16 módulos tipados (2 novos: **Coesão e conectivos** e **Figuras de linguagem**) e novos tipos de exercício: verdadeiro/falso, encontre o erro e ordene a frase.
- Regras do app com testes: revisão espaçada (SM-2 simplificado), XP/nível/ofensiva, maestria, 16 conquistas e **migração automática do progresso do 1.0**.
- 270 testes automáticos (conteúdo sem respostas ambíguas, ids únicos, explicação em todo exercício etc.).

### Etapas 3, 4 e 5 — telas, treino e IA
- **Início:** saudação, anel da meta diária, próxima ação recomendada, 3 indicadores com variação contra a semana anterior, mapa de calor de 12 semanas, domínio por tema e dúvida do dia.
- **Lições:** trilha por nível com filtro, maestria, estrelas e tempo estimado; lição com cartões deslizáveis, leitura em voz alta e "Pergunte à IA sobre isto".
- **Motor de exercícios** com 6 tipos, atalhos de teclado (1–9 e Enter), teclado de acentos, sequência de acertos, questão errada volta no fim, confete, conquistas e "Explique melhor" com IA.
- **Treinar:** revisão espaçada, misturado adaptativo (prioriza temas fracos), simulado com relatório por tema, ditado e desafio relâmpago de 60 s com recordes.
- **Dúvidas** com busca sem acento e **busca rápida (Ctrl K ou /)** que acha módulos, tópicos de teoria, dúvidas e telas.
- **Perfil:** nível, XP de 30 dias, precisão por tipo, conquistas, ajustes (nome, tema, meta, sons, vibração, voz), lembrete diário no calendário (.ics), instalar app, backup/restauração (aceita backups do 1.0) e zerar.
- **Assistente (IA):** cadastro e teste da chave, escolha do modelo (Opus 5.5 / Sonnet 5.5 / Haiku 5.5); **corretor de texto** com erros marcados no texto, regra, explicação, "aceitar" e cópia do texto revisado; **tutor** em chat com respostas em tempo real; **gerador de exercícios** que cria uma sessão inédita e coloca os erros na revisão.
- Verificação: tipos sem erros, 270 testes passando e build de produção ok.

### Etapa 6 — testes, publicação e APK 1.1.0
- **Testes no navegador automático** (celular 390×844 no tema claro e computador 1280×800 no escuro): boas-vindas, Início, Lições, lição, prática com feedback, Treinar, relâmpago, ditado, simulado, Dúvidas, busca Ctrl K, Perfil e Assistente (sem chave, com chave, corretor, tutor com erro 429 simulado e gerador abrindo a sessão). IA testada com respostas simuladas, sem gastar créditos. Sem erros no console e sem rolagem lateral.
- **Migração do 1.0 confirmada:** nome, XP, módulos e erros para revisar são trazidos automaticamente.
- **Correções feitas a partir dos testes:**
  - a animação de troca de telas montava a tela nova duas vezes e cancelava pedidos da IA em andamento;
  - o progresso migrado só era gravado depois da primeira ação — agora é gravado na hora;
  - mapa de calor esticado no computador; indicadores do Início compactos no celular; "1 dias" → "1 dia"; rótulos do filtro da trilha mais curtos.
- Ponte para quem tem o 1.0 instalado: o service worker antigo se desliga e apaga o cache velho.
- **Publicação:** branch `v2` levado ao `main`; o Pages passou a ser publicado pelo GitHub Actions (build automático a cada push). Site no ar com o 2.0 e funcionando offline: https://messiasalexandro-byte.github.io/prosa-portugues/
- **APK 1.1.0** gerado com a **mesma chave** do 1.0 (impressão digital igual, instala por cima sem perder o progresso), publicado na release v1.1.0: https://github.com/messiasalexandro-byte/prosa-portugues/releases/latest/download/Prosa.apk
- Na pasta `Prosa - APK Android` da Área de Trabalho: `Prosa.apk`/`Prosa.aab` agora são a 1.1.0; os da 1.0 ficaram como `Prosa-1.0.0.apk`/`.aab`. O `assetlinks.json` continua válido (verificado na API do Google).
- Próximas atualizações do APK: `appVersionCode` 3 em diante, com a mesma chave.

## 3. Conteúdo de faculdade (nível Superior) — 04/12/2026

**Pedido:** "Quero que nesse aplicativo tenha conteúdo de faculdade."

### Decisões (respondidas pelo usuário)
- Áreas: **escrita acadêmica, gramática de nível superior, linguística (curso de Letras) e literatura** — todas.
- Formato: um **4º nível, "Superior"**, na mesma trilha, com teoria em cartões, prática e revisão como os demais.

### O que foi feito
- **14 módulos novos, 215 exercícios** (o app passa a ter 30 módulos e 472 exercícios):
  - **Escrita acadêmica:** Gêneros acadêmicos (resumo, resenha, fichamento, artigo IMRaD, TCC, apêndice × anexo); Citações e referências pela ABNT — já com a **NBR 10520:2023** (sobrenome em maiúsculas e minúsculas entre parênteses, página opcional na citação indireta, et al. a partir de 4 autores) e a NBR 6023; Linguagem acadêmica e argumentação (impessoalidade, modalização, tipos de argumento, operadores, falácias).
  - **Gramática:** Estrutura e formação de palavras; Análise sintática (termos da oração); Período composto e vozes verbais.
  - **Linguística:** Fonética e fonologia; Variação linguística; Semântica e pragmática (Grice, atos de fala, dêixis); História da língua portuguesa.
  - **Literatura:** do Trovadorismo ao Arcadismo; do Romantismo ao Simbolismo; Modernismo e contemporâneos (incluindo Pessoa e Saramago); Gêneros e análise literária (narrador, discurso, metrificação, rima, intertextualidade). Trechos citados só de autores em domínio público.
- Conteúdo escrito em paralelo por quatro assistentes especializados, com fatos e normas conferidos na web, e revisado questão por questão. Pontos em que gramáticos divergem ficaram fora dos exercícios.
- **Lições:** filtro por nível (Básico, Intermediário, Avançado, Superior) e o Superior agrupado pelas 4 áreas; a lição mostra "Superior · área".
- O treino misturado e o simulado só incluem módulos do Superior que a pessoa já começou; o relâmpago não inclui o Superior.
- Nova conquista **"Universitário"** (concluir o nível Superior) e opção "Superior" no gerador de exercícios com IA.
- Testes: 487 passando (novos: níveis e áreas consistentes, nenhum exercício duplicado — um repetido foi trocado).

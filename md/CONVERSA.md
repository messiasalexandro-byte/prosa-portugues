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

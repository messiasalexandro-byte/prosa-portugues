/* Prosa — lógica do app (sem dependências). Dados ficam no localStorage do aparelho. */
(() => {
  'use strict';

  /* ───────── utilidades ───────── */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const tela = $('#tela');
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chaveData = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hoje = () => chaveData(new Date());
  const somaDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return chaveData(d); };
  const embaralha = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const normaliza = (t) => String(t).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
  const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ICONE = {
    check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
    som: '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };

  /* ───────── estado ───────── */
  const CHAVE = 'prosa:v1';
  const padrao = () => ({
    nome: '', meta: 50, tema: 'auto', som: true, boasVindas: false,
    xp: 0, dias: {}, modulos: {}, erros: {},
    acertos: 0, respondidas: 0, sessoes: 0, perfeitas: 0,
    ditadoMelhor: 0, relampagoMelhor: 0, criado: hoje(),
  });
  let S = carregar();
  function carregar() {
    try { return Object.assign(padrao(), JSON.parse(localStorage.getItem(CHAVE)) || {}); }
    catch { return padrao(); }
  }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch { /* armazenamento cheio ou bloqueado */ } }

  const MODS = window.MODULOS;
  const PERGUNTAS = {};
  MODS.forEach((m) => m.exercicios.forEach((q) => { PERGUNTAS[q.id] = { ...q, mod: m.id }; }));
  const modPorId = (id) => MODS.find((m) => m.id === id);

  const xpHoje = () => S.dias[hoje()] || 0;
  function ganharXP(n) {
    S.xp += n;
    S.dias[hoje()] = xpHoje() + n;
    salvar();
  }
  function ofensiva() {
    let n = 0; let i = S.dias[hoje()] ? 0 : -1;
    while (S.dias[somaDias(i)]) { n++; i--; }
    return n;
  }
  const nivelDe = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;
  const xpDoNivel = (n) => 50 * (n - 1) ** 2;

  /* revisão espaçada: caixa 0 → amanhã, 1 → 3 dias, 2 → 7 dias, depois sai da lista */
  const INTERVALOS = [1, 3, 7];
  function registrarResposta(id, certo) {
    S.respondidas++;
    if (certo) S.acertos++;
    if (!PERGUNTAS[id]) return; // ditado não entra na revisão espaçada
    const e = S.erros[id];
    if (!certo) S.erros[id] = { caixa: 0, prox: hoje() };
    else if (e) {
      if (e.caixa >= INTERVALOS.length - 1) delete S.erros[id];
      else S.erros[id] = { caixa: e.caixa + 1, prox: somaDias(INTERVALOS[e.caixa + 1]) };
    }
  }
  const pendentes = () => Object.entries(S.erros).filter(([id, e]) => PERGUNTAS[id] && e.prox <= hoje()).map(([id]) => id);
  const progressoMod = (id) => S.modulos[id] || { teoria: false, melhor: 0, vezes: 0 };
  const concluido = (id) => progressoMod(id).melhor >= 70;
  const estrelas = (p) => (p >= 100 ? 3 : p >= 80 ? 2 : p >= 50 ? 1 : 0);

  /* ───────── tema ───────── */
  function aplicarTema() {
    const escuro = S.tema === 'escuro' || (S.tema === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.tema = escuro ? 'escuro' : 'claro';
    $('meta[name="theme-color"]').content = escuro ? '#11141C' : '#FAF7F1';
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', aplicarTema);

  /* ───────── som, vibração e voz ───────── */
  let audio;
  function tom(freqs, dur = 0.09) {
    if (!S.som) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = audio.createOscillator(); const g = audio.createGain();
        o.type = 'sine'; o.frequency.value = f;
        const t = audio.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.6);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur * 1.8);
      });
    } catch { /* sem áudio */ }
  }
  const somCerto = () => tom([660, 880]);
  const somErro = () => { tom([220, 180], 0.12); navigator.vibrate?.(80); };
  const somFim = () => tom([523, 659, 784, 1047], 0.11);

  let vozPt = null;
  function carregarVoz() {
    const vozes = window.speechSynthesis?.getVoices() || [];
    vozPt = vozes.find((v) => v.lang === 'pt-BR') || vozes.find((v) => /^pt/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { carregarVoz(); speechSynthesis.onvoiceschanged = carregarVoz; }
  function falar(texto, lento = false) {
    if (!('speechSynthesis' in window)) { toast('Seu navegador não tem leitura em voz alta.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'pt-BR'; if (vozPt) u.voice = vozPt; u.rate = lento ? 0.6 : 0.9;
    speechSynthesis.speak(u);
  }

  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('mostra');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('mostra'), 2600);
  }
  function confete() {
    const c = document.createElement('div'); c.className = 'confete';
    const cores = ['#2743C9', '#E8A13A', '#12855B', '#C9314B', '#7C4DFF'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw'; p.style.background = cores[i % cores.length];
      p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.transform = `rotate(${Math.random() * 360}deg)`;
      c.appendChild(p);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 2800);
  }

  /* ───────── topo e navegação ───────── */
  function topo(titulo, voltar) {
    $('#topo-titulo').textContent = titulo;
    const b = $('#btn-voltar'); b.hidden = !voltar;
    b.onclick = () => { if (typeof voltar === 'function') voltar(); else location.hash = voltar; };
    $('#topo-status').innerHTML = `<span class="pilula fogo" title="Dias seguidos">🔥 ${ofensiva()}</span><span class="pilula xp" title="Pontos de experiência">⚡ ${S.xp}</span>`;
  }
  function marcarBarra(rota) {
    $$('.barra a').forEach((a) => a.classList.toggle('ativo', a.dataset.rota === rota));
  }
  function render(html) {
    tela.innerHTML = html; tela.classList.remove('tela-entra'); void tela.offsetWidth; tela.classList.add('tela-entra');
    window.scrollTo(0, 0);
  }
  let sairDaSessao = null;
  function rotear() {
    if (sairDaSessao) { sairDaSessao(); sairDaSessao = null; }
    document.body.classList.remove('em-sessao');
    window.speechSynthesis?.cancel();
    const [rota, arg] = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
    const telas = { inicio, trilha, modulo, pratica, treinar, treino, revisao, ditado, relampago, duvidas, perfil };
    if (!S.boasVindas) return boasVindas();
    (telas[rota] || inicio)(arg);
    marcarBarra({ modulo: 'trilha', pratica: 'trilha', treino: 'treinar', revisao: 'treinar', ditado: 'treinar', relampago: 'treinar' }[rota] || rota);
    tela.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', rotear);

  /* ───────── boas-vindas ───────── */
  function boasVindas() {
    topo('Bem-vindo ao Prosa');
    marcarBarra('');
    document.body.classList.add('em-sessao');
    let meta = 50;
    render(`
      <div class="cartao" style="text-align:center;padding:28px 20px">
        <div class="selo" style="background:var(--azul);margin:0 auto 14px;width:72px;height:72px;font-size:2rem">P</div>
        <h2 style="font-size:1.8rem">Português sem mistério</h2>
        <p class="muted">Lições curtas, exercícios na hora e revisão inteligente dos seus erros. Cinco minutos por dia já fazem diferença.</p>
      </div>
      <div class="cartao">
        <label for="nome"><b>Como podemos te chamar?</b></label>
        <input id="nome" class="campo" style="margin-top:8px" placeholder="Seu nome (opcional)" autocomplete="given-name" maxlength="30">
        <p style="margin:18px 0 8px"><b>Meta diária</b></p>
        <div class="opcoes" id="metas">
          ${[[20, 'Leve', '1 lição curta'], [50, 'Regular', '≈ 5 minutos'], [100, 'Intensa', '≈ 10 minutos']].map(([v, n, d]) =>
            `<button class="opcao ${v === 50 ? 'sel' : ''}" data-v="${v}"><span class="k">${v}</span><span><b>${n}</b> <span class="muted pequeno">· ${d}</span></span></button>`).join('')}
        </div>
      </div>
      <button class="btn bloco" id="comecar">Começar a aprender</button>`);
    $('#metas').onclick = (e) => {
      const b = e.target.closest('.opcao'); if (!b) return;
      $$('#metas .opcao').forEach((x) => x.classList.toggle('sel', x === b)); meta = +b.dataset.v;
    };
    $('#comecar').onclick = () => {
      S.nome = $('#nome').value.trim(); S.meta = meta; S.boasVindas = true; salvar();
      location.hash = '#/inicio'; rotear();
    };
  }

  /* ───────── INÍCIO ───────── */
  function proximoModulo() {
    return MODS.find((m) => !concluido(m.id)) || MODS[0];
  }
  function inicio() {
    topo('Prosa');
    const h = new Date().getHours();
    const sauda = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    const pct = Math.min(100, Math.round((xpHoje() / S.meta) * 100));
    const prox = proximoModulo(); const pp = progressoMod(prox.id);
    const nConc = MODS.filter((m) => concluido(m.id)).length;
    const pend = pendentes().length;
    const diasSem = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
    const semana = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - 6 + i);
      const k = chaveData(d);
      return `<div>${diasSem[d.getDay()]}<i class="${S.dias[k] ? 'feito' : ''} ${i === 6 ? 'hoje' : ''}"></i></div>`;
    }).join('');
    const idxDia = Math.floor(Date.now() / 864e5) % window.DUVIDAS.length;
    const [par, expl] = window.DUVIDAS[idxDia];
    render(`
      ${bannerInstalar()}
      <div class="saudacao"><p class="muted" style="margin:0">${sauda}${S.nome ? ', ' + esc(S.nome) : ''}!</p>
        <h2>${pct >= 100 ? 'Meta de hoje cumprida! 🎉' : xpHoje() ? 'Bora completar a meta?' : 'Vamos praticar hoje?'}</h2></div>
      <div class="cartao" style="margin-top:14px">
        <div class="meta">
          <div class="anel" style="--p:${pct}"><div>${xpHoje()}<br><small class="muted">/${S.meta} XP</small></div></div>
          <div><b>Meta diária</b><p class="muted pequeno" style="margin:2px 0 0">${ofensiva() ? `🔥 ${ofensiva()} ${ofensiva() === 1 ? 'dia seguido' : 'dias seguidos'}` : 'Pratique hoje para começar sua sequência.'}</p>
          <p class="muted pequeno" style="margin:2px 0 0">Nível ${nivelDe(S.xp)} · ${nConc}/${MODS.length} módulos concluídos</p></div>
        </div>
        <div class="semana">${semana}</div>
      </div>

      <p class="secao-titulo">Continue de onde parou</p>
      <a class="cartao continuar" href="#/modulo/${prox.id}">
        <div class="selo" style="background:${prox.cor}">${prox.icone}</div>
        <div style="flex:1;min-width:0"><span class="muted pequeno">${prox.nivel} · ${prox.exercicios.length} exercícios</span><h3 style="font-size:1.15rem">${prox.titulo}</h3>
          <div class="barra-prog"><span style="width:${pp.melhor}%"></span></div></div>
      </a>

      <p class="secao-titulo">Treino rápido</p>
      <div class="grade2">
        <a class="cartao atalho" href="#/revisao"><span class="ic" style="background:var(--vermelho-claro);color:var(--vermelho)">↺</span><b>Revisar erros</b><small>${pend ? `${pend} ${pend === 1 ? 'questão espera' : 'questões esperam'} por você` : 'Nada pendente hoje'}</small></a>
        <a class="cartao atalho" href="#/relampago"><span class="ic" style="background:var(--ambar-claro);color:var(--ambar)">⚡</span><b>Relâmpago</b><small>60 segundos, quantas você acerta?</small></a>
        <a class="cartao atalho" href="#/ditado"><span class="ic" style="background:var(--azul-claro);color:var(--azul)">🎧</span><b>Ditado</b><small>Ouça e escreva sem errar</small></a>
        <a class="cartao atalho" href="#/treino"><span class="ic" style="background:var(--verde-claro);color:var(--verde)">🎯</span><b>Misturado</b><small>10 questões de todos os temas</small></a>
      </div>

      <p class="secao-titulo">Dúvida do dia</p>
      <div class="cartao palavra-dia"><span class="tipo">Você sabia?</span><h3>${esc(par)}</h3><p style="margin:0;color:var(--tinta-2)">${esc(expl)}</p></div>
    `);
    ligarInstalar();
  }

  /* ───────── TRILHA ───────── */
  function trilha() {
    topo('Lições');
    const niveis = ['Básico', 'Intermediário', 'Avançado'];
    render(niveis.map((n) => `
      <p class="secao-titulo nivel-titulo">${n}</p>
      ${MODS.filter((m) => m.nivel === n).map((m) => {
        const p = progressoMod(m.id); const est = estrelas(p.melhor);
        return `<a class="cartao modulo" href="#/modulo/${m.id}">
          <div class="selo" style="background:${m.cor}">${m.icone}</div>
          <div class="info"><h3>${m.titulo}</h3><p>${m.resumo}</p>
            ${p.vezes ? `<span class="estrelas" aria-label="${est} de 3 estrelas">${'★'.repeat(est)}${'☆'.repeat(3 - est)}</span> <span class="muted pequeno">melhor: ${p.melhor}%</span>` : ''}</div>
          <span class="check ${concluido(m.id) ? 'ok' : ''}">${concluido(m.id) ? ICONE.check : ''}</span>
        </a>`;
      }).join('')}`).join(''));
  }

  /* ───────── MÓDULO (teoria) ───────── */
  function modulo(id) {
    const m = modPorId(id); if (!m) return trilha();
    topo(m.titulo, '#/trilha');
    const p = progressoMod(m.id);
    render(`
      <div class="licao-cabeca"><div class="selo" style="background:${m.cor}">${m.icone}</div>
        <div><span class="muted pequeno">${m.nivel} · ${m.teoria.length} tópicos · ${m.exercicios.length} exercícios</span><p>${m.resumo}</p></div></div>
      ${m.teoria.map((t, i) => `
        <article class="cartao teoria"><h3><span class="n">${i + 1}</span><span style="flex:1">${t.h}</span>
          <button class="ouvir" data-i="${i}" aria-label="Ouvir este tópico">${ICONE.som}</button></h3>
          <div>${t.p}</div></article>`).join('')}
      <div class="fixo-baixo"><a class="btn bloco verde" href="#/pratica/${m.id}">${p.vezes ? `Praticar de novo · melhor ${p.melhor}%` : 'Praticar agora'}</a></div>
    `);
    tela.onclick = (e) => {
      const b = e.target.closest('.ouvir'); if (!b) return;
      const tmp = document.createElement('div'); tmp.innerHTML = m.teoria[b.dataset.i].h + '. ' + m.teoria[b.dataset.i].p;
      falar(tmp.textContent.replace(/[✔✘]/g, '').replace(/\s+/g, ' '));
    };
    S.modulos[m.id] = { ...p, teoria: true }; salvar();
  }

  /* ───────── SESSÃO DE EXERCÍCIOS (motor genérico) ───────── */
  function sessao({ titulo, itens, voltar, xpPorAcerto = 10, aoFim }) {
    document.body.classList.add('em-sessao');
    tela.onclick = null;
    const fila = itens.map((q) => ({ q, repetida: false }));
    const total = itens.length;
    let pos = 0; let acertos = 0; let combo = 0; let melhorCombo = 0; let xp = 0;
    const erradas = [];
    let atual; let resposta = null; let verificado = false;

    topo(titulo, () => { if (pos === 0 || confirm('Sair agora? O progresso desta sessão será perdido.')) location.hash = voltar; });
    const teclas = (e) => {
      if (e.target.tagName === 'INPUT' && e.key !== 'Enter') return;
      if (/^[1-9]$/.test(e.key)) { const b = $$('.opcao')[+e.key - 1]; b?.click(); }
      if (e.key === 'Enter') { e.preventDefault(); $('#acao')?.click(); }
    };
    document.addEventListener('keydown', teclas);
    sairDaSessao = () => document.removeEventListener('keydown', teclas);

    function mostrar() {
      atual = fila[pos]; resposta = null; verificado = false;
      const q = atual.q;
      const concluidas = Math.min(pos, total);
      let corpo = '';
      if (q.t === 'mc') {
        const ordem = embaralha(q.o.map((t, i) => ({ t, i })));
        corpo = `<div class="opcoes" id="opcoes">${ordem.map((o, k) => `<button class="opcao" data-i="${o.i}"><span class="k">${k + 1}</span><span>${esc(o.t)}</span></button>`).join('')}</div>`;
      } else {
        corpo = `${q.t === 'dit' ? `<div style="display:flex;gap:10px;margin-bottom:14px">
            <button class="btn sec" id="ouvir" style="flex:1">${ICONE.som} Ouvir</button>
            <button class="btn sec" id="lento" style="flex:1">🐢 Devagar</button></div>` : ''}
          <input class="campo" id="campo" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Digite sua resposta" aria-label="Sua resposta">
          <div class="acentos" id="acentos">${['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ç', '-'].map((c) => `<button type="button" tabindex="-1">${c}</button>`).join('')}</div>`;
      }
      render(`
        <div class="sessao-topo"><div class="barra-prog" role="progressbar" aria-valuenow="${concluidas}" aria-valuemax="${total}"><span style="width:${(concluidas / total) * 100}%"></span></div>
          <span class="pilula" title="Acertos em sequência">${combo >= 3 ? '🔥 ' + combo : `${concluidas}/${total}`}</span></div>
        <span class="tipo">${atual.repetida ? 'Tente de novo' : q.t === 'dit' ? 'Ditado' : q.t === 'fill' ? 'Complete' : 'Escolha a resposta'}</span>
        <p class="enunciado">${q.t === 'dit' ? 'Ouça e escreva a palavra.' : esc(q.q).replace(/___/g, '<b style="color:var(--azul)">_____</b>')}</p>
        ${q.t === 'dit' ? `<p class="muted" style="margin-top:-12px">Dica: ${esc(q.dica)}</p>` : ''}
        ${corpo}
        <div class="rodape-sessao" id="rodape"><div id="fb"></div><button class="btn bloco" id="acao" disabled>Verificar</button></div>`);
      const acao = $('#acao');
      if (q.t === 'mc') {
        $('#opcoes').onclick = (e) => {
          const b = e.target.closest('.opcao'); if (!b || verificado) return;
          $$('.opcao').forEach((x) => x.classList.toggle('sel', x === b));
          resposta = +b.dataset.i; acao.disabled = false;
        };
      } else {
        const campo = $('#campo');
        campo.oninput = () => { resposta = campo.value; acao.disabled = !campo.value.trim(); };
        $('#acentos').onclick = (e) => {
          const b = e.target.closest('button'); if (!b) return;
          const s = campo.selectionStart ?? campo.value.length; const f = campo.selectionEnd ?? s;
          campo.value = campo.value.slice(0, s) + b.textContent + campo.value.slice(f);
          campo.focus(); campo.setSelectionRange(s + 1, s + 1); campo.oninput();
        };
        if (q.t === 'dit') {
          $('#ouvir').onclick = () => falar(q.palavra); $('#lento').onclick = () => falar(q.palavra, true);
          setTimeout(() => falar(q.palavra), 350);
        } else setTimeout(() => campo.focus(), 50);
      }
      acao.onclick = () => (verificado ? avancar() : verificar());
    }

    function verificar() {
      if (resposta === null || resposta === '') return;
      verificado = true;
      const q = atual.q; let certo; let certaTxt;
      if (q.t === 'mc') {
        certo = resposta === q.a; certaTxt = q.o[q.a];
        $('#opcoes').classList.add('travado');
        $$('.opcao').forEach((b) => {
          if (+b.dataset.i === q.a) b.classList.add('certa');
          else if (+b.dataset.i === resposta) b.classList.add('errada');
          b.classList.remove('sel');
        });
      } else {
        const aceitas = q.t === 'dit' ? [q.palavra] : q.a;
        certo = aceitas.some((a) => normaliza(a) === normaliza(resposta));
        certaTxt = aceitas[0];
        const quase = !certo && aceitas.some((a) => semAcento(normaliza(a)) === semAcento(normaliza(resposta)));
        if (quase) q._quase = true;
        $('#campo').classList.add(certo ? 'certa' : 'errada'); $('#campo').readOnly = true;
      }
      if (!atual.repetida) {
        registrarResposta(q.id, certo);
        if (certo) { acertos++; combo++; melhorCombo = Math.max(melhorCombo, combo); xp += xpPorAcerto; } else { combo = 0; erradas.push(q); }
      } else if (certo) combo++; else combo = 0;
      if (!certo && !atual.repetida) fila.push({ q, repetida: true });
      salvar();
      certo ? somCerto() : somErro();
      const elogios = ['Muito bem!', 'Isso aí!', 'Perfeito!', 'Mandou bem!', 'Exato!'];
      const rod = $('#rodape'); rod.classList.add(certo ? 'ok' : 'erro');
      $('#fb').innerHTML = `<div class="feedback"><h3>${certo ? (combo >= 3 ? `🔥 ${combo} seguidas!` : elogios[Math.floor(Math.random() * elogios.length)]) : (q._quase ? 'Quase! Atenção aos acentos.' : 'Não foi dessa vez')}</h3>
        ${!certo ? `<p>Resposta certa: <b>${esc(certaTxt)}</b></p>` : ''}
        ${q.e ? `<p style="margin-top:4px">${q.e}</p>` : ''}</div>`;
      delete q._quase;
      const acao = $('#acao'); acao.textContent = 'Continuar'; acao.className = `btn bloco ${certo ? 'verde' : 'vermelho'}`; acao.focus();
    }

    function avancar() {
      pos++;
      if (pos < fila.length) mostrar(); else terminar();
    }

    function terminar() {
      sairDaSessao?.(); sairDaSessao = null;
      const pct = Math.round((acertos / total) * 100);
      let bonus = 10; if (pct === 100) { bonus += 10; S.perfeitas++; }
      xp += bonus; S.sessoes++;
      const metaAntes = xpHoje() >= S.meta;
      ganharXP(xp);
      const extra = aoFim?.({ pct, acertos, total }) || '';
      salvar();
      const bateuMeta = !metaAntes && xpHoje() >= S.meta;
      somFim(); if (pct >= 80 || bateuMeta) confete();
      topo('Resultado');
      render(`
        <div class="resultado">
          <div style="font-size:3rem">${pct === 100 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '💪' : '📚'}</div>
          <p class="grande">${pct}%</p>
          <p class="muted">${pct === 100 ? 'Sessão perfeita!' : pct >= 70 ? 'Ótimo trabalho!' : pct >= 50 ? 'Bom caminho. Revise os pontos abaixo.' : 'Releia a teoria e tente de novo — é assim que se aprende.'}</p>
          ${bateuMeta ? '<p><b>🎯 Meta diária cumprida!</b></p>' : ''}
          ${extra}
          <div class="resultado-cartoes">
            <div class="cartao"><b>${acertos}/${total}</b><small>Acertos</small></div>
            <div class="cartao"><b style="color:var(--azul)">+${xp}</b><small>XP</small></div>
            <div class="cartao"><b style="color:#D9480F">${melhorCombo}</b><small>Sequência</small></div>
          </div>
        </div>
        ${erradas.length ? `<p class="secao-titulo">Para revisar</p><div class="revisar-lista">${erradas.map((q) => `
          <div class="cartao"><p style="margin:0 0 4px"><b>${q.t === 'dit' ? 'Ditado: ' + esc(q.palavra) : esc(q.q)}</b></p>
          <p style="margin:0" class="pequeno">✔ ${esc(q.t === 'mc' ? q.o[q.a] : q.t === 'dit' ? q.palavra : q.a[0])}</p>
          ${q.e ? `<p class="pequeno muted" style="margin:4px 0 0">${q.e}</p>` : ''}</div>`).join('')}</div>
          <p class="pequeno muted" style="text-align:center">Essas questões entram na sua <b>revisão</b> nos próximos dias.</p>` : ''}
        <div style="display:grid;gap:10px;margin-top:16px">
          <a class="btn bloco" href="${voltar}">Continuar</a>
        </div>`);
      document.body.classList.remove('em-sessao');
    }

    mostrar();
  }

  /* ───────── PRÁTICA DO MÓDULO ───────── */
  function pratica(id) {
    const m = modPorId(id); if (!m) return trilha();
    const itens = embaralha(m.exercicios).slice(0, 10).map((q) => PERGUNTAS[q.id]);
    sessao({
      titulo: m.titulo, itens, voltar: `#/modulo/${m.id}`,
      aoFim: ({ pct }) => {
        const p = progressoMod(m.id); const antes = concluido(m.id);
        S.modulos[m.id] = { ...p, teoria: true, melhor: Math.max(p.melhor, pct), vezes: p.vezes + 1 };
        if (!antes && concluido(m.id)) return `<p><b>✅ Módulo "${m.titulo}" concluído!</b></p>`;
        return '';
      },
    });
  }

  /* ───────── TREINAR ───────── */
  function treinar() {
    topo('Treinar');
    const pend = pendentes().length;
    render(`
      <p class="muted" style="margin:4px 4px 14px">Escolha um modo. Todos dão XP e alimentam sua revisão.</p>
      ${[
        ['#/revisao', '↺', 'var(--vermelho-claro)', 'var(--vermelho)', 'Revisar meus erros', pend ? `${pend} para hoje · ${Object.keys(S.erros).length} no total` : `Nada para hoje · ${Object.keys(S.erros).length} agendadas`],
        ['#/treino', '🎯', 'var(--verde-claro)', 'var(--verde)', 'Treino misturado', '10 questões sorteadas de todos os módulos'],
        ['#/relampago', '⚡', 'var(--ambar-claro)', 'var(--ambar)', 'Desafio relâmpago', `60 segundos · recorde: ${S.relampagoMelhor}`],
        ['#/ditado', '🎧', 'var(--azul-claro)', 'var(--azul)', 'Ditado', `Ouça e escreva · recorde: ${S.ditadoMelhor}/10`],
      ].map(([h, ic, bg, cor, t, d]) => `
        <a class="cartao modulo" href="${h}"><div class="selo" style="background:${bg};color:${cor}">${ic}</div>
          <div class="info"><h3>${t}</h3><p>${d}</p></div><svg viewBox="0 0 24 24" style="color:var(--tinta-3)"><path d="M9 6l6 6-6 6"/></svg></a>`).join('')}
      <div class="cartao pequeno muted" style="margin-top:20px"><b style="color:var(--tinta)">Como funciona a revisão?</b><br>
        Cada questão que você erra volta amanhã. Acertou? Ela volta em 3 dias, depois em 7. Acertou de novo, sai da lista. É a técnica de <i>repetição espaçada</i>, a forma mais eficiente de fixar o que se aprende.</div>`);
  }

  function treino() {
    const todos = Object.values(PERGUNTAS);
    sessao({ titulo: 'Treino misturado', itens: embaralha(todos).slice(0, 10), voltar: '#/treinar' });
  }

  function revisao() {
    const ids = pendentes();
    if (!ids.length) {
      topo('Revisar erros', '#/treinar');
      render(`<div class="vazio"><div class="em">✨</div><h2>Tudo em dia!</h2>
        <p>Nenhuma questão para revisar hoje. ${Object.keys(S.erros).length ? `Há ${Object.keys(S.erros).length} agendada(s) para os próximos dias.` : 'Erre sem medo nas lições — os erros viram revisão aqui.'}</p>
        <a class="btn" href="#/treino">Fazer um treino misturado</a></div>`);
      return;
    }
    sessao({ titulo: 'Revisão', itens: embaralha(ids).slice(0, 12).map((id) => PERGUNTAS[id]), voltar: '#/treinar', xpPorAcerto: 12 });
  }

  function ditado() {
    const itens = embaralha(window.DITADO).slice(0, 10).map((w, i) => ({ id: 'dit-' + i + '-' + w.p, t: 'dit', palavra: w.p, dica: w.d, e: '' }));
    if (!('speechSynthesis' in window)) {
      topo('Ditado', '#/treinar');
      render('<div class="vazio"><div class="em">🔇</div><h2>Sem voz neste navegador</h2><p>O ditado usa a leitura em voz alta do aparelho. Tente pelo Chrome, Edge ou Safari.</p><a class="btn" href="#/treinar">Voltar</a></div>');
      return;
    }
    sessao({
      titulo: 'Ditado', itens, voltar: '#/treinar',
      aoFim: ({ acertos }) => {
        if (acertos > S.ditadoMelhor) { S.ditadoMelhor = acertos; return `<p><b>🏅 Novo recorde no ditado: ${acertos}/10</b></p>`; }
        return '';
      },
    });
  }

  /* ───────── RELÂMPAGO ───────── */
  function relampago() {
    topo('Desafio relâmpago', '#/treinar');
    render(`<div class="vazio"><div class="em">⚡</div><h2>60 segundos</h2>
      <p>Responda o máximo que conseguir. Cada acerto vale 5 XP e soma 2 segundos no relógio; cada erro tira 3.</p>
      <p class="muted">Seu recorde: <b>${S.relampagoMelhor}</b></p>
      <button class="btn" id="vai">Começar</button></div>`);
    $('#vai').onclick = jogarRelampago;
  }
  function jogarRelampago() {
    document.body.classList.add('em-sessao');
    const fila = embaralha(Object.values(PERGUNTAS).filter((q) => q.t === 'mc'));
    let tempo = 60; let acertos = 0; let erros = 0; let i = 0; let fim = false;
    topo('Relâmpago', () => { fim = true; clearInterval(rel); location.hash = '#/treinar'; });
    const rel = setInterval(() => { tempo -= 0.1; desenharTempo(); if (tempo <= 0) acabar(); }, 100);
    sairDaSessao = () => { fim = true; clearInterval(rel); };
    function desenharTempo() {
      const b = $('#tempo'); if (b) { b.style.width = Math.max(0, Math.min(100, (tempo / 60) * 100)) + '%'; b.style.background = tempo < 10 ? 'var(--vermelho)' : 'var(--ambar)'; }
      const t = $('#tseg'); if (t) t.textContent = Math.max(0, Math.ceil(tempo)) + 's';
    }
    function proxima() {
      if (fim) return;
      const q = fila[i++ % fila.length];
      const ordem = embaralha(q.o.map((t, k) => ({ t, k })));
      render(`<div class="sessao-topo"><div class="barra-prog"><span id="tempo" style="width:${(tempo / 60) * 100}%;background:var(--ambar)"></span></div><span class="pilula" id="tseg">${Math.ceil(tempo)}s</span><span class="pilula" style="color:var(--verde)">✔ ${acertos}</span></div>
        <p class="enunciado">${esc(q.q).replace(/___/g, '<b style="color:var(--azul)">_____</b>')}</p>
        <div class="opcoes" id="opcoes">${ordem.map((o, n) => `<button class="opcao" data-i="${o.k}"><span class="k">${n + 1}</span><span>${esc(o.t)}</span></button>`).join('')}</div>`);
      $('#opcoes').onclick = (e) => {
        const b = e.target.closest('.opcao'); if (!b || fim) return;
        const certo = +b.dataset.i === q.a;
        $('#opcoes').classList.add('travado');
        b.classList.add(certo ? 'certa' : 'errada');
        if (!certo) $$('.opcao').find((x) => +x.dataset.i === q.a)?.classList.add('certa');
        if (certo) { acertos++; tempo += 2; somCerto(); } else { erros++; tempo -= 3; somErro(); }
        registrarResposta(q.id, certo); salvar();
        setTimeout(proxima, certo ? 350 : 1100);
      };
    }
    function acabar() {
      if (fim) return; fim = true; clearInterval(rel); sairDaSessao = null;
      const xp = acertos * 5; ganharXP(xp);
      const recorde = acertos > S.relampagoMelhor; if (recorde) S.relampagoMelhor = acertos;
      S.sessoes++; salvar(); somFim(); if (recorde && acertos) confete();
      document.body.classList.remove('em-sessao');
      topo('Fim do tempo!');
      render(`<div class="resultado"><div style="font-size:3rem">⏱️</div><p class="grande">${acertos}</p>
        <p class="muted">${recorde && acertos ? '🏅 Novo recorde!' : `Recorde: ${S.relampagoMelhor}`}</p>
        <div class="resultado-cartoes"><div class="cartao"><b>${acertos}</b><small>Acertos</small></div><div class="cartao"><b>${erros}</b><small>Erros</small></div><div class="cartao"><b style="color:var(--azul)">+${xp}</b><small>XP</small></div></div>
        <div style="display:grid;gap:10px"><button class="btn bloco" id="denovo">Jogar de novo</button><a class="btn sec bloco" href="#/treinar">Voltar</a></div></div>`);
      $('#denovo').onclick = jogarRelampago;
    }
    proxima();
  }

  /* ───────── DÚVIDAS ───────── */
  function duvidas() {
    topo('Dúvidas rápidas');
    const lista = window.DUVIDAS;
    render(`<div class="busca"><input id="q" type="search" placeholder="Busque: crase, mal, onde, porque…" aria-label="Buscar dúvida"></div>
      <div id="res"></div>
      <p class="secao-titulo">Regras por tema</p>
      ${MODS.map((m) => `<a class="cartao modulo" href="#/modulo/${m.id}" style="padding:10px 14px"><div class="selo" style="background:${m.cor};width:40px;height:40px;font-size:1.1rem;border-radius:12px">${m.icone}</div><div class="info"><h3 style="font-size:1rem">${m.titulo}</h3></div></a>`).join('')}`);
    const res = $('#res');
    const desenha = (termo) => {
      const t = semAcento(termo.toLowerCase().trim());
      const marca = (s) => { if (!t) return esc(s); const i = semAcento(s.toLowerCase()).indexOf(t); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + t.length)) + '</mark>' + esc(s.slice(i + t.length)); };
      const achados = lista.filter(([a, b]) => !t || semAcento((a + ' ' + b).toLowerCase()).includes(t));
      res.innerHTML = achados.length ? achados.map(([a, b]) => `<div class="cartao duvida"><b>${marca(a)}</b><p>${marca(b)}</p></div>`).join('')
        : `<div class="vazio"><div class="em">🔎</div><p>Nada encontrado para "${esc(termo)}". Veja as regras por tema abaixo.</p></div>`;
    };
    desenha('');
    $('#q').oninput = (e) => desenha(e.target.value);
  }

  /* ───────── PERFIL ───────── */
  const CONQUISTAS = [
    ['🌱', 'Primeiro passo', () => S.sessoes >= 1],
    ['🔥', '3 dias seguidos', () => ofensiva() >= 3],
    ['📅', '7 dias seguidos', () => ofensiva() >= 7],
    ['⚡', '100 XP', () => S.xp >= 100],
    ['💎', '1.000 XP', () => S.xp >= 1000],
    ['🏆', 'Sessão perfeita', () => S.perfeitas >= 1],
    ['à', 'Domina a crase', () => progressoMod('crase').melhor >= 80],
    ['?', 'Mestre dos porquês', () => progressoMod('porques').melhor >= 100],
    ['📘', 'Básico completo', () => MODS.filter((m) => m.nivel === 'Básico').every((m) => concluido(m.id))],
    ['🎓', 'Todos os módulos', () => MODS.every((m) => concluido(m.id))],
    ['🎧', 'Ouvido afiado', () => S.ditadoMelhor >= 8],
    ['⏱️', 'Relâmpago 15+', () => S.relampagoMelhor >= 15],
  ];
  function perfil() {
    topo('Perfil');
    const nv = nivelDe(S.xp); const ini = xpDoNivel(nv); const fimN = xpDoNivel(nv + 1);
    const taxa = S.respondidas ? Math.round((S.acertos / S.respondidas) * 100) : 0;
    render(`
      <div class="cartao perfil-topo">
        <div class="avatar">${esc((S.nome || 'P')[0].toUpperCase())}</div>
        <div style="flex:1"><h2 style="font-size:1.3rem">${esc(S.nome || 'Estudante')}</h2>
          <span class="muted pequeno">Nível ${nv} · ${S.xp - ini}/${fimN - ini} XP para o nível ${nv + 1}</span>
          <div class="barra-prog"><span style="width:${((S.xp - ini) / (fimN - ini)) * 100}%;background:var(--azul)"></span></div></div>
      </div>
      <div class="stats">
        <div class="cartao stat"><b>🔥 ${ofensiva()}</b><small>dias seguidos</small></div>
        <div class="cartao stat"><b>⚡ ${S.xp}</b><small>XP total</small></div>
        <div class="cartao stat"><b>${taxa}%</b><small>de acerto (${S.respondidas})</small></div>
        <div class="cartao stat"><b>${MODS.filter((m) => concluido(m.id)).length}/${MODS.length}</b><small>módulos</small></div>
      </div>
      <p class="secao-titulo">Conquistas</p>
      <div class="conquistas">${CONQUISTAS.map(([em, n, ok]) => `<div class="cartao conquista ${ok() ? 'ganha' : ''}"><span class="em">${em}</span>${n}</div>`).join('')}</div>

      <p class="secao-titulo">Ajustes</p>
      <div class="cartao">
        <div class="linha-ajuste"><span>Nome</span><input class="campo" id="a-nome" value="${esc(S.nome)}" maxlength="30" style="max-width:180px;padding:8px 12px;font-size:1rem"></div>
        <div class="linha-ajuste"><span>Meta diária</span><div class="segmento" id="a-meta">${[20, 50, 100].map((v) => `<button data-v="${v}" class="${S.meta === v ? 'ativo' : ''}">${v} XP</button>`).join('')}</div></div>
        <div class="linha-ajuste"><span>Tema</span><div class="segmento" id="a-tema">${[['auto', 'Auto'], ['claro', 'Claro'], ['escuro', 'Escuro']].map(([v, n]) => `<button data-v="${v}" class="${S.tema === v ? 'ativo' : ''}">${n}</button>`).join('')}</div></div>
        <div class="linha-ajuste"><span>Sons<small>Efeitos ao acertar e errar</small></span><label class="chave"><input type="checkbox" id="a-som" ${S.som ? 'checked' : ''} aria-label="Sons"><i></i></label></div>
      </div>
      <div class="cartao">
        <div class="linha-ajuste"><span>Instalar o app<small>Ícone na tela inicial, funciona sem internet</small></span><button class="btn sec" id="a-instalar" style="min-height:40px;padding:8px 14px">Instalar</button></div>
        <div class="linha-ajuste"><span>Backup<small>Salvar seu progresso em um arquivo</small></span><button class="btn sec" id="a-exportar" style="min-height:40px;padding:8px 14px">Exportar</button></div>
        <div class="linha-ajuste"><span>Restaurar<small>Carregar um backup</small></span><label class="btn sec" style="min-height:40px;padding:8px 14px">Importar<input type="file" id="a-importar" accept="application/json,.json" hidden></label></div>
        <div class="linha-ajuste"><span>Apagar progresso<small>Começa tudo do zero</small></span><button class="btn-link" id="a-zerar" style="color:var(--vermelho)">Apagar</button></div>
      </div>
      <p class="pequeno muted" style="text-align:center">Prosa v1.0 · seus dados ficam só neste aparelho.</p>`);
    $('#a-nome').onchange = (e) => { S.nome = e.target.value.trim(); salvar(); perfil(); };
    $('#a-meta').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; S.meta = +b.dataset.v; salvar(); perfil(); };
    $('#a-tema').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; S.tema = b.dataset.v; salvar(); aplicarTema(); perfil(); };
    $('#a-som').onchange = (e) => { S.som = e.target.checked; salvar(); if (S.som) somCerto(); };
    $('#a-instalar').onclick = instalar;
    $('#a-exportar').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `prosa-backup-${hoje()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast('Backup salvo.');
    };
    $('#a-importar').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const dados = JSON.parse(await f.text());
        if (typeof dados.xp !== 'number' || typeof dados.modulos !== 'object') throw new Error();
        S = Object.assign(padrao(), dados); salvar(); aplicarTema(); toast('Progresso restaurado!'); perfil();
      } catch { toast('Arquivo inválido.'); }
    };
    $('#a-zerar').onclick = () => {
      if (!confirm('Apagar todo o progresso? Isso não pode ser desfeito.')) return;
      S = padrao(); salvar(); aplicarTema(); location.hash = '#/inicio'; rotear();
    };
  }

  /* ───────── instalação (PWA) ───────── */
  let pedidoInstalar = null;
  const instalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ehIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalar = e; if (location.hash.match(/inicio|^$/)) { const b = $('#banner-inst'); if (b) b.hidden = false; } });
  window.addEventListener('appinstalled', () => { pedidoInstalar = null; toast('Prosa instalado! 🎉'); $('#banner-inst')?.remove(); });
  function bannerInstalar() {
    if (instalado() || localStorage.getItem('prosa:semBanner')) return '';
    if (!pedidoInstalar && !ehIOS) return '<div class="cartao banner-instalar" id="banner-inst" hidden><p><b>Instale o Prosa</b><br>Tenha o app na tela inicial, mesmo sem internet.</p><button id="b-inst">Instalar</button></div>';
    return `<div class="cartao banner-instalar" id="banner-inst"><p><b>Instale o Prosa</b><br>${ehIOS ? 'Toque em Compartilhar → "Adicionar à Tela de Início".' : 'Tenha o app na tela inicial, mesmo sem internet.'}</p><button id="b-inst">${ehIOS ? 'Ok' : 'Instalar'}</button></div>`;
  }
  function ligarInstalar() {
    const b = $('#b-inst'); if (!b) return;
    b.onclick = () => { if (ehIOS) { localStorage.setItem('prosa:semBanner', '1'); $('#banner-inst').remove(); } else instalar(); };
  }
  async function instalar() {
    if (instalado()) return toast('O Prosa já está instalado neste aparelho.');
    if (pedidoInstalar) { pedidoInstalar.prompt(); await pedidoInstalar.userChoice; pedidoInstalar = null; return; }
    toast(ehIOS ? 'No Safari: Compartilhar → "Adicionar à Tela de Início".' : 'No menu do navegador (⋮), toque em "Instalar app" ou "Adicionar à tela inicial".');
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
  }

  /* ───────── início ───────── */
  aplicarTema();
  rotear();
})();

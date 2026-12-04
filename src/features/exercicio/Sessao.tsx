/* Motor de exercícios: fila, verificação, feedback, repetição da errada no fim e resultado. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Sparkles, X } from 'lucide-react';
import type { Exercicio } from '../../content/tipos';
import { NOME_TIPO } from '../../content/tipos';
import { corrigir, type Resposta, type Resultado } from '../../domain/correcao';
import { XP_ACERTO, XP_BONUS_PERFEITA, XP_BONUS_SESSAO } from '../../domain/xp';
import { useProgresso, type FimSessao, type ResultadoFim } from '../../store/progresso';
import { efeitos } from '../../lib/efeitos';
import { calar } from '../../lib/voz';
import { Barra, Botao, BotaoIcone, Html, cx } from '../../design/ui';
import { Completar, Ditado, EncontreErro, Multipla, OrdeneFrase, VerdadeiroFalso } from './Tipos';
import { TelaResultado } from './Resultado';
import { ExpliqueMelhor } from './ExpliqueMelhor';

export interface ResumoSessao { pct: number; acertos: number; total: number; xp: number }
export interface PropsSessao {
  titulo: string;
  itens: Exercicio[];
  /** rota para onde voltar ao sair ou terminar */
  voltar: string;
  xpPorAcerto?: number;
  /** false no ditado e em itens fora do banco (não entram na revisão espaçada) */
  contaNaRevisao?: boolean;
  /** dados extras do fim (módulo concluído, recorde…) */
  aoFim?: (r: ResumoSessao) => Partial<FimSessao>;
  /** rótulo de cada questão, ex.: o módulo de origem */
  rotulo?: (ex: Exercicio) => string | undefined;
  /** relatório extra no resultado (ex.: simulado por tema) */
  extraResultado?: (respostas: { ex: Exercicio; certo: boolean }[]) => React.ReactNode;
}

const ELOGIOS = ['Muito bem!', 'Isso aí!', 'Perfeito!', 'Mandou bem!', 'Exato!', 'Certíssimo!'];

export function Sessao({ titulo, itens, voltar, xpPorAcerto = XP_ACERTO, contaNaRevisao = true, aoFim, rotulo, extraResultado }: PropsSessao) {
  const nav = useNavigate();
  const responder = useProgresso((s) => s.responder);
  const concluirSessao = useProgresso((s) => s.concluirSessao);
  const total = itens.length;
  const [fila, setFila] = useState(() => itens.map((ex) => ({ ex, repetida: false })));
  const [pos, setPos] = useState(0);
  const [resposta, setResposta] = useState<Resposta | null>(null);
  const [res, setRes] = useState<Resultado | null>(null);
  const [combo, setCombo] = useState(0);
  const [placar, setPlacar] = useState({ acertos: 0, melhorCombo: 0, xp: 0 });
  const [historico, setHistorico] = useState<{ ex: Exercicio; certo: boolean }[]>([]);
  const [fim, setFim] = useState<{ resumo: ResumoSessao; r: ResultadoFim } | null>(null);
  const [explicar, setExplicar] = useState(false);
  const atual = fila[pos];
  const elogio = useMemo(() => ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)], [pos]);

  useEffect(() => () => calar(), []);

  const verificar = useCallback(() => {
    if (!atual || resposta === null || res) return;
    const r = corrigir(atual.ex, resposta);
    setRes(r);
    if (r.certo) efeitos.certo(); else efeitos.erro();
    if (!atual.repetida) {
      responder(atual.ex, r.certo, contaNaRevisao);
      setHistorico((h) => [...h, { ex: atual.ex, certo: r.certo }]);
      if (r.certo) {
        setCombo((c) => { const n = c + 1; setPlacar((p) => ({ acertos: p.acertos + 1, melhorCombo: Math.max(p.melhorCombo, n), xp: p.xp + xpPorAcerto })); return n; });
      } else {
        setCombo(0);
        setFila((f) => [...f, { ex: atual.ex, repetida: true }]);
      }
    } else setCombo((c) => (r.certo ? c + 1 : 0));
  }, [atual, resposta, res, responder, contaNaRevisao, xpPorAcerto]);

  const terminar = useCallback(() => {
    const pct = Math.round((placar.acertos / total) * 100);
    const xp = placar.xp + XP_BONUS_SESSAO + (pct === 100 ? XP_BONUS_PERFEITA : 0);
    const resumo = { pct, acertos: placar.acertos, total, xp };
    const r = concluirSessao({ xp, pct, ...aoFim?.(resumo) });
    efeitos.fim();
    setFim({ resumo, r });
  }, [placar, total, concluirSessao, aoFim]);

  const avancar = useCallback(() => {
    calar();
    if (pos + 1 < fila.length) { setPos(pos + 1); setResposta(null); setRes(null); setExplicar(false); } else terminar();
  }, [pos, fila.length, terminar]);

  // Enter verifica / continua
  const acaoRef = useRef<() => void>(() => {});
  acaoRef.current = res ? avancar : verificar;
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Enter' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); acaoRef.current(); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const sair = () => { if (pos === 0 || confirm('Sair agora? O progresso desta sessão será perdido.')) nav(voltar); };

  if (fim) {
    return <TelaResultado titulo={titulo} resumo={fim.resumo} r={fim.r} melhorCombo={placar.melhorCombo}
      erradas={historico.filter((h) => !h.certo).map((h) => h.ex)} voltar={voltar}
      extra={extraResultado?.(historico)} />;
  }
  if (!atual) return null;
  const ex = atual.ex;
  const concluidas = Math.min(pos, total);
  const p = { resposta, setResposta, veredito: res ? res.certo : null };
  const tag = rotulo?.(ex);

  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col px-4 pt-safe">
      <div className="flex items-center gap-3 py-3">
        <BotaoIcone aria-label="Sair da sessão" onClick={sair}><X className="size-5" /></BotaoIcone>
        <Barra valor={(concluidas / total) * 100} cor="var(--success)" altura={10} className="flex-1" />
        <AnimatePresence mode="popLayout">
          <motion.span key={combo >= 3 ? 'c' + combo : 'n' + concluidas} initial={{ scale: .6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className={cx('flex min-w-14 items-center justify-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold tabular', combo >= 3 ? 'bg-warning-soft text-streak' : 'bg-surface-2 text-text-2')}>
            {combo >= 3 ? <><Flame className="size-4 fill-streak" />{combo}</> : `${concluidas}/${total}`}
          </motion.span>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={pos} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .2 }} className="flex-1 pb-6 pt-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <span className="text-primary">{atual.repetida ? 'Tente de novo' : NOME_TIPO[ex.t]}</span>
            {tag && <span className="text-text-3">· {tag}</span>}
          </div>
          <h1 className="mb-6 text-xl font-semibold leading-snug lg:text-2xl">
            {ex.t === 'dit' ? 'Ouça e escreva a palavra.' : ex.q.split('___').map((parte, i, arr) => (
              <span key={i}>{parte}{i < arr.length - 1 && <span className="mx-1 inline-block min-w-12 border-b-2 border-primary" />}</span>
            ))}
          </h1>
          {ex.t === 'dit' && <p className="-mt-4 mb-5 text-sm text-text-3">Dica: {ex.dica}</p>}
          {ex.t === 'mc' && <Multipla ex={ex} {...p} />}
          {ex.t === 'vf' && <VerdadeiroFalso ex={ex} {...p} />}
          {ex.t === 'erro' && <EncontreErro ex={ex} {...p} />}
          {ex.t === 'ordem' && <OrdeneFrase ex={ex} {...p} />}
          {ex.t === 'fill' && <Completar ex={ex} {...p} onEnter={() => acaoRef.current()} />}
          {ex.t === 'dit' && <Ditado ex={ex} {...p} onEnter={() => acaoRef.current()} />}
        </motion.div>
      </AnimatePresence>

      {/* Rodapé com feedback */}
      <div className={cx('sticky bottom-0 -mx-4 border-t px-4 pb-safe pt-4 transition-colors',
        res ? (res.certo ? 'border-transparent bg-success-soft' : 'border-transparent bg-danger-soft') : 'border-border bg-bg')}>
        <div className="mx-auto max-w-2xl pb-4">
          <AnimatePresence>
            {res && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-4" role="status">
                <p className={cx('text-lg font-semibold', res.certo ? 'text-success' : 'text-danger')}>
                  {res.certo ? (combo >= 3 ? `🔥 ${combo} seguidas!` : elogio) : res.quase ? 'Quase! Atenção aos acentos.' : 'Não foi dessa vez'}
                </p>
                {!res.certo && <p className="mt-1 text-sm">Resposta certa: <b>{res.respostaCerta}</b></p>}
                <Html html={ex.e} className="mt-1 text-sm text-text-2" />
                <button onClick={() => setExplicar(true)} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <Sparkles className="size-4" />Explique melhor
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <Botao tamanho="lg" bloco variante={res ? (res.certo ? 'success' : 'danger') : 'primary'} disabled={!res && resposta === null}
            onClick={() => acaoRef.current()}>
            {res ? 'Continuar' : 'Verificar'}
          </Botao>
        </div>
      </div>
      <ExpliqueMelhor aberta={explicar} onFechar={() => setExplicar(false)} ex={ex} resposta={resposta} certo={res?.certo ?? false} />
    </div>
  );
}

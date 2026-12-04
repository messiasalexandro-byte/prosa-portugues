/* Um componente por tipo de exercício. Cada um só informa a resposta; quem corrige é o motor. */
import { useEffect, useMemo, useRef } from 'react';
import { Reorder, motion } from 'motion/react';
import { Check, Snail, Volume2, X } from 'lucide-react';
import type { ExCompletar, ExDitado, ExErro, ExMultipla, ExOrdem, ExVerdadeiroFalso } from '../../content/tipos';
import type { Resposta } from '../../domain/correcao';
import { embaralha } from '../../lib/texto';
import { falar } from '../../lib/voz';
import { efeitos } from '../../lib/efeitos';
import { Botao, cx } from '../../design/ui';

export interface PropsTipo<E> {
  ex: E;
  resposta: Resposta | null;
  setResposta: (r: Resposta | null) => void;
  /** depois de verificar: true = certo, false = errado */
  veredito: boolean | null;
}

const estiloOpcao = (sel: boolean, certa: boolean, errada: boolean) => cx(
  'flex w-full items-center gap-3 rounded-2xl border-2 bg-surface px-4 py-3.5 text-left text-[15px] transition active:scale-[.99]',
  certa ? 'border-success bg-success-soft' : errada ? 'border-danger bg-danger-soft' : sel ? 'border-primary bg-primary-soft' : 'border-border hover:border-text-3/40',
);
const Tecla = ({ n, ativa }: { n: number; ativa: boolean }) => (
  <span className={cx('grid size-7 shrink-0 place-items-center rounded-lg border text-xs font-semibold', ativa ? 'border-primary text-primary' : 'border-border text-text-3')}>{n}</span>
);

export function Multipla({ ex, resposta, setResposta, veredito }: PropsTipo<ExMultipla>) {
  const ordem = useMemo(() => embaralha(ex.o.map((t, i) => ({ t, i }))), [ex]);
  const travado = veredito !== null;
  useTeclasNumericas(ordem.length, (k) => !travado && setResposta(ordem[k].i));
  return (
    <div className="grid gap-2.5" role="radiogroup">
      {ordem.map((o, k) => {
        const sel = resposta === o.i;
        return (
          <motion.button key={o.i} role="radio" aria-checked={sel} disabled={travado} onClick={() => { efeitos.toque(); setResposta(o.i); }}
            animate={travado && sel && !veredito ? { x: [0, -6, 6, -4, 4, 0] } : {}} transition={{ duration: .35 }}
            className={estiloOpcao(sel, travado && o.i === ex.a, travado && sel && o.i !== ex.a)}>
            <Tecla n={k + 1} ativa={sel} /><span className="flex-1">{o.t}</span>
            {travado && o.i === ex.a && <Check className="size-5 text-success" />}
          </motion.button>
        );
      })}
    </div>
  );
}

export function VerdadeiroFalso({ ex, resposta, setResposta, veredito }: PropsTipo<ExVerdadeiroFalso>) {
  const travado = veredito !== null;
  const ops = [{ v: true, r: 'Verdadeiro', I: Check }, { v: false, r: 'Falso', I: X }];
  useTeclasNumericas(2, (k) => !travado && setResposta(ops[k].v));
  return (
    <div className="grid grid-cols-2 gap-3">
      {ops.map(({ v, r, I }, k) => {
        const sel = resposta === v;
        return (
          <button key={r} disabled={travado} onClick={() => { efeitos.toque(); setResposta(v); }} aria-pressed={sel}
            className={cx(estiloOpcao(sel, travado && v === ex.a, travado && sel && v !== ex.a), 'flex-col justify-center py-6')}>
            <I className="size-7" /><span className="font-semibold">{r}</span><span className="text-xs text-text-3">tecla {k + 1}</span>
          </button>
        );
      })}
    </div>
  );
}

export function EncontreErro({ ex, resposta, setResposta, veredito }: PropsTipo<ExErro>) {
  const travado = veredito !== null;
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <p className="flex flex-wrap gap-x-1.5 gap-y-2 text-xl leading-relaxed">
        {ex.frase.map((p, i) => {
          const sel = resposta === i;
          const certa = travado && i === ex.a;
          return (
            <button key={i} disabled={travado} onClick={() => { efeitos.toque(); setResposta(i); }}
              className={cx('rounded-lg border-b-2 px-1.5 py-0.5 transition',
                certa ? 'border-success bg-success-soft text-success' : travado && sel ? 'border-danger bg-danger-soft text-danger' : sel ? 'border-primary bg-primary-soft text-primary' : 'border-dashed border-text-3/50 hover:bg-surface-2')}>
              {p}
            </button>
          );
        })}
      </p>
      {travado && <p className="mt-4 text-sm text-text-2">Correção: <b className="text-success">{ex.correcao}</b></p>}
    </div>
  );
}

export function OrdeneFrase({ ex, resposta, setResposta, veredito }: PropsTipo<ExOrdem>) {
  const travado = veredito !== null;
  const banco = useMemo(() => {
    let b = embaralha(ex.a);
    for (let i = 0; i < 5 && b.join(' ') === ex.a.join(' '); i++) b = embaralha(ex.a);
    return b;
  }, [ex]);
  const escolhidas = (resposta as string[] | null) ?? [];
  const restantes = banco.filter((p) => !escolhidas.includes(p));
  const atualizar = (l: string[]) => setResposta(l.length ? l : null);
  return (
    <div>
      <Reorder.Group axis="x" values={escolhidas} onReorder={(l) => !travado && atualizar(l)} as="div"
        className={cx('flex min-h-16 flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-3 transition',
          veredito === true ? 'border-success bg-success-soft' : veredito === false ? 'border-danger bg-danger-soft' : 'border-border')}>
        {escolhidas.length === 0 && <span className="self-center px-1 text-sm text-text-3">Toque nas palavras abaixo na ordem certa. Arraste para reorganizar.</span>}
        {escolhidas.map((p) => (
          <Reorder.Item key={p} value={p} as="div" layoutId={`p-${ex.id}-${p}`} drag={!travado}
            onTap={() => !travado && atualizar(escolhidas.filter((x) => x !== p))}
            className="cursor-grab select-none rounded-xl border border-border bg-surface px-3 py-2 font-medium shadow-card active:cursor-grabbing">{p}</Reorder.Item>
        ))}
      </Reorder.Group>
      <div className="mt-5 flex min-h-12 flex-wrap justify-center gap-2">
        {restantes.map((p) => (
          <motion.button key={p} layoutId={`p-${ex.id}-${p}`} disabled={travado} onClick={() => { efeitos.toque(); atualizar([...escolhidas, p]); }}
            className="rounded-xl border border-border bg-surface px-3 py-2 font-medium shadow-card transition hover:border-primary/50">{p}</motion.button>
        ))}
      </div>
    </div>
  );
}

const ACENTOS = ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ç', '-'];

function CampoTexto({ resposta, setResposta, veredito, onEnter }: Omit<PropsTipo<unknown>, 'ex'> & { onEnter?: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const valor = (resposta as string | null) ?? '';
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  const inserir = (c: string) => {
    const el = ref.current; if (!el) return;
    const i = el.selectionStart ?? valor.length; const f = el.selectionEnd ?? i;
    const novo = valor.slice(0, i) + c + valor.slice(f);
    setResposta(novo);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(i + 1, i + 1); });
  };
  return (
    <div>
      <input ref={ref} value={valor} readOnly={veredito !== null} onChange={(e) => setResposta(e.target.value || null)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
        autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Sua resposta" placeholder="Digite sua resposta"
        className={cx('h-14 w-full rounded-2xl border-2 bg-surface px-4 text-lg outline-none transition',
          veredito === true ? 'border-success bg-success-soft' : veredito === false ? 'border-danger bg-danger-soft' : 'border-border focus:border-primary')} />
      <div className="mt-3 flex flex-wrap gap-1.5">
        {ACENTOS.map((c) => (
          <button key={c} type="button" tabIndex={-1} disabled={veredito !== null} onMouseDown={(e) => e.preventDefault()} onClick={() => inserir(c)}
            className="h-10 min-w-10 rounded-xl border border-border bg-surface text-lg hover:bg-surface-2">{c}</button>
        ))}
      </div>
    </div>
  );
}

export function Completar(p: PropsTipo<ExCompletar> & { onEnter?: () => void }) {
  return <CampoTexto {...p} />;
}

export function Ditado(p: PropsTipo<ExDitado> & { onEnter?: () => void }) {
  useEffect(() => { const t = setTimeout(() => falar(p.ex.palavra), 350); return () => clearTimeout(t); }, [p.ex.palavra]);
  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-3">
        <Botao variante="secondary" tamanho="lg" onClick={() => falar(p.ex.palavra)}><Volume2 className="size-5" />Ouvir</Botao>
        <Botao variante="secondary" tamanho="lg" onClick={() => falar(p.ex.palavra, true)}><Snail className="size-5" />Devagar</Botao>
      </div>
      <CampoTexto {...p} />
    </div>
  );
}

/** Teclas 1–9 escolhem opções. */
function useTeclasNumericas(n: number, f: (k: number) => void) {
  const ref = useRef(f); ref.current = f;
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = Number(e.key) - 1;
      if (k >= 0 && k < n) ref.current(k);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [n]);
}

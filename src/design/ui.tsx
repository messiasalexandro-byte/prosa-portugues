/* Componentes base do design system. */
import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Card({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('rounded-2xl border border-border bg-surface shadow-card', className)} {...p} />;
}

type Variante = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger';
const VARIANTES: Record<Variante, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'bg-surface text-text border border-border hover:bg-surface-2',
  ghost: 'text-text-2 hover:bg-surface-2',
  success: 'bg-success text-white dark:text-bg',
  danger: 'bg-danger text-white dark:text-bg',
};
export interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  tamanho?: 'sm' | 'md' | 'lg';
  bloco?: boolean;
}
export const Botao = forwardRef<HTMLButtonElement, BotaoProps>(function Botao(
  { variante = 'primary', tamanho = 'md', bloco, className, ...p }, ref,
) {
  return (
    <button
      ref={ref}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[.98] disabled:pointer-events-none disabled:opacity-40',
        tamanho === 'sm' && 'h-9 px-3 text-sm',
        tamanho === 'md' && 'h-11 px-4 text-[15px]',
        tamanho === 'lg' && 'h-13 px-5 text-base',
        bloco && 'w-full',
        VARIANTES[variante],
        className,
      )}
      {...p}
    />
  );
});

export function BotaoIcone({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { 'aria-label': string }) {
  return (
    <button
      className={cx('grid size-10 place-items-center rounded-xl text-text-2 transition hover:bg-surface-2 active:scale-95', className)}
      {...p}
    />
  );
}

export function Selo({ children, cor, tamanho = 44 }: { children: ReactNode; cor: string; tamanho?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl font-semibold"
      style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.4, background: `color-mix(in srgb, ${cor} 14%, transparent)`, color: cor }}
    >
      {children}
    </span>
  );
}

export function Barra({ valor, cor = 'var(--primary)', altura = 6, className }: { valor: number; cor?: string; altura?: number; className?: string }) {
  return (
    <div className={cx('w-full overflow-hidden rounded-full bg-surface-2', className)} style={{ height: altura }} role="progressbar" aria-valuenow={Math.round(valor)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div className="h-full rounded-full" style={{ background: cor }} initial={{ width: 0 }} animate={{ width: `${Math.max(0, Math.min(100, valor))}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
    </div>
  );
}

export function Anel({ valor, tamanho = 88, espessura = 8, cor = 'var(--primary)', children }: { valor: number; tamanho?: number; espessura?: number; cor?: string; children?: ReactNode }) {
  const r = (tamanho - espessura) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, valor));
  return (
    <div className="relative shrink-0" style={{ width: tamanho, height: tamanho }}>
      <svg width={tamanho} height={tamanho} className="-rotate-90">
        <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={espessura} />
        <motion.circle
          cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="round"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - v / 100) }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

export function Etiqueta({ children, tom = 'neutro' }: { children: ReactNode; tom?: 'neutro' | 'primario' | 'sucesso' | 'perigo' | 'alerta' }) {
  const t = {
    neutro: 'bg-surface-2 text-text-2',
    primario: 'bg-primary-soft text-primary',
    sucesso: 'bg-success-soft text-success',
    perigo: 'bg-danger-soft text-danger',
    alerta: 'bg-warning-soft text-warning',
  }[tom];
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold', t)}>{children}</span>;
}

export function TituloSecao({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
  return (
    <div className="mb-3 mt-7 flex items-center justify-between px-1">
      <h2 className="text-[13px] font-semibold uppercase tracking-wider text-text-3">{children}</h2>
      {acao}
    </div>
  );
}

export function Segmentado<T extends string | number>({ opcoes, valor, onChange, rotulo }: { opcoes: { v: T; r: string }[]; valor: T; onChange: (v: T) => void; rotulo: string }) {
  return (
    <div role="radiogroup" aria-label={rotulo} className="inline-flex rounded-xl bg-surface-2 p-1">
      {opcoes.map((o) => (
        <button
          key={String(o.v)} role="radio" aria-checked={o.v === valor} onClick={() => onChange(o.v)}
          className={cx('h-8 rounded-lg px-3 text-sm font-semibold transition', o.v === valor ? 'bg-surface text-text shadow-card' : 'text-text-3 hover:text-text')}
        >
          {o.r}
        </button>
      ))}
    </div>
  );
}

export function Chave({ ligado, onChange, rotulo }: { ligado: boolean; onChange: (v: boolean) => void; rotulo: string }) {
  return (
    <button
      role="switch" aria-checked={ligado} aria-label={rotulo} onClick={() => onChange(!ligado)}
      className={cx('relative h-7 w-12 shrink-0 rounded-full transition', ligado ? 'bg-success' : 'bg-border')}
    >
      <motion.span layout className="absolute top-1 size-5 rounded-full bg-white shadow" style={{ left: ligado ? 24 : 4 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
    </button>
  );
}

/** Folha que sobe de baixo (celular) / janela central (computador). */
export function Folha({ aberta, onFechar, titulo, children }: { aberta: boolean; onFechar: () => void; titulo: string; children: ReactNode }) {
  return (
    <AnimatePresence>
      {aberta && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onFechar} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={titulo}
            className="relative max-h-[88vh] w-full overflow-y-auto rounded-t-3xl border border-border bg-surface p-5 pb-safe shadow-float sm:max-w-lg sm:rounded-3xl"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{titulo}</h2>
              <BotaoIcone aria-label="Fechar" onClick={onFechar}><X className="size-5" /></BotaoIcone>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Vazio({ icone, titulo, texto, children }: { icone: ReactNode; titulo: string; texto?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">{icone}</div>
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {texto && <p className="mt-1 max-w-sm text-sm text-text-2">{texto}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function Html({ html, className }: { html: string; className?: string }) {
  // Conteúdo pedagógico estático do próprio app (não vem do usuário nem da IA).
  return <div className={cx('rich', className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

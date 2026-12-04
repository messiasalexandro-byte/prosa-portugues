/* Gráficos SVG/HTML próprios, de série única (uma cor, intensidade = magnitude). */
import { useState, type ReactNode } from 'react';
import { dataDe, DIAS_SEMANA, somaDias } from '../../lib/datas';
import { cx } from '../../design/ui';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const fmtData = (k: string) => { const d = dataDe(k); return `${DIAS_SEMANA[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()]}`; };

/** Dica flutuante que acompanha o ponteiro (mouse ou dedo). */
function useDica() {
  const [dica, setDica] = useState<{ x: number; y: number; texto: ReactNode } | null>(null);
  const mostrar = (e: React.PointerEvent, texto: ReactNode) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setDica({ x: r.left + r.width / 2, y: r.top, texto });
  };
  const el = dica && (
    <div role="tooltip" className="pointer-events-none fixed z-[70] -translate-x-1/2 -translate-y-full rounded-lg bg-text px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-bg shadow-float"
      style={{ left: dica.x, top: dica.y - 8 }}>{dica.texto}</div>
  );
  return { mostrar, esconder: () => setDica(null), el };
}

/* Degraus da rampa sequencial: superfície → cor primária (cada tema gera os próprios degraus). */
const DEGRAUS = ['var(--surface-2)', 'color-mix(in srgb, var(--primary) 28%, var(--surface))', 'color-mix(in srgb, var(--primary) 50%, var(--surface))', 'color-mix(in srgb, var(--primary) 75%, var(--surface))', 'var(--primary)'];
const degrau = (v: number, meta: number) => (v <= 0 ? 0 : v < meta * 0.5 ? 1 : v < meta ? 2 : v < meta * 2 ? 3 : 4);

/** Mapa de calor de atividade: 12 semanas, colunas = semanas, linhas = dias da semana. */
export function MapaAtividade({ dias, hojeK, meta }: { dias: Record<string, number>; hojeK: string; meta: number }) {
  const { mostrar, esconder, el } = useDica();
  const semanas = 12;
  const diaSemanaHoje = dataDe(hojeK).getDay();
  const inicio = somaDias(-(semanas - 1) * 7 - diaSemanaHoje, hojeK);
  const colunas = Array.from({ length: semanas }, (_, c) => Array.from({ length: 7 }, (_, l) => somaDias(c * 7 + l, inicio)));
  const ativos = colunas.flat().filter((k) => k <= hojeK && (dias[k] ?? 0) > 0).length;
  return (
    <div>
      <div className="flex justify-center gap-[3px]" style={{ ['--c' as string]: 'clamp(12px, 5.2vw, 22px)' }} role="img" aria-label={`Atividade das últimas 12 semanas: ${ativos} dias com prática.`} onPointerLeave={esconder}>
        <div className="mr-1 flex flex-col gap-[3px] text-[10px] leading-none text-text-3">
          {DIAS_SEMANA.map((d, i) => <span key={d} className="flex h-[var(--c)] items-center" style={{ visibility: i % 2 ? 'visible' : 'hidden' }}>{d}</span>)}
        </div>
        {colunas.map((col, c) => (
          <div key={c} className="flex flex-col gap-[3px]">
            {col.map((k) => {
              const futuro = k > hojeK;
              const v = dias[k] ?? 0;
              return (
                <span key={k} onPointerEnter={(e) => !futuro && mostrar(e, <><b>{v} XP</b> · {fmtData(k)}</>)} onPointerDown={(e) => !futuro && mostrar(e, <><b>{v} XP</b> · {fmtData(k)}</>)}
                  className={cx('size-[var(--c)] rounded-[4px]', k === hojeK && 'ring-2 ring-primary ring-offset-1 ring-offset-surface')}
                  style={{ background: futuro ? 'transparent' : DEGRAUS[degrau(v, meta)] }} />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-text-3">
        Menos {DEGRAUS.map((c, i) => <span key={i} className="size-3 rounded-[3px]" style={{ background: c }} />)} Mais
      </div>
      {el}
    </div>
  );
}

/** Barras horizontais ordenadas (domínio por tema). */
export function BarrasHorizontais({ itens }: { itens: { rotulo: string; valor: number; href?: string }[] }) {
  return (
    <div>
      <ul className="space-y-3">
        {itens.map((i) => (
          <li key={i.rotulo} className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-3 text-sm">
            <span className="truncate text-text-2">{i.rotulo}</span>
            <span className="h-2 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${i.valor}%` }} />
            </span>
            <span className="text-right font-semibold tabular">{i.valor}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Barras verticais de XP por dia, com média tracejada. */
export function BarrasDias({ dias, hojeK, n = 30 }: { dias: Record<string, number>; hojeK: string; n?: number }) {
  const { mostrar, esconder, el } = useDica();
  const ks = Array.from({ length: n }, (_, i) => somaDias(i - n + 1, hojeK));
  const vals = ks.map((k) => dias[k] ?? 0);
  const max = Math.max(10, ...vals);
  const media = vals.reduce((a, b) => a + b, 0) / n;
  return (
    <div>
      <div className="relative flex h-32 items-end gap-[2px]" onPointerLeave={esconder} role="img" aria-label={`XP por dia nos últimos ${n} dias. Média de ${Math.round(media)} XP por dia.`}>
        {media > 0 && <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-text-3/60" style={{ bottom: `${(media / max) * 100}%` }} />}
        {ks.map((k, i) => (
          <button key={k} aria-label={`${fmtData(k)}: ${vals[i]} XP`} className="group flex h-full flex-1 items-end"
            onPointerEnter={(e) => mostrar(e, <><b>{vals[i]} XP</b> · {fmtData(k)}</>)} onPointerDown={(e) => mostrar(e, <><b>{vals[i]} XP</b> · {fmtData(k)}</>)}>
            <span className={cx('w-full rounded-t-[4px] transition group-hover:opacity-80', vals[i] ? 'bg-primary' : 'bg-surface-2')}
              style={{ height: vals[i] ? `${Math.max(4, (vals[i] / max) * 100)}%` : '3px' }} />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-text-3"><span>{fmtData(ks[0])}</span><span>média {Math.round(media)} XP/dia</span><span>hoje</span></div>
      {el}
    </div>
  );
}

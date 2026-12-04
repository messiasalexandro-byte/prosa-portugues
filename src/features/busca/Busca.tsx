/* Paleta de comandos (Ctrl K): encontra módulos, tópicos de teoria, dúvidas e telas. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, CornerDownLeft, FileText, HelpCircle, Search, Sparkles, Zap } from 'lucide-react';
import { MODULOS } from '../../content/modulos';
import { DUVIDAS } from '../../content/duvidas';
import { busca, stripHtml } from '../../lib/texto';
import { cx } from '../../design/ui';
import { Destaque } from '../duvidas/Duvidas';

interface Item { tipo: 'Módulo' | 'Tópico' | 'Dúvida' | 'Ir para'; titulo: string; sub: string; to: string; I: typeof Search }

const TELAS: Item[] = [
  { tipo: 'Ir para', titulo: 'Revisar meus erros', sub: 'Treinar', to: '/treinar/revisao', I: Zap },
  { tipo: 'Ir para', titulo: 'Simulado', sub: 'Treinar', to: '/treinar/simulado', I: Zap },
  { tipo: 'Ir para', titulo: 'Desafio relâmpago', sub: 'Treinar', to: '/treinar/relampago', I: Zap },
  { tipo: 'Ir para', titulo: 'Ditado', sub: 'Treinar', to: '/treinar/ditado', I: Zap },
  { tipo: 'Ir para', titulo: 'Corretor de texto', sub: 'Assistente', to: '/assistente/corretor', I: Sparkles },
  { tipo: 'Ir para', titulo: 'Tutor (chat)', sub: 'Assistente', to: '/assistente/tutor', I: Sparkles },
  { tipo: 'Ir para', titulo: 'Gerar exercícios com IA', sub: 'Assistente', to: '/assistente/gerador', I: Sparkles },
  { tipo: 'Ir para', titulo: 'Dúvidas rápidas', sub: 'Consulta', to: '/duvidas', I: HelpCircle },
];
const INDICE: (Item & { chave: string })[] = [
  ...MODULOS.map((m) => ({ tipo: 'Módulo' as const, titulo: m.titulo, sub: m.resumo, to: `/licoes/${m.id}`, I: BookOpen, chave: busca(`${m.titulo} ${m.resumo}`) })),
  ...MODULOS.flatMap((m) => m.teoria.map((t) => ({ tipo: 'Tópico' as const, titulo: t.h, sub: m.titulo, to: `/licoes/${m.id}`, I: FileText, chave: busca(`${t.h} ${stripHtml(t.p)}`) }))),
  ...DUVIDAS.map(([a, b]) => ({ tipo: 'Dúvida' as const, titulo: a, sub: b, to: `/duvidas`, I: HelpCircle, chave: busca(`${a} ${b}`) })),
  ...TELAS.map((t) => ({ ...t, chave: busca(`${t.titulo} ${t.sub}`) })),
];

export function Busca({ aberta, onFechar }: { aberta: boolean; onFechar: () => void }) {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (aberta) { setQ(''); setSel(0); setTimeout(() => ref.current?.focus(), 30); } }, [aberta]);
  const res = useMemo(() => {
    const t = busca(q.trim());
    if (!t) return TELAS.concat(INDICE.filter((i) => i.tipo === 'Módulo').slice(0, 4));
    const titulo = INDICE.filter((i) => busca(i.titulo).includes(t));
    const resto = INDICE.filter((i) => !titulo.includes(i) && i.chave.includes(t));
    return [...titulo, ...resto].slice(0, 12);
  }, [q]);
  const ir = (i: Item) => { onFechar(); nav(i.to); };
  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(res.length - 1, s + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    if (e.key === 'Enter' && res[sel]) ir(res[sel]);
    if (e.key === 'Escape') onFechar();
  };
  return (
    <AnimatePresence>
      {aberta && (
        <motion.div className="fixed inset-0 z-[65] flex items-start justify-center px-3 pt-[8vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onFechar} />
          <motion.div role="dialog" aria-modal="true" aria-label="Buscar" initial={{ y: -10, scale: .98 }} animate={{ y: 0, scale: 1 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-float">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="size-5 text-text-3" />
              <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={teclas}
                placeholder="Busque regras, módulos, dúvidas…" aria-label="Buscar" className="h-14 flex-1 bg-transparent text-base outline-none" />
              <kbd className="rounded-md border border-border px-1.5 text-[11px] text-text-3">Esc</kbd>
            </div>
            <ul className="max-h-[60vh] overflow-y-auto p-2" role="listbox">
              {res.map((i, k) => (
                <li key={`${i.tipo}-${i.titulo}-${k}`} role="option" aria-selected={k === sel}>
                  <button onMouseEnter={() => setSel(k)} onClick={() => ir(i)}
                    className={cx('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left', k === sel && 'bg-surface-2')}>
                    <i.I className="size-5 shrink-0 text-text-3" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium"><Destaque texto={i.titulo} termo={q} /></span>
                      <span className="block truncate text-xs text-text-3">{i.tipo} · {i.sub}</span>
                    </span>
                    {k === sel && <CornerDownLeft className="size-4 text-text-3" />}
                  </button>
                </li>
              ))}
              {!res.length && <li className="px-3 py-8 text-center text-sm text-text-3">Nada encontrado. Que tal perguntar ao tutor no Assistente?</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

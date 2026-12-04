import { useEffect, useState } from 'react';
import { NavLink, useLocation, useOutlet } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, Dumbbell, Flame, House, Search, Sparkles, UserRound, Zap } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { cx, Botao } from '../../design/ui';
import { useProgresso } from '../../store/progresso';
import { ofensiva } from '../../domain/xp';
import { hoje } from '../../lib/datas';
import { useAvisos } from '../../lib/avisos';
import { Busca } from '../busca/Busca';

const NAV = [
  { to: '/', rotulo: 'Início', Icone: House, fim: true },
  { to: '/licoes', rotulo: 'Lições', Icone: BookOpen },
  { to: '/treinar', rotulo: 'Treinar', Icone: Dumbbell },
  { to: '/assistente', rotulo: 'Assistente', Icone: Sparkles },
  { to: '/perfil', rotulo: 'Perfil', Icone: UserRound },
];

export function Marca() {
  return (
    <span className="flex items-center gap-2">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm font-bold text-on-primary">P</span>
      <span className="text-[17px] font-semibold tracking-tight">Prosa</span>
    </span>
  );
}

export function Pilulas() {
  const dias = useProgresso((s) => s.dias);
  const xp = useProgresso((s) => s.xp);
  const of = ofensiva(dias, hoje());
  return (
    <div className="flex items-center gap-1.5 text-sm font-semibold tabular">
      <span className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 shadow-card" title="Dias seguidos">
        <Flame className={cx('size-4', of ? 'fill-streak text-streak' : 'text-text-3')} />{of}
      </span>
      <span className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 shadow-card" title="XP total">
        <Zap className="size-4 fill-primary text-primary" />{xp}
      </span>
    </div>
  );
}

function Avisos() {
  const avisos = useAvisos((s) => s.avisos);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-8" aria-live="polite">
      <AnimatePresence>
        {avisos.map((a) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}
            className="rounded-xl bg-text px-4 py-2.5 text-sm font-medium text-bg shadow-float">
            {a.icone && <span className="mr-1.5">{a.icone}</span>}{a.texto}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Atualizacao() {
  const { needRefresh: [precisa, setPrecisa], updateServiceWorker } = useRegisterSW();
  if (!precisa) return null;
  return (
    <div className="fixed inset-x-4 bottom-24 z-[55] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-float lg:bottom-6">
      <Sparkles className="size-5 shrink-0 text-primary" />
      <p className="flex-1 text-sm"><b>Nova versão disponível.</b></p>
      <Botao tamanho="sm" variante="ghost" onClick={() => setPrecisa(false)}>Depois</Botao>
      <Botao tamanho="sm" onClick={() => updateServiceWorker(true)}>Atualizar</Botao>
    </div>
  );
}

export function Layout() {
  const [busca, setBusca] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setBusca(true); }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); setBusca(true); }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);

  return (
    <div className="min-h-full lg:flex">
      {/* Barra lateral (computador) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface px-4 py-6 lg:flex">
        <div className="px-2"><Marca /></div>
        <button onClick={() => setBusca(true)} className="mt-6 flex h-10 items-center gap-2 rounded-xl border border-border bg-bg px-3 text-sm text-text-3 hover:text-text">
          <Search className="size-4" /> Buscar
          <kbd className="ml-auto rounded-md border border-border px-1.5 text-[11px]">Ctrl K</kbd>
        </button>
        <nav className="mt-6 flex flex-col gap-1" aria-label="Navegação principal">
          {NAV.map(({ to, rotulo, Icone, fim }) => (
            <NavLink key={to} to={to} end={fim}
              className={({ isActive }) => cx('flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition', isActive ? 'bg-primary-soft text-primary' : 'text-text-2 hover:bg-surface-2')}>
              <Icone className="size-5" />{rotulo}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto px-1"><Pilulas /></div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Topo (celular) */}
        <header className="sticky top-0 z-30 flex items-center justify-between bg-bg/85 px-4 pb-2 pt-safe backdrop-blur-xl lg:hidden">
          <div className="pt-2"><Marca /></div>
          <div className="flex items-center gap-1 pt-2">
            <Pilulas />
            <button aria-label="Buscar" onClick={() => setBusca(true)} className="ml-1 grid size-9 place-items-center rounded-full text-text-2 hover:bg-surface-2"><Search className="size-5" /></button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl px-4 pb-28 pt-2 lg:px-8 lg:pb-12 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.div key={loc.pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .18 }}>
              <TelaCongelada />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Barra inferior (celular) */}
        <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/90 pb-safe backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-md justify-around px-2 pt-1.5">
            {NAV.map(({ to, rotulo, Icone, fim }) => (
              <NavLink key={to} to={to} end={fim}
                className={({ isActive }) => cx('relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium', isActive ? 'text-primary' : 'text-text-3')}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-ativo" className="absolute top-1 h-8 w-14 rounded-full bg-primary-soft" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
                    <Icone className="relative size-5" strokeWidth={isActive ? 2.4 : 2} />
                    <span className="relative">{rotulo}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      <Busca aberta={busca} onFechar={() => setBusca(false)} />
      <Avisos />
      <Atualizacao />
    </div>
  );
}

/** Mantém a tela que está saindo como era durante a animação; sem isso a tela nova
 *  apareceria dentro da antiga e seria montada duas vezes (cancelando pedidos em andamento). */
function TelaCongelada() {
  const tela = useOutlet();
  const [congelada] = useState(tela);
  return congelada;
}

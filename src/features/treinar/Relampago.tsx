import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Timer, X, Zap } from 'lucide-react';
import { MODULOS } from '../../content/modulos';
import type { ExMultipla, ExVerdadeiroFalso } from '../../content/tipos';
import { useProgresso, type ResultadoFim } from '../../store/progresso';
import { embaralha } from '../../lib/texto';
import { efeitos } from '../../lib/efeitos';
import { Barra, Botao, BotaoIcone, Card, Vazio, cx } from '../../design/ui';

type Rapido = ExMultipla | ExVerdadeiroFalso;
const BANCO: Rapido[] = MODULOS.filter((m) => m.nivel !== 'Superior').flatMap((m) => m.exercicios.filter((e): e is Rapido => e.t === 'mc' || e.t === 'vf'));
const DURACAO = 60;

export function Relampago() {
  const recorde = useProgresso((s) => s.recordes.relampago);
  const [jogando, setJogando] = useState(false);
  const [chave, setChave] = useState(0);
  if (jogando) return <Jogo key={chave} denovo={() => setChave((c) => c + 1)} />;
  return (
    <div className="mx-auto max-w-md px-4 pt-16">
      <Vazio icone={<Zap className="size-7" />} titulo="Desafio relâmpago" texto="60 segundos para acertar o máximo que conseguir. Acerto: +5 XP e +2 s no relógio. Erro: −3 s.">
        <p className="mb-5 text-sm text-text-3">Seu recorde: <b className="text-text">{recorde}</b></p>
        <div className="flex justify-center gap-2">
          <Link to="/treinar" className="inline-flex h-11 items-center rounded-xl border border-border px-5 font-semibold">Voltar</Link>
          <Botao onClick={() => setJogando(true)}>Começar</Botao>
        </div>
      </Vazio>
    </div>
  );
}

function Jogo({ denovo }: { denovo: () => void }) {
  const nav = useNavigate();
  const responder = useProgresso((s) => s.responder);
  const concluir = useProgresso((s) => s.concluirSessao);
  const fila = useMemo(() => embaralha(BANCO), []);
  const [i, setI] = useState(0);
  const [tempo, setTempo] = useState(DURACAO);
  const [placar, setPlacar] = useState({ ok: 0, erro: 0 });
  const [marcada, setMarcada] = useState<number | boolean | null>(null);
  const [fim, setFim] = useState<ResultadoFim | null>(null);
  const placarRef = useRef(placar); placarRef.current = placar;
  const q = fila[i % fila.length];
  const ordem = useMemo(() => (q.t === 'mc' ? embaralha(q.o.map((t, k) => ({ t, v: k as number | boolean }))) : [{ t: 'Verdadeiro', v: true }, { t: 'Falso', v: false }]), [q]);

  useEffect(() => {
    if (fim) return;
    const t = setInterval(() => setTempo((x) => Math.max(0, x - 0.1)), 100);
    return () => clearInterval(t);
  }, [fim]);
  useEffect(() => {
    if (tempo > 0 || fim) return;
    const { ok } = placarRef.current;
    efeitos.fim();
    setFim(concluir({ xp: ok * 5, pct: 0, recorde: { tipo: 'relampago', valor: ok } }));
  }, [tempo, fim, concluir]);

  const escolher = (v: number | boolean) => {
    if (marcada !== null || fim) return;
    const certo = v === q.a;
    setMarcada(v);
    responder(q, certo);
    if (certo) { efeitos.certo(); setPlacar((p) => ({ ...p, ok: p.ok + 1 })); setTempo((t) => t + 2); }
    else { efeitos.erro(); setPlacar((p) => ({ ...p, erro: p.erro + 1 })); setTempo((t) => Math.max(0, t - 3)); }
    setTimeout(() => { setMarcada(null); setI((x) => x + 1); }, certo ? 300 : 1000);
  };

  if (fim) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 text-center">
        <Timer className="mx-auto size-10 text-primary" />
        <p className="mt-3 text-sm text-text-3">Fim do tempo!</p>
        <p className="text-6xl font-semibold tabular">{placar.ok}</p>
        <p className="text-text-2">{fim.recordeNovo ? '🏅 Novo recorde!' : 'acertos'}</p>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[['Acertos', placar.ok], ['Erros', placar.erro], ['XP', `+${placar.ok * 5}`]].map(([r, v]) => (
            <Card key={r} className="p-3"><p className="text-xl font-semibold tabular">{v}</p><p className="text-xs uppercase text-text-3">{r}</p></Card>
          ))}
        </div>
        <div className="mt-6 grid gap-2">
          <Botao tamanho="lg" onClick={denovo}>Jogar de novo</Botao>
          <Botao tamanho="lg" variante="secondary" onClick={() => nav('/treinar')}>Voltar</Botao>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pt-safe">
      <div className="flex items-center gap-3 py-3">
        <BotaoIcone aria-label="Sair" onClick={() => nav('/treinar')}><X className="size-5" /></BotaoIcone>
        <Barra valor={(tempo / DURACAO) * 100} cor={tempo < 10 ? 'var(--danger)' : 'var(--warning)'} altura={10} className="flex-1" />
        <span className="w-12 text-right font-semibold tabular">{Math.ceil(tempo)}s</span>
        <span className="rounded-full bg-success-soft px-2.5 py-1 text-sm font-semibold text-success tabular">✔ {placar.ok}</span>
      </div>
      <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="pt-6">
        <h1 className="mb-6 text-xl font-semibold leading-snug">{q.q}</h1>
        <div className={cx('grid gap-2.5', q.t === 'vf' && 'grid-cols-2')}>
          {ordem.map((o) => {
            const certa = marcada !== null && o.v === q.a;
            const errada = marcada === o.v && o.v !== q.a;
            return (
              <button key={String(o.v)} onClick={() => escolher(o.v)}
                className={cx('rounded-2xl border-2 bg-surface px-4 py-3.5 text-left font-medium transition active:scale-[.99]', certa ? 'border-success bg-success-soft' : errada ? 'border-danger bg-danger-soft' : 'border-border')}>
                {o.t}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

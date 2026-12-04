import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { Exercicio } from '../../content/tipos';
import { respostaCerta } from '../../domain/correcao';
import type { ResultadoFim } from '../../store/progresso';
import { Card, Html, TituloSecao } from '../../design/ui';
import type { ResumoSessao } from './Sessao';

function confete() {
  const c = document.createElement('div');
  c.className = 'pointer-events-none fixed inset-0 z-[80] overflow-hidden';
  const cores = ['#2743C9', '#F97316', '#0E8A5F', '#D92D20', '#8098FF', '#FDB022'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    const dur = 1.4 + Math.random();
    p.style.cssText = `position:absolute;top:-12px;left:${Math.random() * 100}vw;width:8px;height:14px;border-radius:2px;background:${cores[i % cores.length]};transform:rotate(${Math.random() * 360}deg);transition:transform ${dur}s ease-in, top ${dur}s ease-in, opacity ${dur}s;`;
    c.appendChild(p);
    requestAnimationFrame(() => requestAnimationFrame(() => { p.style.top = '105vh'; p.style.transform = `rotate(${720 + Math.random() * 360}deg)`; p.style.opacity = '.7'; }));
  }
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 2800);
}

export function TelaResultado({ titulo, resumo, r, melhorCombo, erradas, voltar, extra }: {
  titulo: string; resumo: ResumoSessao; r: ResultadoFim; melhorCombo: number; erradas: Exercicio[]; voltar: string; extra?: ReactNode;
}) {
  const { pct, acertos, total, xp } = resumo;
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && (pct >= 80 || r.bateuMeta || r.novas.length)) confete();
  }, [pct, r]);
  const emoji = pct === 100 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '💪' : '📚';
  const msg = pct === 100 ? 'Sessão perfeita!' : pct >= 70 ? 'Ótimo trabalho!' : pct >= 50 ? 'Bom caminho — revise os pontos abaixo.' : 'Releia a teoria e tente de novo: é assim que se aprende.';

  return (
    <div className="mx-auto max-w-2xl px-4 pb-10 pt-safe">
      <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} className="pt-10 text-center">
        <p className="text-sm text-text-3">{titulo}</p>
        <div className="mt-3 text-5xl">{emoji}</div>
        <p className="mt-3 text-6xl font-semibold tracking-tight tabular">{pct}%</p>
        <p className="mt-2 text-text-2">{msg}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm font-semibold">
          {r.bateuMeta && <span className="rounded-full bg-success-soft px-3 py-1 text-success">🎯 Meta diária cumprida</span>}
          {r.concluiuModulo && <span className="rounded-full bg-success-soft px-3 py-1 text-success">✅ Módulo concluído</span>}
          {r.recordeNovo && <span className="rounded-full bg-warning-soft px-3 py-1 text-warning">🏅 Novo recorde</span>}
        </div>
      </motion.div>

      <div className="mt-8 grid grid-cols-3 gap-3">
        {[['Acertos', `${acertos}/${total}`], ['XP', `+${xp}`], ['Sequência', String(melhorCombo)]].map(([r1, v], i) => (
          <motion.div key={r1} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .08 }}>
            <Card className="p-4 text-center">
              <p className="text-2xl font-semibold tabular">{v}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-3">{r1}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {r.novas.length > 0 && (
        <>
          <TituloSecao>Conquista desbloqueada</TituloSecao>
          <div className="grid gap-2">
            {r.novas.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .3 + i * .1, type: 'spring' }}>
                <Card className="flex items-center gap-3 p-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-warning-soft text-2xl">{c.icone}</span>
                  <div><p className="font-semibold">{c.nome}</p><p className="text-sm text-text-3">{c.desc}</p></div>
                </Card>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {extra}

      {erradas.length > 0 && (
        <>
          <TituloSecao>Para revisar</TituloSecao>
          <div className="grid gap-2">
            {erradas.map((e) => (
              <Card key={e.id} className="p-4">
                <p className="font-medium">{e.t === 'dit' ? `Ditado: ${e.palavra}` : e.t === 'erro' ? e.frase.join(' ') : e.q}</p>
                <p className="mt-1 text-sm text-success">✔ {respostaCerta(e)}</p>
                <Html html={e.e} className="mt-1 text-sm text-text-3" />
              </Card>
            ))}
          </div>
          <p className="mt-3 text-center text-sm text-text-3">Essas questões voltam na sua <b>revisão</b> nos próximos dias.</p>
        </>
      )}

      <Link to={voltar} className="mt-8 flex h-13 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary transition hover:bg-primary-hover">Continuar</Link>
    </div>
  );
}

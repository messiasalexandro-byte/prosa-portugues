import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles, Volume2, Dumbbell } from 'lucide-react';
import { Botao, BotaoIcone, Card, Html, Selo, cx } from '../../design/ui';
import { MODULOS } from '../../content/modulos';
import { useProgresso } from '../../store/progresso';
import { maestria, minutosEstimados } from '../../domain/maestria';
import { falar } from '../../lib/voz';
import { stripHtml } from '../../lib/texto';
import { avisar } from '../../lib/avisos';

export function Licao() {
  const { id } = useParams();
  const nav = useNavigate();
  const m = MODULOS.find((x) => x.id === id);
  const s = useProgresso();
  const marcarTeoria = useProgresso((x) => x.marcarTeoria);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  useEffect(() => { if (m) marcarTeoria(m.id); }, [m, marcarTeoria]);
  if (!m) return <p>Módulo não encontrado. <Link to="/licoes" className="text-primary">Voltar</Link></p>;

  const t = m.teoria[i];
  const ultimo = i === m.teoria.length - 1;
  const ir = (n: number) => { if (n < 0 || n >= m.teoria.length) return; setDir(n > i ? 1 : -1); setI(n); };
  const melhor = s.modulos[m.id]?.melhor ?? 0;

  return (
    <div>
      <div className="mb-4 mt-1 flex items-center gap-2">
        <BotaoIcone aria-label="Voltar para Lições" onClick={() => nav('/licoes')}><ArrowLeft className="size-5" /></BotaoIcone>
        <span className="text-sm text-text-3">{m.area ? `Superior · ${m.area}` : m.nivel} · {minutosEstimados(m)} min</span>
      </div>
      <div className="flex items-center gap-4">
        <Selo cor={m.cor} tamanho={52}>{m.icone}</Selo>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{m.titulo}</h1>
          <p className="text-sm text-text-2">{maestria(m, s)}% de domínio{melhor ? ` · melhor prática ${melhor}%` : ''}</p>
        </div>
      </div>

      {/* Indicador de tópicos */}
      <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Tópicos">
        {m.teoria.map((tp, k) => (
          <button key={k} role="tab" aria-selected={k === i} aria-label={`Tópico ${k + 1}: ${tp.h}`} onClick={() => ir(k)}
            className={cx('h-1.5 flex-1 rounded-full transition', k <= i ? 'bg-primary' : 'bg-surface-2')} />
        ))}
      </div>

      {/* Cartão de teoria (arraste para os lados) */}
      <div className="relative mt-4 min-h-[300px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={i} custom={dir}
            initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: .22 }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
            onDragEnd={(_, info) => { if (info.offset.x < -60) ir(i + 1); else if (info.offset.x > 60) ir(i - 1); }}>
            <Card className="cursor-grab p-6 active:cursor-grabbing">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">Tópico {i + 1} de {m.teoria.length}</p>
                  <h2 className="mt-1 text-xl font-semibold">{t.h}</h2>
                </div>
                <BotaoIcone aria-label="Ouvir este tópico" className="bg-primary-soft text-primary"
                  onClick={() => { if (!falar(`${t.h}. ${stripHtml(t.p).replace(/[✔✘]/g, '')}`)) avisar('Seu navegador não tem leitura em voz alta.'); }}>
                  <Volume2 className="size-5" />
                </BotaoIcone>
              </div>
              <Html html={t.p} className="mt-4 leading-relaxed text-text-2" />
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Botao variante="secondary" onClick={() => ir(i - 1)} disabled={i === 0}><ChevronLeft className="size-4" />Anterior</Botao>
        {ultimo ? (
          <Botao variante="success" onClick={() => nav(`/pratica/${m.id}`)}><Dumbbell className="size-4" />Praticar</Botao>
        ) : (
          <Botao onClick={() => ir(i + 1)}>Próximo<ChevronRight className="size-4" /></Botao>
        )}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link to={`/pratica/${m.id}`}>
          <Card className="flex items-center gap-3 p-4 transition hover:border-primary/40">
            <span className="grid size-10 place-items-center rounded-xl bg-success-soft text-success"><Dumbbell className="size-5" /></span>
            <div><p className="font-semibold">Ir direto para a prática</p><p className="text-sm text-text-3">10 questões variadas</p></div>
          </Card>
        </Link>
        <Link to={`/assistente/tutor?tema=${encodeURIComponent(m.titulo + ' — ' + t.h)}`}>
          <Card className="flex items-center gap-3 p-4 transition hover:border-primary/40">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><Sparkles className="size-5" /></span>
            <div><p className="font-semibold">Pergunte à IA sobre isto</p><p className="text-sm text-text-3">Tire dúvidas sobre "{t.h}"</p></div>
          </Card>
        </Link>
      </div>
    </div>
  );
}

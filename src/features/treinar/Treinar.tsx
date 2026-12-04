import { Link } from 'react-router';
import { ChevronRight, ClipboardCheck, Headphones, RotateCcw, Shuffle, Zap } from 'lucide-react';
import { Card, TituloSecao } from '../../design/ui';
import { useProgresso } from '../../store/progresso';
import { pendentes } from '../../domain/srs';
import { hoje } from '../../lib/datas';

export function Treinar() {
  const s = useProgresso();
  const pend = pendentes(s.revisao, hoje()).length;
  const agendadas = Object.keys(s.revisao).length;
  const modos = [
    { to: '/treinar/revisao', I: RotateCcw, cor: 'var(--danger)', t: 'Revisar meus erros', d: pend ? `${pend} para hoje · ${agendadas} agendadas` : `Nada para hoje · ${agendadas} agendadas`, destaque: pend > 0 },
    { to: '/treinar/misturado', I: Shuffle, cor: 'var(--success)', t: 'Treino adaptativo', d: '10 questões, com mais peso nos seus temas fracos' },
    { to: '/treinar/simulado', I: ClipboardCheck, cor: 'var(--primary)', t: 'Simulado', d: `20 questões de todos os temas · recorde ${s.recordes.simulado}%` },
    { to: '/treinar/relampago', I: Zap, cor: 'var(--warning)', t: 'Desafio relâmpago', d: `60 segundos · recorde ${s.recordes.relampago}` },
    { to: '/treinar/ditado', I: Headphones, cor: '#7C4DFF', t: 'Ditado', d: `Ouça e escreva · recorde ${s.recordes.ditado}/10` },
  ];
  return (
    <div>
      <header className="mb-5 mt-2">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">Treinar</h1>
        <p className="mt-1 text-sm text-text-2">Todos os modos dão XP e alimentam sua revisão.</p>
      </header>
      <div className="grid gap-3">
        {modos.map(({ to, I, cor, t, d, destaque }) => (
          <Link key={to} to={to}>
            <Card className="flex items-center gap-4 p-4 transition hover:border-primary/40 active:scale-[.99]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl" style={{ background: `color-mix(in srgb, ${cor} 14%, transparent)`, color: cor }}><I className="size-6" /></span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-semibold">{t}{destaque && <span className="size-2 rounded-full bg-danger" aria-label="pendente" />}</p>
                <p className="text-sm text-text-3">{d}</p>
              </div>
              <ChevronRight className="size-5 text-text-3" />
            </Card>
          </Link>
        ))}
      </div>
      <TituloSecao>Como funciona a revisão</TituloSecao>
      <Card className="p-5 text-sm leading-relaxed text-text-2">
        Cada questão que você erra volta amanhã. Acertou? O intervalo cresce (1 dia → 3 dias → semanas), ajustado à dificuldade que você teve. Quando passar de um mês, a questão sai da lista: está dominada. É a <b className="text-text">repetição espaçada</b>, a forma mais eficiente de fixar o que se aprende.
      </Card>
    </div>
  );
}

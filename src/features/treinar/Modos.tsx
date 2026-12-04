import { useState } from 'react';
import { Link } from 'react-router';
import { CheckCheck, VolumeX } from 'lucide-react';
import { MODULOS } from '../../content/modulos';
import { DITADO } from '../../content/ditado';
import type { Exercicio } from '../../content/tipos';
import { maestria } from '../../domain/maestria';
import { selecionarAdaptativo, selecionarSimulado, type ExComModulo } from '../../domain/selecao';
import { pendentes } from '../../domain/srs';
import { useProgresso } from '../../store/progresso';
import { hoje } from '../../lib/datas';
import { embaralha } from '../../lib/texto';
import { temVoz } from '../../lib/voz';
import { Barra, Card, TituloSecao, Vazio } from '../../design/ui';
import { Sessao } from '../exercicio/Sessao';

const TITULO_MOD = Object.fromEntries(MODULOS.map((m) => [m.id, m.titulo]));
const POR_ID: Record<string, ExComModulo> = Object.fromEntries(MODULOS.flatMap((m) => m.exercicios.map((e) => [e.id, { ...e, modulo: m.id }])));
const rotuloModulo = (ex: Exercicio) => TITULO_MOD[(ex as ExComModulo).modulo];

export function Revisao() {
  const s = useProgresso();
  const [itens] = useState(() => embaralha(pendentes(s.revisao, hoje())).map((id) => POR_ID[id] ?? s.exerciciosIA[id]).filter(Boolean).slice(0, 12) as Exercicio[]);
  if (!itens.length) {
    const agendadas = Object.keys(s.revisao).length;
    return (
      <div className="mx-auto max-w-md pt-16">
        <Vazio icone={<CheckCheck className="size-7" />} titulo="Tudo em dia!" texto={agendadas ? `Nenhuma revisão para hoje. ${agendadas} ${agendadas === 1 ? 'questão está agendada' : 'questões estão agendadas'} para os próximos dias.` : 'Erre sem medo nas lições: os erros viram revisão aqui.'}>
          <Link to="/treinar" className="inline-flex h-11 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">Voltar</Link>
        </Vazio>
      </div>
    );
  }
  return <Sessao titulo="Revisão" itens={itens} voltar="/treinar" xpPorAcerto={12} rotulo={rotuloModulo} />;
}

/** O nível Superior só entra nos treinos gerais depois que a pessoa começa algum módulo dele. */
const doTreino = (s: { modulos: Record<string, unknown> }) => MODULOS.filter((m) => m.nivel !== 'Superior' || s.modulos[m.id]);

export function Misturado() {
  const s = useProgresso();
  const [itens] = useState(() => selecionarAdaptativo(doTreino(s), (m) => maestria(m, s), 10));
  return <Sessao titulo="Treino adaptativo" itens={itens} voltar="/treinar" rotulo={rotuloModulo} />;
}

export function Simulado() {
  const s = useProgresso();
  const [itens] = useState(() => selecionarSimulado(doTreino(s), 20));
  return (
    <Sessao titulo="Simulado" itens={itens} voltar="/treinar" rotulo={rotuloModulo}
      aoFim={({ pct }) => ({ recorde: { tipo: 'simulado', valor: pct } })}
      extraResultado={(resps) => {
        const porMod: Record<string, { ok: number; tot: number }> = {};
        for (const r of resps) {
          const id = (r.ex as ExComModulo).modulo;
          porMod[id] ??= { ok: 0, tot: 0 };
          porMod[id].tot++; if (r.certo) porMod[id].ok++;
        }
        const linhas = Object.entries(porMod).map(([id, p]) => ({ id, pct: Math.round((p.ok / p.tot) * 100), ...p })).sort((a, b) => a.pct - b.pct);
        return (
          <>
            <TituloSecao>Desempenho por tema</TituloSecao>
            <Card className="divide-y divide-border">
              {linhas.map((l) => (
                <Link key={l.id} to={`/licoes/${l.id}`} className="grid grid-cols-[1fr_6rem_3.5rem] items-center gap-3 px-4 py-3 text-sm hover:bg-surface-2">
                  <span className="truncate">{TITULO_MOD[l.id]}</span>
                  <Barra valor={l.pct} cor={l.pct >= 70 ? 'var(--success)' : l.pct >= 50 ? 'var(--warning)' : 'var(--danger)'} />
                  <span className="text-right font-semibold tabular">{l.ok}/{l.tot}</span>
                </Link>
              ))}
            </Card>
            <p className="mt-2 text-center text-xs text-text-3">Toque num tema para revisar a teoria.</p>
          </>
        );
      }} />
  );
}

export function Ditado() {
  const [itens] = useState<Exercicio[]>(() => embaralha(DITADO).slice(0, 10).map((w, i) => ({ id: `dit-${i}-${w.p}`, t: 'dit', q: '', palavra: w.p, dica: w.d, e: `Grafia correta: <b>${w.p}</b>.` })));
  if (!temVoz()) {
    return (
      <div className="mx-auto max-w-md pt-16">
        <Vazio icone={<VolumeX className="size-7" />} titulo="Sem voz neste navegador" texto="O ditado usa a leitura em voz alta do aparelho. Tente pelo Chrome, Edge ou Safari.">
          <Link to="/treinar" className="inline-flex h-11 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">Voltar</Link>
        </Vazio>
      </div>
    );
  }
  return <Sessao titulo="Ditado" itens={itens} voltar="/treinar" contaNaRevisao={false} aoFim={({ acertos }) => ({ recorde: { tipo: 'ditado', valor: acertos } })} />;
}

import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, ArrowDownRight, Flame, Lightbulb, RotateCcw, Target, Zap } from 'lucide-react';
import { Anel, Card, Selo, TituloSecao, cx } from '../../design/ui';
import { useProgresso } from '../../store/progresso';
import { MODULOS } from '../../content/modulos';
import { DUVIDAS } from '../../content/duvidas';
import { hoje } from '../../lib/datas';
import { ofensiva, precisaoJanela, xpSemana } from '../../domain/xp';
import { concluido, maestria } from '../../domain/maestria';
import { pendentes } from '../../domain/srs';
import { BarrasHorizontais, MapaAtividade } from './Graficos';

function Variacao({ atual, anterior, sufixo = '' }: { atual: number; anterior: number; sufixo?: string }) {
  if (!anterior && !atual) return <span className="text-xs text-text-3">—</span>;
  const d = atual - anterior;
  const Icone = d >= 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cx('inline-flex items-center text-xs font-semibold', d >= 0 ? 'text-success' : 'text-danger')}>
      <Icone className="size-3.5" />{d >= 0 ? '+' : ''}{d}{sufixo} <span className="ml-1 hidden font-normal text-text-3 sm:inline">vs. semana anterior</span>
    </span>
  );
}

export function Inicio() {
  const s = useProgresso();
  const h = hoje();
  const of = ofensiva(s.dias, h);
  const xpHoje = s.dias[h] ?? 0;
  const pctMeta = Math.min(100, Math.round((xpHoje / s.meta) * 100));
  const semana = xpSemana(s.dias, h); const semanaAnt = xpSemana(s.dias, h, 1);
  const prec = precisaoJanela(s.hist, h, 7); const precAnt = precisaoJanela(s.hist, h, 7, 7);
  const pend = pendentes(s.revisao, h).length;
  const emAndamento = MODULOS.find((m) => (s.modulos[m.id]?.vezes || s.modulos[m.id]?.teoria) && !concluido(m, s));
  const proximo = emAndamento ?? MODULOS.find((m) => !concluido(m, s)) ?? MODULOS[0];
  const dominio = MODULOS.map((m) => ({ m, v: maestria(m, s) }));
  const praticados = dominio.filter((d) => s.modulos[d.m.id]?.vezes).sort((a, b) => b.v - a.v);
  const [par, expl] = DUVIDAS[Math.floor(Date.now() / 864e5) % DUVIDAS.length];
  const hora = new Date().getHours();
  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div>
      <header className="mb-5 mt-2">
        <p className="text-sm text-text-3">{saudacao}{s.nome ? `, ${s.nome}` : ''}</p>
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          {pctMeta >= 100 ? 'Meta de hoje cumprida 🎉' : xpHoje ? 'Falta pouco para a meta' : 'Vamos praticar hoje?'}
        </h1>
      </header>

      {/* Meta + próxima ação */}
      <Card className="p-5">
        <div className="flex items-center gap-5">
          <Anel valor={pctMeta} tamanho={92} espessura={9}>
            <div><div className="text-xl font-semibold tabular">{xpHoje}</div><div className="text-[11px] text-text-3">de {s.meta} XP</div></div>
          </Anel>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-3">Próxima ação</p>
            {pend ? (
              <>
                <p className="mt-1 font-semibold">Revisar {pend} {pend === 1 ? 'questão' : 'questões'}</p>
                <p className="text-sm text-text-2">Fixe o que você errou antes de esquecer.</p>
              </>
            ) : (
              <>
                <p className="mt-1 truncate font-semibold">{proximo.titulo}</p>
                <p className="text-sm text-text-2">{emAndamento ? 'Continue de onde parou.' : 'Próximo módulo da trilha.'}</p>
              </>
            )}
            <Link to={pend ? '/treinar/revisao' : `/licoes/${proximo.id}`}
              className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary transition hover:bg-primary-hover">
              {pend ? <RotateCcw className="size-4" /> : <ArrowRight className="size-4" />}{pend ? 'Revisar agora' : 'Continuar'}
            </Link>
          </div>
        </div>
      </Card>

      {/* Indicadores */}
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        <Card className="p-3 sm:p-4">
          <p className="flex items-center gap-1.5 text-xs text-text-2 sm:text-sm"><Flame className="size-4 text-streak" />Ofensiva</p>
          <p className="mt-1 text-2xl font-semibold tabular">{of} <span className="text-sm font-normal text-text-3">{of === 1 ? 'dia' : 'dias'}</span></p>
          <p className="text-xs text-text-3">{xpHoje ? 'Hoje contou ✓' : of ? 'Pratique hoje' : 'Comece hoje'}</p>
        </Card>
        <Card className="p-3 sm:p-4">
          <p className="flex items-center gap-1.5 text-xs text-text-2 sm:text-sm"><Zap className="size-4 text-primary" />XP<span className="hidden sm:inline">na semana</span><span className="sm:hidden">semana</span></p>
          <p className="mt-1 text-2xl font-semibold tabular">{semana}</p>
          <Variacao atual={semana} anterior={semanaAnt} />
        </Card>
        <Card className="p-3 sm:p-4">
          <p className="flex items-center gap-1.5 text-xs text-text-2 sm:text-sm"><Target className="size-4 text-success" />Precisão<span className="hidden sm:inline">(7 dias)</span></p>
          <p className="mt-1 text-2xl font-semibold tabular">{prec ?? '—'}{prec !== null && <span className="text-base">%</span>}</p>
          {prec !== null && precAnt !== null ? <Variacao atual={prec} anterior={precAnt} sufixo=" p.p." /> : <p className="text-xs text-text-3">Sem dados</p>}
        </Card>
      </div>

      <TituloSecao>Atividade · 12 semanas</TituloSecao>
      <Card className="p-5"><MapaAtividade dias={s.dias} hojeK={h} meta={s.meta} /></Card>

      <TituloSecao acao={<Link to="/licoes" className="text-sm font-semibold text-primary">Ver trilha</Link>}>Domínio por tema</TituloSecao>
      <Card className="p-5">
        {praticados.length ? (
          <BarrasHorizontais itens={praticados.slice(0, 6).map((d) => ({ rotulo: d.m.titulo, valor: d.v }))} />
        ) : (
          <div className="flex items-center gap-4">
            <Selo cor="var(--primary)">{proximo.icone}</Selo>
            <p className="text-sm text-text-2">Pratique um módulo e seu domínio por tema aparece aqui.</p>
          </div>
        )}
      </Card>

      <TituloSecao>Dúvida do dia</TituloSecao>
      <Card className="p-5">
        <div className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-warning-soft text-warning"><Lightbulb className="size-5" /></span>
          <div><p className="font-semibold">{par}</p><p className="mt-1 text-sm text-text-2">{expl}</p></div>
        </div>
      </Card>
    </div>
  );
}

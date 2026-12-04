import { useState } from 'react';
import { Link } from 'react-router';
import { Check, Clock, Star } from 'lucide-react';
import { Barra, Card, Segmentado, Selo, TituloSecao, cx } from '../../design/ui';
import { MODULOS } from '../../content/modulos';
import type { Nivel } from '../../content/tipos';
import { useProgresso } from '../../store/progresso';
import { concluido, estrelas, maestria, minutosEstimados } from '../../domain/maestria';

type Filtro = 'todos' | 'andamento' | 'concluidos' | 'novos';
const NIVEIS: Nivel[] = ['Básico', 'Intermediário', 'Avançado'];

export function Trilha() {
  const s = useProgresso();
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const status = (id: string) => {
    const m = MODULOS.find((x) => x.id === id)!;
    if (concluido(m, s)) return 'concluidos';
    return s.modulos[id]?.vezes || s.modulos[id]?.teoria ? 'andamento' : 'novos';
  };
  const lista = MODULOS.filter((m) => filtro === 'todos' || status(m.id) === filtro);
  const nConc = MODULOS.filter((m) => concluido(m, s)).length;

  return (
    <div>
      <header className="mb-4 mt-2">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">Lições</h1>
        <p className="mt-1 text-sm text-text-2">{nConc} de {MODULOS.length} módulos concluídos</p>
        <Barra valor={(nConc / MODULOS.length) * 100} cor="var(--success)" className="mt-3" />
      </header>
      <div className="-mx-4 overflow-x-auto px-4 pb-1">
        <Segmentado rotulo="Filtrar módulos" valor={filtro} onChange={setFiltro}
          opcoes={[{ v: 'todos', r: 'Todos' }, { v: 'andamento', r: 'Em andamento' }, { v: 'concluidos', r: 'Concluídos' }, { v: 'novos', r: 'Não iniciados' }]} />
      </div>

      {NIVEIS.map((n) => {
        const mods = lista.filter((m) => m.nivel === n);
        if (!mods.length) return null;
        return (
          <section key={n}>
            <TituloSecao>{n}</TituloSecao>
            <div className="grid gap-3 sm:grid-cols-2">
              {mods.map((m) => {
                const mae = maestria(m, s);
                const est = estrelas(s.modulos[m.id]?.melhor ?? 0);
                const ok = concluido(m, s);
                return (
                  <Link key={m.id} to={`/licoes/${m.id}`} className="group">
                    <Card className="flex h-full flex-col p-4 transition group-hover:border-primary/40 group-active:scale-[.99]">
                      <div className="flex items-start gap-3">
                        <Selo cor={m.cor}>{m.icone}</Selo>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold leading-tight">{m.titulo}</h3>
                          <p className="mt-1 line-clamp-2 text-sm text-text-2">{m.resumo}</p>
                        </div>
                        {ok && <span className="grid size-6 shrink-0 place-items-center rounded-full bg-success text-white dark:text-bg" aria-label="Concluído"><Check className="size-4" strokeWidth={3} /></span>}
                      </div>
                      <div className="mt-auto pt-4">
                        <div className="mb-1.5 flex items-center justify-between text-xs text-text-3">
                          <span className="flex items-center gap-1"><Clock className="size-3.5" />{minutosEstimados(m)} min · {m.exercicios.length} exercícios</span>
                          <span className="flex" aria-label={`${est} de 3 estrelas`}>
                            {[0, 1, 2].map((i) => <Star key={i} className={cx('size-3.5', i < est ? 'fill-streak text-streak' : 'text-border')} />)}
                          </span>
                        </div>
                        <Barra valor={mae} cor={m.cor} />
                        <p className="mt-1 text-right text-xs font-semibold tabular text-text-2">{mae}% de domínio</p>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

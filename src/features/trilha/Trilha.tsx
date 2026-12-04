import { useState } from 'react';
import { Link } from 'react-router';
import { Check, Clock, GraduationCap, Star } from 'lucide-react';
import { Barra, Card, Segmentado, Selo, TituloSecao, cx } from '../../design/ui';
import { MODULOS } from '../../content/modulos';
import { AREAS, NIVEIS, type Modulo, type Nivel } from '../../content/tipos';
import { useProgresso } from '../../store/progresso';
import { concluido, estrelas, maestria, minutosEstimados } from '../../domain/maestria';

type Filtro = 'todos' | 'andamento' | 'concluidos' | 'novos';

export function Trilha() {
  const s = useProgresso();
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [nivel, setNivel] = useState<Nivel | 'todos'>('todos');
  const status = (id: string) => {
    const m = MODULOS.find((x) => x.id === id)!;
    if (concluido(m, s)) return 'concluidos';
    return s.modulos[id]?.vezes || s.modulos[id]?.teoria ? 'andamento' : 'novos';
  };
  const lista = MODULOS.filter((m) => (filtro === 'todos' || status(m.id) === filtro) && (nivel === 'todos' || m.nivel === nivel));
  const nConc = MODULOS.filter((m) => concluido(m, s)).length;

  return (
    <div>
      <header className="mb-4 mt-2">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">Lições</h1>
        <p className="mt-1 text-sm text-text-2">{nConc} de {MODULOS.length} módulos concluídos</p>
        <Barra valor={(nConc / MODULOS.length) * 100} cor="var(--success)" className="mt-3" />
      </header>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Filtrar por nível">
        {(['todos', ...NIVEIS] as const).map((n) => (
          <button key={n} onClick={() => setNivel(n)} aria-pressed={nivel === n}
            className={cx('flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition',
              nivel === n ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface text-text-2 hover:bg-surface-2')}>
            {n === 'Superior' && <GraduationCap className="size-4" />}{n === 'todos' ? 'Todos os níveis' : n}
          </button>
        ))}
      </div>
      <div className="-mx-4 overflow-x-auto px-4 pb-1">
        <Segmentado rotulo="Filtrar módulos" valor={filtro} onChange={setFiltro}
          opcoes={[{ v: 'todos', r: 'Todos' }, { v: 'andamento', r: 'Fazendo' }, { v: 'concluidos', r: 'Concluídos' }, { v: 'novos', r: 'Novos' }]} />
      </div>

      {NIVEIS.map((n) => {
        const mods = lista.filter((m) => m.nivel === n);
        if (!mods.length) return null;
        if (n !== 'Superior') return (
          <section key={n}>
            <TituloSecao>{n}</TituloSecao>
            {grade(mods)}
          </section>
        );
        return (
          <section key={n}>
            <TituloSecao>Superior · conteúdo de faculdade</TituloSecao>
            <Card className="mb-1 flex items-start gap-3 bg-primary-soft p-4">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm text-text-2">Escrita acadêmica (ABNT, resenha, artigo), gramática de nível superior, linguística e literatura — para quem faz faculdade, Letras ou se prepara para concursos.</p>
            </Card>
            {AREAS.map((a) => {
              const daArea = mods.filter((m) => m.area === a);
              return daArea.length ? (
                <div key={a}>
                  <h3 className="mb-2 mt-5 text-sm font-semibold text-text-2">{a}</h3>
                  {grade(daArea)}
                </div>
              ) : null;
            })}
          </section>
        );
      })}
      {!lista.length && <p className="py-10 text-center text-sm text-text-3">Nenhum módulo com esse filtro.</p>}
    </div>
  );

  function grade(mods: Modulo[]) {
    return (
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
    );
  }
}

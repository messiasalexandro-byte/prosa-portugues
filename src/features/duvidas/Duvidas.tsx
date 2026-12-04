import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DUVIDAS } from '../../content/duvidas';
import { busca } from '../../lib/texto';
import { Card, Vazio } from '../../design/ui';

export function Destaque({ texto, termo }: { texto: string; termo: string }) {
  const t = busca(termo.trim());
  if (!t) return <>{texto}</>;
  const i = busca(texto).indexOf(t);
  if (i < 0) return <>{texto}</>;
  return <>{texto.slice(0, i)}<mark className="rounded bg-warning-soft text-inherit">{texto.slice(i, i + t.length)}</mark>{texto.slice(i + t.length)}</>;
}

export function Duvidas() {
  const [q, setQ] = useState('');
  const achados = useMemo(() => { const t = busca(q.trim()); return DUVIDAS.filter(([a, b]) => !t || busca(`${a} ${b}`).includes(t)); }, [q]);
  return (
    <div>
      <header className="mb-4 mt-2">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">Dúvidas rápidas</h1>
        <p className="mt-1 text-sm text-text-2">{DUVIDAS.length} pares de palavras que confundem, explicados em uma linha.</p>
      </header>
      <div className="sticky top-14 z-10 -mx-4 bg-bg/90 px-4 py-2 backdrop-blur lg:top-0">
        <label className="flex h-12 items-center gap-2 rounded-xl border border-border bg-surface px-4 focus-within:border-primary">
          <Search className="size-5 text-text-3" />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Busque: mal, onde, porque, há…" aria-label="Buscar dúvida" className="h-full flex-1 bg-transparent outline-none" />
        </label>
      </div>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {achados.map(([a, b]) => (
          <Card key={a} className="p-4">
            <p className="font-semibold"><Destaque texto={a} termo={q} /></p>
            <p className="mt-1 text-sm text-text-2"><Destaque texto={b} termo={q} /></p>
          </Card>
        ))}
      </div>
      {!achados.length && <Vazio icone={<Search className="size-7" />} titulo="Nada encontrado" texto={`Nenhuma dúvida com "${q}". Tente a busca geral (Ctrl K) ou pergunte ao tutor no Assistente.`} />}
    </div>
  );
}

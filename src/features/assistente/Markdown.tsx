/* Markdown mínimo e seguro (sem HTML): parágrafos, títulos, listas, **negrito**, *itálico* e `código`. */
import type { ReactNode } from 'react';

function inline(t: string): ReactNode[] {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g);
  return partes.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={i} className="font-semibold text-text">{p.slice(2, -2)}</strong>;
    if (p.startsWith('`') && p.endsWith('`')) return <code key={i} className="rounded bg-surface-2 px-1 py-0.5 text-[.92em]">{p.slice(1, -1)}</code>;
    if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

export function Markdown({ texto }: { texto: string }) {
  const blocos: ReactNode[] = [];
  let lista: { ordenada: boolean; itens: string[] } | null = null;
  const fechaLista = () => {
    if (!lista) return;
    const L = lista.ordenada ? 'ol' : 'ul';
    blocos.push(<L key={blocos.length} className={`${lista.ordenada ? 'list-decimal' : 'list-disc'} my-2 space-y-1 pl-5`}>{lista.itens.map((it, i) => <li key={i}>{inline(it)}</li>)}</L>);
    lista = null;
  };
  for (const linha of texto.split('\n')) {
    const l = linha.trimEnd();
    const ul = /^\s*[-*•]\s+(.*)/.exec(l);
    const ol = /^\s*\d+[.)]\s+(.*)/.exec(l);
    const h = /^#{1,4}\s+(.*)/.exec(l);
    if (ul || ol) {
      const ordenada = !!ol;
      if (lista && lista.ordenada !== ordenada) fechaLista();
      lista ??= { ordenada, itens: [] };
      lista.itens.push((ul ?? ol)![1]);
      continue;
    }
    fechaLista();
    if (!l.trim()) continue;
    if (h) blocos.push(<p key={blocos.length} className="mb-1 mt-3 font-semibold text-text">{inline(h[1])}</p>);
    else if (/^-{3,}$/.test(l.trim())) blocos.push(<hr key={blocos.length} className="my-3 border-border" />);
    else blocos.push(<p key={blocos.length} className="my-2">{inline(l)}</p>);
  }
  fechaLista();
  return <div className="text-[15px] leading-relaxed text-text-2">{blocos}</div>;
}

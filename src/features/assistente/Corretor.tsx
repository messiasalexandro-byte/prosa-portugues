import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Check, CheckCheck, Copy, Loader2, SpellCheck, Square } from 'lucide-react';
import type { Correcao } from '../../ai/corretor';
import { Botao, Card, Etiqueta, TituloSecao, cx } from '../../design/ui';
import { avisar } from '../../lib/avisos';
import { Cabecalho } from './Cabecalho';
import { PrecisaChave } from './Chave';

type Erro = Correcao['erros'][number];
const EXEMPLO = 'Prezados, segue em anexo os documentos solicitados. Fazem dois anos que trabalho nessa empresa e a reunião será as 15h. Gostaria de saber porque o pagamento não foi efetuado, pois houveram muitos problemas.';
const LIMITE = 6000;

/** Divide o texto em trechos normais e trechos com erro (na ordem em que aparecem). */
export function segmentar(texto: string, erros: Erro[]) {
  const marcas: { ini: number; fim: number; k: number }[] = [];
  erros.forEach((e, k) => {
    if (!e.trecho) return;
    let de = 0;
    for (;;) {
      const i = texto.indexOf(e.trecho, de);
      if (i < 0) return;
      if (!marcas.some((m) => i < m.fim && i + e.trecho.length > m.ini)) { marcas.push({ ini: i, fim: i + e.trecho.length, k }); return; }
      de = i + 1;
    }
  });
  marcas.sort((a, b) => a.ini - b.ini);
  const partes: { t: string; k?: number }[] = [];
  let pos = 0;
  for (const m of marcas) {
    if (m.ini > pos) partes.push({ t: texto.slice(pos, m.ini) });
    partes.push({ t: texto.slice(m.ini, m.fim), k: m.k });
    pos = m.fim;
  }
  if (pos < texto.length) partes.push({ t: texto.slice(pos) });
  return partes;
}

function Corretor() {
  const [texto, setTexto] = useState('');
  const [analisado, setAnalisado] = useState('');
  const [res, setRes] = useState<Correcao | null>(null);
  const [aceitos, setAceitos] = useState<Set<number>>(new Set());
  const [sel, setSel] = useState<number | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const ctrl = useRef<AbortController | null>(null);

  const corrigir = async () => {
    ctrl.current = new AbortController();
    setCarregando(true); setErro(''); setRes(null); setAceitos(new Set()); setSel(null);
    try {
      const { corrigirTexto } = await import('../../ai/corretor');
      const r = await corrigirTexto(texto, ctrl.current.signal);
      setAnalisado(texto); setRes(r);
    } catch (e) { setErro(e instanceof Error ? e.message : 'Erro inesperado.'); }
    finally { setCarregando(false); }
  };

  const partes = useMemo(() => (res ? segmentar(analisado, res.erros) : []), [res, analisado]);
  const textoFinal = partes.map((p) => (p.k !== undefined && aceitos.has(p.k) ? res!.erros[p.k].correcao : p.t)).join('');
  const copiar = async (t: string) => {
    try { await navigator.clipboard.writeText(t); avisar('Copiado', '📋'); } catch { avisar('Não foi possível copiar.'); }
  };
  const porCategoria = res
    ? Object.entries(res.erros.reduce<Record<string, number>>((acc, e) => ({ ...acc, [e.categoria]: (acc[e.categoria] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])
    : [];

  return (
    <div>
      <Cabecalho titulo="Corretor de texto" sub="A IA aponta cada erro, explica a regra e entrega o texto revisado." />
      <Card className="p-4">
        <textarea value={texto} onChange={(e) => setTexto(e.target.value.slice(0, LIMITE))} rows={7} aria-label="Texto para corrigir"
          placeholder="Cole aqui um e-mail, uma redação, uma mensagem…" className="w-full resize-y bg-transparent text-[15px] leading-relaxed outline-none" />
        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <span className="text-xs text-text-3 tabular">{texto.length}/{LIMITE}</span>
          {!texto && <button onClick={() => setTexto(EXEMPLO)} className="text-xs font-semibold text-primary">Usar um exemplo</button>}
          <span className="flex-1" />
          {carregando
            ? <Botao variante="secondary" onClick={() => ctrl.current?.abort()}><Square className="size-4" />Parar</Botao>
            : <Botao onClick={corrigir} disabled={texto.trim().length < 3}><SpellCheck className="size-4" />Corrigir</Botao>}
        </div>
      </Card>

      {carregando && (
        <div className="mt-4 space-y-2" aria-live="polite">
          <p className="flex items-center gap-2 text-sm text-text-3"><Loader2 className="size-4 animate-spin" />Revisando seu texto…</p>
          {[80, 95, 60].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-surface-2" style={{ width: `${w}%` }} />)}
        </div>
      )}
      {erro && <p className="mt-4 rounded-xl bg-danger-soft p-3 text-sm text-danger" role="alert">{erro}</p>}

      {res && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Card className="p-4">
              <p className="text-3xl font-semibold tabular">{res.erros.length}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-3">{res.erros.length === 1 ? 'ponto a corrigir' : 'pontos a corrigir'}</p>
            </Card>
            <Card className="p-4">
              <p className="text-3xl font-semibold tabular">{Math.max(0, Math.min(10, res.nota_clareza))}<span className="text-base text-text-3">/10</span></p>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-3">clareza</p>
            </Card>
          </div>
          <Card className="mt-3 p-4 text-sm text-text-2">{res.comentario_geral}</Card>
          {porCategoria.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{porCategoria.map(([c, n]) => <Etiqueta key={c}>{c} · {n}</Etiqueta>)}</div>}

          {res.erros.length > 0 && (
            <>
              <TituloSecao acao={<button onClick={() => setAceitos(new Set(res.erros.map((_, k) => k)))} className="inline-flex items-center gap-1 text-sm font-semibold text-primary"><CheckCheck className="size-4" />Aceitar todas</button>}>
                Seu texto
              </TituloSecao>
              <Card className="p-5 text-[15px] leading-loose">
                {partes.map((p, i) => p.k === undefined ? <span key={i} className="whitespace-pre-wrap">{p.t}</span> : (
                  <button key={i} onClick={() => setSel(p.k!)} aria-label={`Erro: ${p.t}. Ver correção.`}
                    className={cx('rounded px-0.5 underline decoration-2 underline-offset-4 transition',
                      aceitos.has(p.k) ? 'bg-success-soft text-success decoration-success' : 'decoration-danger decoration-wavy hover:bg-danger-soft',
                      sel === p.k && 'ring-2 ring-primary')}>
                    {aceitos.has(p.k) ? res.erros[p.k].correcao : p.t}
                  </button>
                ))}
              </Card>
              <div className="mt-3 grid gap-2">
                {res.erros.map((e, k) => (
                  <Card key={k} onClick={() => setSel(k)} className={cx('p-4 transition', sel === k && 'border-primary')}>
                    <div className="flex flex-wrap items-center gap-2">
                      <Etiqueta tom="primario">{e.categoria}</Etiqueta>
                      <span className="text-sm font-semibold">{e.regra}</span>
                    </div>
                    <p className="mt-2 text-sm"><s className="text-danger">{e.trecho}</s> <span className="text-text-3">→</span> <b className="text-success">{e.correcao}</b></p>
                    <p className="mt-1 text-sm text-text-2">{e.explicacao}</p>
                    {aceitos.has(k)
                      ? <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-success"><Check className="size-4" />Aceita</p>
                      : <Botao variante="secondary" tamanho="sm" className="mt-3" onClick={(ev) => { ev.stopPropagation(); setAceitos(new Set(aceitos).add(k)); }}><Check className="size-4" />Aceitar</Botao>}
                  </Card>
                ))}
              </div>
            </>
          )}

          <TituloSecao>Texto revisado pela IA</TituloSecao>
          <Card className="whitespace-pre-wrap p-5 text-[15px] leading-relaxed">{res.texto_corrigido}</Card>
          <div className="mt-3 flex flex-wrap gap-2">
            <Botao variante="secondary" onClick={() => copiar(res.texto_corrigido)}><Copy className="size-4" />Copiar revisado</Botao>
            {aceitos.size > 0 && <Botao variante="ghost" onClick={() => copiar(textoFinal)}><Copy className="size-4" />Copiar com minhas aceitações</Botao>}
            {res.erros.length > 0 && (
              <Link to={`/assistente/gerador?tema=${encodeURIComponent(res.erros[0].regra)}`} className="inline-flex h-11 items-center rounded-xl px-4 text-sm font-semibold text-primary hover:bg-primary-soft">
                Treinar esse ponto
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function CorretorPagina() { return <PrecisaChave><Corretor /></PrecisaChave>; }

import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { ArrowUp, RotateCcw, Sparkles, Square, Wand2 } from 'lucide-react';
import type { MensagemChat } from '../../ai/tutor';
import { BotaoIcone, cx } from '../../design/ui';
import { Cabecalho } from './Cabecalho';
import { PrecisaChave } from './Chave';
import { Markdown } from './Markdown';

const SUGESTOES = ['Quando uso "há" e quando uso "a"?', 'Qual a diferença entre "afim" e "a fim"?', 'Por que "fazem dois anos" está errado?', 'Me explique crase de um jeito simples', 'Como usar ponto e vírgula?'];
const CHAVE = 'prosa:tutor';

function Tutor() {
  const [params] = useSearchParams();
  const tema = params.get('tema');
  const [msgs, setMsgs] = useState<MensagemChat[]>(() => { try { return JSON.parse(sessionStorage.getItem(CHAVE) ?? '[]'); } catch { return []; } });
  const [texto, setTexto] = useState(tema ? `Pode me explicar melhor "${tema}"?` : '');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const ctrl = useRef<AbortController | null>(null);
  const fim = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    sessionStorage.setItem(CHAVE, JSON.stringify(msgs));
    if (msgs.length) fim.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [msgs]);
  useEffect(() => () => ctrl.current?.abort(), []);

  const enviar = async (pergunta: string) => {
    const p = pergunta.trim();
    if (!p || carregando) return;
    const historico: MensagemChat[] = [...msgs, { papel: 'eu', texto: p }];
    setMsgs([...historico, { papel: 'ia', texto: '' }]); setTexto(''); setErro(''); setCarregando(true);
    const c = new AbortController();
    ctrl.current = c;
    try {
      const { conversar } = await import('../../ai/tutor');
      const final = await conversar(historico, (t) => setMsgs([...historico, { papel: 'ia', texto: t }]), c.signal);
      setMsgs([...historico, { papel: 'ia', texto: final }]);
    } catch (e) {
      // mantém o que já chegou; se nada chegou, desfaz a pergunta
      setMsgs((m) => (m.at(-1)?.texto ? m : msgs));
      if (!c.signal.aborted) { setErro(e instanceof Error ? e.message : 'Erro inesperado.'); setTexto(p); }
    } finally { setCarregando(false); campo.current?.focus(); }
  };

  const ultimaPergunta = [...msgs].reverse().find((m) => m.papel === 'eu')?.texto;

  return (
    <div className="flex min-h-[calc(100dvh-10rem)] flex-col">
      <Cabecalho titulo="Tutor" sub="Tire qualquer dúvida de português." />
      <div className="flex-1 space-y-4 pb-4" aria-live="polite">
        {msgs.length === 0 && (
          <div className="py-6 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Sparkles className="size-7" /></span>
            <p className="mt-3 font-semibold">Sobre o que você quer conversar?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {SUGESTOES.map((s) => <button key={s} onClick={() => enviar(s)} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm hover:border-primary/50">{s}</button>)}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cx('flex', m.papel === 'eu' ? 'justify-end' : 'justify-start')}>
            {m.papel === 'eu'
              ? <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[15px] text-on-primary">{m.texto}</p>
              : (
                <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-2">
                  {m.texto
                    ? <Markdown texto={m.texto} />
                    : <span className="flex gap-1 py-3" aria-label="Escrevendo">{[0, 1, 2].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-text-3" style={{ animationDelay: `${d * .15}s` }} />)}</span>}
                </div>
              )}
          </motion.div>
        ))}
        {erro && <p className="rounded-xl bg-danger-soft p-3 text-sm text-danger" role="alert">{erro}</p>}
        {msgs.length > 0 && !carregando && (
          <div className="flex flex-wrap gap-2">
            {ultimaPergunta && (
              <Link to={`/assistente/gerador?tema=${encodeURIComponent(ultimaPergunta.slice(0, 120))}`} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface-2">
                <Wand2 className="size-4" />Criar exercícios sobre isso
              </Link>
            )}
            <button onClick={() => { setMsgs([]); setErro(''); }} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface-2">
              <RotateCcw className="size-4" />Nova conversa
            </button>
          </div>
        )}
        <div ref={fim} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); enviar(texto); }}
        className="sticky bottom-20 flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-float lg:bottom-4">
        <textarea ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} rows={1} aria-label="Sua pergunta"
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar(texto); } }}
          placeholder="Pergunte algo…" className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-[15px] outline-none [field-sizing:content]" />
        {carregando
          ? <BotaoIcone type="button" aria-label="Parar resposta" onClick={() => ctrl.current?.abort()} className="bg-surface-2"><Square className="size-4" /></BotaoIcone>
          : <BotaoIcone type="submit" aria-label="Enviar" disabled={!texto.trim()} className="bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-40"><ArrowUp className="size-5" /></BotaoIcone>}
      </form>
    </div>
  );
}

export default function TutorPagina() { return <PrecisaChave><Tutor /></PrecisaChave>; }

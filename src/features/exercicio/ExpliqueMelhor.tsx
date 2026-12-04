import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { KeyRound, Loader2 } from 'lucide-react';
import type { Exercicio } from '../../content/tipos';
import type { Resposta } from '../../domain/correcao';
import { useAjustes } from '../../store/ajustes';
import { Folha } from '../../design/ui';
import { Markdown } from '../assistente/Markdown';

/** Explicação aprofundada de uma questão, gerada pela IA (com streaming). */
export function ExpliqueMelhor({ aberta, onFechar, ex, resposta, certo }: { aberta: boolean; onFechar: () => void; ex: Exercicio; resposta: Resposta | null; certo: boolean }) {
  const apiKey = useAjustes((s) => s.apiKey);
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!aberta || !apiKey) return;
    const ctrl = new AbortController();
    setTexto(''); setErro(''); setCarregando(true);
    import('../../ai/tutor')
      .then(({ explicarQuestao }) => explicarQuestao(ex, resposta, certo, (t) => setTexto(t), ctrl.signal))
      .catch((e: unknown) => { if (!ctrl.signal.aborted) setErro(e instanceof Error ? e.message : 'Não foi possível explicar agora.'); })
      .finally(() => setCarregando(false));
    return () => ctrl.abort();
  }, [aberta, apiKey, ex, resposta, certo]);

  return (
    <Folha aberta={aberta} onFechar={onFechar} titulo="Explicação com IA">
      {!apiKey ? (
        <div className="text-center">
          <KeyRound className="mx-auto size-8 text-primary" />
          <p className="mt-3 text-sm text-text-2">Para usar a IA, cadastre sua chave da API da Anthropic no Perfil.</p>
          <Link to="/assistente" onClick={onFechar} className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary">Como configurar</Link>
        </div>
      ) : erro ? (
        <p className="rounded-xl bg-danger-soft p-3 text-sm text-danger">{erro}</p>
      ) : (
        <div aria-live="polite">
          {texto ? <Markdown texto={texto} /> : null}
          {carregando && <p className="mt-2 flex items-center gap-2 text-sm text-text-3"><Loader2 className="size-4 animate-spin" />Pensando…</p>}
        </div>
      )}
    </Folha>
  );
}

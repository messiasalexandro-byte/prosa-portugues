/* Cadastro da chave da API (fica só neste aparelho) e escolha do modelo. */
import { useState } from 'react';
import { Link } from 'react-router';
import { Check, ExternalLink, Eye, EyeOff, KeyRound, Loader2, ShieldCheck, Trash2 } from 'lucide-react';
import { Botao, Card, cx } from '../../design/ui';
import { MODELOS, useAjustes } from '../../store/ajustes';
import { avisar } from '../../lib/avisos';

export function ConfigurarChave({ compacto = false }: { compacto?: boolean }) {
  const { apiKey, modelo, set } = useAjustes();
  const [valor, setValor] = useState('');
  const [ver, setVer] = useState(false);
  const [testando, setTestando] = useState(false);
  const [erro, setErro] = useState('');

  const salvar = async (chave: string) => {
    setTestando(true); setErro('');
    try {
      const { testarChave, mensagemErro } = await import('../../ai/cliente');
      try { await testarChave(chave); } catch (e) { setErro(mensagemErro(e)); return; }
      set({ apiKey: chave }); setValor('');
      avisar('Chave funcionando! A IA está liberada.', '✨');
    } finally { setTestando(false); }
  };

  if (apiKey) {
    return (
      <Card className="p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-success-soft text-success"><ShieldCheck className="size-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">IA ativada</p>
            <p className="truncate font-mono text-xs text-text-3">{apiKey.slice(0, 10)}••••••••{apiKey.slice(-4)}</p>
          </div>
          <Botao variante="ghost" tamanho="sm" onClick={() => salvar(apiKey)} disabled={testando}>{testando ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}Testar</Botao>
          <Botao variante="ghost" tamanho="sm" className="text-danger" onClick={() => { if (confirm('Remover a chave deste aparelho?')) set({ apiKey: '' }); }}><Trash2 className="size-4" />Remover</Botao>
        </div>
        {erro && <p className="mt-3 rounded-xl bg-danger-soft p-3 text-sm text-danger">{erro}</p>}
        {!compacto && (
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-semibold text-text-2">Modelo</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {MODELOS.map((m) => (
                <label key={m.v} className={cx('cursor-pointer rounded-xl border-2 p-3 transition', modelo === m.v ? 'border-primary bg-primary-soft' : 'border-border hover:bg-surface-2')}>
                  <input type="radio" name="modelo" className="sr-only" checked={modelo === m.v} onChange={() => set({ modelo: m.v })} />
                  <span className="block text-sm font-semibold">{m.nome}</span>
                  <span className="block text-xs text-text-3">{m.desc}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><KeyRound className="size-5" /></span>
        <div><p className="font-semibold">Ative a IA com sua chave</p><p className="text-sm text-text-3">Leva 2 minutos e só precisa ser feito uma vez.</p></div>
      </div>
      <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-sm text-text-2">
        <li>Entre no <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary">Console da Anthropic<ExternalLink className="size-3" /></a> e crie uma conta.</li>
        <li>Adicione créditos em <i>Billing</i> (o uso é cobrado por pedido, na sua conta).</li>
        <li>Em <i>API Keys</i>, clique em <i>Create Key</i>, copie e cole aqui.</li>
      </ol>
      <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (valor.trim()) salvar(valor.trim()); }}>
        <div className="relative flex-1">
          <input value={valor} onChange={(e) => setValor(e.target.value)} type={ver ? 'text' : 'password'} placeholder="sk-ant-…" aria-label="Chave da API"
            autoComplete="off" spellCheck={false} className="h-12 w-full rounded-xl border border-border bg-surface-2 pl-3 pr-11 font-mono text-sm outline-none focus:border-primary" />
          <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Esconder chave' : 'Mostrar chave'} className="absolute right-1 top-1 grid size-10 place-items-center text-text-3">
            {ver ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <Botao type="submit" tamanho="lg" disabled={!valor.trim() || testando}>{testando ? <Loader2 className="size-4 animate-spin" /> : null}Salvar</Botao>
      </form>
      {erro && <p className="mt-3 rounded-xl bg-danger-soft p-3 text-sm text-danger">{erro}</p>}
      <p className="mt-4 flex gap-2 rounded-xl bg-surface-2 p-3 text-xs text-text-2">
        <ShieldCheck className="size-4 shrink-0 text-success" />
        A chave fica guardada só neste aparelho, não vai para o backup e só é enviada à própria Anthropic. Os textos que você manda para a IA são processados pela Anthropic.
      </p>
    </Card>
  );
}

/** Usado nas telas de IA quando não há chave. */
export function PrecisaChave({ children }: { children: React.ReactNode }) {
  const apiKey = useAjustes((s) => s.apiKey);
  if (apiKey) return <>{children}</>;
  return (
    <div className="mx-auto max-w-xl">
      <ConfigurarChave compacto />
      <p className="mt-4 text-center text-sm text-text-3"><Link to="/assistente" className="font-semibold text-primary">Voltar ao Assistente</Link></p>
    </div>
  );
}

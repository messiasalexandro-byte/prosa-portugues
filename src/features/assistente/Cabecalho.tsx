import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { BotaoIcone } from '../../design/ui';
import { MODELOS, useAjustes } from '../../store/ajustes';

export function Cabecalho({ titulo, sub }: { titulo: string; sub: string }) {
  const nav = useNavigate();
  const modelo = useAjustes((s) => MODELOS.find((m) => m.v === s.modelo)?.nome);
  return (
    <header className="mb-4 mt-1 flex items-center gap-2">
      <BotaoIcone aria-label="Voltar para o Assistente" onClick={() => nav('/assistente')}><ArrowLeft className="size-5" /></BotaoIcone>
      <div className="min-w-0 flex-1">
        <h1 className="text-xl font-semibold tracking-tight lg:text-2xl">{titulo}</h1>
        <p className="truncate text-sm text-text-3">{sub}</p>
      </div>
      <span className="hidden rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-text-2 sm:inline">{modelo}</span>
    </header>
  );
}

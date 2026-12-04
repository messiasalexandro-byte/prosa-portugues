import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Loader2, Square, Wand2 } from 'lucide-react';
import type { Exercicio } from '../../content/tipos';
import { MODULOS } from '../../content/modulos';
import { useProgresso } from '../../store/progresso';
import { Botao, Card, Segmentado } from '../../design/ui';
import { Sessao } from '../exercicio/Sessao';
import { Cabecalho } from './Cabecalho';
import { PrecisaChave } from './Chave';

const NIVEIS = [{ v: 'Básico', r: 'Básico' }, { v: 'Intermediário', r: 'Intermediário' }, { v: 'Avançado', r: 'Avançado' }, { v: 'Superior (faculdade)', r: 'Superior' }];

function Gerador() {
  const [params] = useSearchParams();
  const guardar = useProgresso((s) => s.guardarExerciciosIA);
  const [tema, setTema] = useState(params.get('tema') ?? '');
  const [nivel, setNivel] = useState('Intermediário');
  const [qtd, setQtd] = useState(8);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [sessao, setSessao] = useState<{ itens: Exercicio[]; chave: number } | null>(null);
  const ctrl = useRef<AbortController | null>(null);

  const gerar = async () => {
    const c = new AbortController();
    ctrl.current = c;
    setCarregando(true); setErro('');
    try {
      const { gerarExercicios } = await import('../../ai/gerador');
      const itens = await gerarExercicios(tema.trim(), nivel, qtd, c.signal);
      guardar(itens);
      setSessao({ itens, chave: Date.now() });
    } catch (e) { if (!c.signal.aborted) setErro(e instanceof Error ? e.message : 'Erro inesperado.'); }
    finally { setCarregando(false); }
  };

  if (sessao) {
    // Tela cheia por cima do layout, como as outras sessões; ao terminar volta para cá (nova montagem limpa o estado).
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-bg">
        <Sessao key={sessao.chave} titulo={`IA · ${tema}`} itens={sessao.itens} voltar="/assistente" rotulo={() => 'Gerado pela IA'} />
      </div>
    );
  }

  return (
    <div>
      <Cabecalho titulo="Gerador de exercícios" sub="Sessões inéditas sobre o tema que você quiser." />
      <Card className="p-5">
        <label className="text-sm font-semibold text-text-2" htmlFor="tema">Tema</label>
        <input id="tema" value={tema} onChange={(e) => setTema(e.target.value.slice(0, 160))} placeholder="Ex.: crase antes de horas, vírgula com vocativo…"
          onKeyDown={(e) => { if (e.key === 'Enter' && tema.trim().length >= 3 && !carregando) gerar(); }}
          className="mt-2 h-12 w-full rounded-xl border border-border bg-surface-2 px-3 outline-none focus:border-primary" />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {MODULOS.map((m) => (
            <button key={m.id} onClick={() => setTema(m.titulo)} className="shrink-0 rounded-full border border-border px-3 py-1 text-sm hover:border-primary/50">{m.icone} {m.titulo}</button>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><p className="mb-2 text-sm font-semibold text-text-2">Nível</p><Segmentado rotulo="Nível" valor={nivel} onChange={setNivel} opcoes={NIVEIS} /></div>
          <div><p className="mb-2 text-sm font-semibold text-text-2">Questões</p><Segmentado rotulo="Quantidade" valor={qtd} onChange={setQtd} opcoes={[{ v: 5, r: '5' }, { v: 8, r: '8' }, { v: 12, r: '12' }]} /></div>
        </div>
        <div className="mt-5 flex gap-2">
          {carregando ? (
            <>
              <Botao tamanho="lg" bloco disabled><Loader2 className="size-4 animate-spin" />Criando exercícios…</Botao>
              <Botao tamanho="lg" variante="secondary" onClick={() => ctrl.current?.abort()} aria-label="Cancelar"><Square className="size-4" /></Botao>
            </>
          ) : <Botao tamanho="lg" bloco onClick={gerar} disabled={tema.trim().length < 3}><Wand2 className="size-4" />Gerar sessão</Botao>}
        </div>
        {erro && <p className="mt-3 rounded-xl bg-danger-soft p-3 text-sm text-danger" role="alert">{erro}</p>}
      </Card>
      <p className="mt-4 text-center text-sm text-text-3">As questões que você errar entram na sua revisão espaçada, como as do app.</p>
    </div>
  );
}

export default function GeradorPagina() { return <PrecisaChave><Gerador /></PrecisaChave>; }

import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { BellRing, Download, KeyRound, Lock, RotateCcw, Smartphone, Upload } from 'lucide-react';
import { Barra, Botao, Card, Chave, Segmentado, TituloSecao, cx } from '../../design/ui';
import { useProgresso } from '../../store/progresso';
import { aplicarTema, useAjustes, type Tema } from '../../store/ajustes';
import { CONQUISTAS } from '../../domain/conquistas';
import { nivelDe, ofensiva, xpDoNivel } from '../../domain/xp';
import { NOME_TIPO, type TipoExercicio } from '../../content/tipos';
import { hoje } from '../../lib/datas';
import { exportarBackup, lembreteIcs } from '../../lib/arquivos';
import { avisar } from '../../lib/avisos';
import { falar, temVoz } from '../../lib/voz';
import { instalar, useInstalar } from '../../lib/instalar';
import type { EstadoProgresso } from '../../domain/tipos';
import { migrarV1 } from '../../domain/migracao';
import { BarrasDias, BarrasHorizontais } from '../inicio/Graficos';

const TIPOS: TipoExercicio[] = ['mc', 'fill', 'vf', 'erro', 'ordem', 'dit'];

function Linha({ titulo, desc, children }: { titulo: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-4 last:border-0">
      <div className="min-w-0"><p className="font-medium">{titulo}</p>{desc && <p className="text-sm text-text-3">{desc}</p>}</div>
      {children}
    </div>
  );
}

export function Perfil() {
  const s = useProgresso();
  const a = useAjustes();
  const { evento, instalado } = useInstalar();
  const h = hoje();
  const nivel = nivelDe(s.xp);
  const base = xpDoNivel(nivel); const prox = xpDoNivel(nivel + 1);
  const arquivo = useRef<HTMLInputElement>(null);
  const [hora, setHora] = useState('19:00');
  const precisao = TIPOS.filter((t) => s.porTipo[t]?.tot).map((t) => ({ rotulo: NOME_TIPO[t], valor: Math.round((s.porTipo[t]!.ok / s.porTipo[t]!.tot) * 100) }))
    .sort((x, y) => y.valor - x.valor);
  const totalResp = Object.values(s.hist).reduce((n, p) => n + p.tot, 0);
  const liberadas = CONQUISTAS.filter((c) => s.conquistas[c.id]).length;

  const restaurar = async (f: File) => {
    try {
      const dados = JSON.parse(await f.text()) as Partial<EstadoProgresso> & Record<string, unknown>;
      if (typeof dados !== 'object' || dados === null || typeof dados.xp !== 'number') throw new Error();
      const estado = dados.versao === 2 ? (dados as EstadoProgresso) : migrarV1(dados, h);
      if (!confirm('Substituir o progresso atual pelo do arquivo?')) return;
      s.importar(estado);
      avisar('Progresso restaurado', '✅');
    } catch { avisar('Arquivo inválido. Use um backup exportado pelo Prosa.', '⚠️'); }
  };

  return (
    <div>
      <header className="mb-2 mt-2 flex items-center gap-4">
        <div className="grid size-16 place-items-center rounded-2xl bg-primary text-2xl font-semibold text-on-primary">{(s.nome || 'P').slice(0, 1).toUpperCase()}</div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-semibold tracking-tight">{s.nome || 'Estudante'}</h1>
          <p className="text-sm text-text-2">Nível {nivel} · {s.xp.toLocaleString('pt-BR')} XP · 🔥 {ofensiva(s.dias, h)} dias</p>
          <Barra valor={((s.xp - base) / (prox - base)) * 100} className="mt-2" />
          <p className="mt-1 text-xs text-text-3">{prox - s.xp} XP para o nível {nivel + 1}</p>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[['Sessões', s.sessoes], ['Respostas', totalResp], ['Perfeitas', s.perfeitas]].map(([r, v]) => (
          <Card key={r} className="p-4 text-center"><p className="text-2xl font-semibold tabular">{Number(v).toLocaleString('pt-BR')}</p><p className="text-xs font-semibold uppercase tracking-wider text-text-3">{r}</p></Card>
        ))}
      </div>

      <div className="grid gap-x-6 lg:grid-cols-2">
        <section>
          <TituloSecao>XP nos últimos 30 dias</TituloSecao>
          <Card className="p-5"><BarrasDias dias={s.dias} hojeK={h} /></Card>
        </section>
        <section>
          <TituloSecao>Precisão por tipo de exercício</TituloSecao>
          <Card className="p-5">
            {precisao.length ? <BarrasHorizontais itens={precisao} /> : <p className="py-6 text-center text-sm text-text-3">Responda alguns exercícios para ver sua precisão por tipo.</p>}
          </Card>
        </section>
      </div>

      <TituloSecao acao={<span className="text-sm text-text-3 tabular">{liberadas}/{CONQUISTAS.length}</span>}>Conquistas</TituloSecao>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {CONQUISTAS.map((c, i) => {
          const ok = !!s.conquistas[c.id];
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .02 }}>
              <Card className={cx('h-full p-4', !ok && 'opacity-60')} title={ok ? `Liberada em ${s.conquistas[c.id]}` : 'Ainda bloqueada'}>
                <span className={cx('grid size-10 place-items-center rounded-xl text-xl font-semibold', ok ? 'bg-warning-soft' : 'bg-surface-2 grayscale')}>{ok ? c.icone : <Lock className="size-4 text-text-3" />}</span>
                <p className="mt-2 text-sm font-semibold">{c.nome}</p>
                <p className="text-xs text-text-3">{c.desc}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <TituloSecao>Ajustes</TituloSecao>
      <Card className="px-5">
        <Linha titulo="Seu nome">
          <input value={s.nome} onChange={(e) => s.setNome(e.target.value.slice(0, 30))} aria-label="Seu nome"
            className="h-10 w-44 rounded-xl border border-border bg-surface-2 px-3 outline-none focus:border-primary" />
        </Linha>
        <Linha titulo="Tema">
          <Segmentado rotulo="Tema" valor={a.tema} onChange={(t: Tema) => { a.set({ tema: t }); aplicarTema(t); }}
            opcoes={[{ v: 'auto', r: 'Auto' }, { v: 'claro', r: 'Claro' }, { v: 'escuro', r: 'Escuro' }]} />
        </Linha>
        <Linha titulo="Meta diária" desc="XP por dia">
          <Segmentado rotulo="Meta diária" valor={s.meta} onChange={s.setMeta} opcoes={[{ v: 20, r: 'Leve' }, { v: 50, r: 'Regular' }, { v: 100, r: 'Intensa' }]} />
        </Linha>
        <Linha titulo="Sons"><Chave rotulo="Sons" ligado={a.som} onChange={(v) => a.set({ som: v })} /></Linha>
        <Linha titulo="Vibração" desc="No celular"><Chave rotulo="Vibração" ligado={a.vibracao} onChange={(v) => a.set({ vibracao: v })} /></Linha>
        <Linha titulo="Velocidade da voz" desc={temVoz() ? 'Leitura de teoria e ditado' : 'Seu navegador não tem leitura em voz alta'}>
          <Segmentado rotulo="Velocidade da voz" valor={a.vozVelocidade} onChange={(v) => { a.set({ vozVelocidade: v }); falar('Assim fica a velocidade da voz.'); }}
            opcoes={[{ v: 0.75, r: 'Lenta' }, { v: 0.9, r: 'Normal' }, { v: 1.1, r: 'Rápida' }]} />
        </Linha>
        <Linha titulo="Inteligência artificial" desc={a.apiKey ? 'Chave cadastrada neste aparelho' : 'Sem chave cadastrada'}>
          <Link to="/assistente" className="inline-flex h-10 items-center gap-2 rounded-xl border border-border px-3 text-sm font-semibold hover:bg-surface-2"><KeyRound className="size-4" />Configurar</Link>
        </Linha>
      </Card>

      <TituloSecao>Lembrete e aplicativo</TituloSecao>
      <Card className="px-5">
        <Linha titulo="Lembrete diário" desc="Cria um evento repetido no calendário do celular">
          <div className="flex items-center gap-2">
            <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} aria-label="Horário do lembrete"
              className="h-10 rounded-xl border border-border bg-surface-2 px-3 outline-none focus:border-primary" />
            <Botao variante="secondary" tamanho="sm" onClick={() => { lembreteIcs(hora); avisar('Abra o arquivo baixado para adicionar ao calendário', '📅'); }}><BellRing className="size-4" />Criar</Botao>
          </div>
        </Linha>
        <Linha titulo="Instalar o Prosa" desc={instalado ? 'Já instalado neste aparelho' : evento ? 'Funciona offline, como um app da loja' : 'No navegador: menu ⋮ → "Instalar app" ou "Adicionar à tela inicial"'}>
          {evento && <Botao tamanho="sm" onClick={() => instalar()}><Smartphone className="size-4" />Instalar</Botao>}
        </Linha>
      </Card>

      <TituloSecao>Seus dados</TituloSecao>
      <Card className="px-5">
        <Linha titulo="Fazer backup" desc="Baixa um arquivo com seu progresso (a chave da IA não vai junto)">
          <Botao variante="secondary" tamanho="sm" onClick={exportarBackup}><Download className="size-4" />Exportar</Botao>
        </Linha>
        <Linha titulo="Restaurar backup" desc="Aceita backups do Prosa 1.0 e 2.0">
          <Botao variante="secondary" tamanho="sm" onClick={() => arquivo.current?.click()}><Upload className="size-4" />Importar</Botao>
          <input ref={arquivo} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) restaurar(f); e.target.value = ''; }} />
        </Linha>
        <Linha titulo="Recomeçar do zero" desc="Apaga todo o progresso deste aparelho">
          <Botao variante="ghost" tamanho="sm" className="text-danger" onClick={() => { if (confirm('Apagar todo o progresso? Isso não pode ser desfeito.')) { s.zerar(); avisar('Progresso apagado'); } }}><RotateCcw className="size-4" />Zerar</Botao>
        </Linha>
      </Card>
      <p className="mt-6 text-center text-xs text-text-3">Prosa 2.0 · seus dados ficam só neste aparelho</p>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Brain, Sparkles } from 'lucide-react';
import { Botao, Card, cx } from '../../design/ui';
import { MODULOS } from '../../content/modulos';
import { useProgresso } from '../../store/progresso';

const METAS = [
  { v: 20, n: 'Leve', d: '≈ 2 min por dia' },
  { v: 50, n: 'Regular', d: '≈ 5 min por dia' },
  { v: 100, n: 'Intensa', d: '≈ 10 min por dia' },
];

export function BoasVindas() {
  const comecar = useProgresso((s) => s.comecar);
  const [nome, setNome] = useState('');
  const [meta, setMeta] = useState(50);
  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col justify-center px-5 py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <span className="grid size-14 place-items-center rounded-2xl bg-primary text-2xl font-bold text-on-primary">P</span>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Português sem mistério.</h1>
        <p className="mt-2 text-text-2">Lições curtas, exercícios na hora, revisão inteligente dos seus erros e um assistente com IA.</p>
        <ul className="mt-6 space-y-3 text-sm text-text-2">
          <li className="flex items-center gap-3"><BookOpen className="size-5 text-primary" />{MODULOS.length} módulos, do básico ao nível superior</li>
          <li className="flex items-center gap-3"><Brain className="size-5 text-primary" />Repetição espaçada: você revisa no momento certo</li>
          <li className="flex items-center gap-3"><Sparkles className="size-5 text-primary" />Corretor de textos e tutor com IA (opcional)</li>
        </ul>
      </motion.div>

      <Card className="mt-8 p-5">
        <label htmlFor="nome" className="text-sm font-semibold">Como podemos te chamar?</label>
        <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={30} autoComplete="given-name" placeholder="Seu nome (opcional)"
          className="mt-2 h-12 w-full rounded-xl border border-border bg-bg px-4 outline-none focus:border-primary" />
        <p className="mt-5 text-sm font-semibold">Meta diária</p>
        <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Meta diária">
          {METAS.map((m) => (
            <button key={m.v} role="radio" aria-checked={meta === m.v} onClick={() => setMeta(m.v)}
              className={cx('rounded-xl border p-3 text-left transition', meta === m.v ? 'border-primary bg-primary-soft' : 'border-border hover:bg-surface-2')}>
              <span className="block text-sm font-semibold">{m.n}</span>
              <span className="block text-xs text-text-3">{m.v} XP · {m.d}</span>
            </button>
          ))}
        </div>
      </Card>
      <Botao tamanho="lg" bloco className="mt-5" onClick={() => comecar(nome.trim(), meta)}>Começar</Botao>
    </div>
  );
}

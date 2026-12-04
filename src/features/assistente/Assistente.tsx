import { Link } from 'react-router';
import { ArrowRight, MessageCircle, SpellCheck, Wand2 } from 'lucide-react';
import { Card, TituloSecao, cx } from '../../design/ui';
import { useAjustes } from '../../store/ajustes';
import { ConfigurarChave } from './Chave';

const FERRAMENTAS = [
  { to: 'corretor', I: SpellCheck, titulo: 'Corretor de texto', desc: 'Cole um e-mail, redação ou mensagem: a IA marca cada erro, explica a regra e entrega o texto revisado.', cor: 'bg-primary-soft text-primary' },
  { to: 'tutor', I: MessageCircle, titulo: 'Tutor', desc: 'Converse sobre qualquer dúvida de português, com exemplos e dicas para memorizar.', cor: 'bg-success-soft text-success' },
  { to: 'gerador', I: Wand2, titulo: 'Gerador de exercícios', desc: 'Escolha um tema e o nível: a IA cria uma sessão inédita que entra na sua revisão.', cor: 'bg-warning-soft text-warning' },
];

export default function Assistente() {
  const temChave = !!useAjustes((s) => s.apiKey);
  return (
    <div>
      <header className="mb-4 mt-2">
        <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">Assistente</h1>
        <p className="mt-1 text-sm text-text-2">Inteligência artificial (Claude) a serviço do seu português.</p>
      </header>
      <ConfigurarChave />
      <TituloSecao>Ferramentas</TituloSecao>
      <div className="grid gap-3 lg:grid-cols-3">
        {FERRAMENTAS.map(({ to, I, titulo, desc, cor }) => (
          <Link key={to} to={`/assistente/${to}`} aria-disabled={!temChave} tabIndex={temChave ? 0 : -1}
            className={cx('group', !temChave && 'pointer-events-none opacity-50')}>
            <Card className="flex h-full flex-col p-5 transition group-hover:border-primary/40">
              <span className={cx('grid size-11 place-items-center rounded-xl', cor)}><I className="size-5" /></span>
              <p className="mt-3 font-semibold">{titulo}</p>
              <p className="mt-1 flex-1 text-sm text-text-2">{desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Abrir<ArrowRight className="size-4 transition group-hover:translate-x-0.5" /></span>
            </Card>
          </Link>
        ))}
      </div>
      {!temChave && <p className="mt-3 text-center text-sm text-text-3">Cadastre sua chave acima para liberar as ferramentas. Todo o resto do app funciona sem IA e offline.</p>}
    </div>
  );
}

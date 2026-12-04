import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Route, Routes } from 'react-router';
import { MotionConfig } from 'motion/react';
import { Layout } from './features/shell/Layout';
import { BoasVindas } from './features/shell/BoasVindas';
import { Inicio } from './features/inicio/Inicio';
import { Trilha } from './features/trilha/Trilha';
import { Licao } from './features/licao/Licao';
import { PraticaModulo } from './features/licao/PraticaModulo';
import { Treinar } from './features/treinar/Treinar';
import { Revisao, Misturado, Simulado, Ditado } from './features/treinar/Modos';
import { Relampago } from './features/treinar/Relampago';
import { Duvidas } from './features/duvidas/Duvidas';
import { Perfil } from './features/perfil/Perfil';
import { aplicarTema, useAjustes } from './store/ajustes';
import { useProgresso } from './store/progresso';

// O assistente carrega o SDK da IA: só baixa quando a pessoa abre essa área.
const Assistente = lazy(() => import('./features/assistente/Assistente'));
const Corretor = lazy(() => import('./features/assistente/Corretor'));
const Tutor = lazy(() => import('./features/assistente/Tutor'));
const Gerador = lazy(() => import('./features/assistente/Gerador'));

function Carregando() {
  return <div className="grid h-60 place-items-center text-sm text-text-3">Carregando…</div>;
}

export default function App() {
  const tema = useAjustes((s) => s.tema);
  const boasVindas = useProgresso((s) => s.boasVindas);
  useEffect(() => {
    aplicarTema(tema);
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const f = () => aplicarTema(useAjustes.getState().tema);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, [tema]);

  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        {!boasVindas ? <BoasVindas /> : (
          <Suspense fallback={<Carregando />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Inicio />} />
                <Route path="licoes" element={<Trilha />} />
                <Route path="licoes/:id" element={<Licao />} />
                <Route path="treinar" element={<Treinar />} />
                <Route path="assistente" element={<Assistente />} />
                <Route path="assistente/corretor" element={<Corretor />} />
                <Route path="assistente/tutor" element={<Tutor />} />
                <Route path="assistente/gerador" element={<Gerador />} />
                <Route path="duvidas" element={<Duvidas />} />
                <Route path="perfil" element={<Perfil />} />
                <Route path="*" element={<Inicio />} />
              </Route>
              {/* Sessões em tela cheia, sem a barra de navegação */}
              <Route path="pratica/:id" element={<PraticaModulo />} />
              <Route path="treinar/revisao" element={<Revisao />} />
              <Route path="treinar/misturado" element={<Misturado />} />
              <Route path="treinar/simulado" element={<Simulado />} />
              <Route path="treinar/ditado" element={<Ditado />} />
              <Route path="treinar/relampago" element={<Relampago />} />
            </Routes>
          </Suspense>
        )}
      </HashRouter>
    </MotionConfig>
  );
}

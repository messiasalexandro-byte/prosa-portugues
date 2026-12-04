import { useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { MODULOS } from '../../content/modulos';
import { selecionarPratica } from '../../domain/selecao';
import { useProgresso } from '../../store/progresso';
import { Sessao } from '../exercicio/Sessao';

export function PraticaModulo() {
  const { id } = useParams();
  const m = MODULOS.find((x) => x.id === id);
  const acertados = useProgresso((s) => s.acertados);
  const [itens] = useState(() => (m ? selecionarPratica(m, acertados) : []));
  if (!m) return <Navigate to="/licoes" replace />;
  return <Sessao titulo={m.titulo} itens={itens} voltar={`/licoes/${m.id}`} aoFim={() => ({ modulo: m.id })} />;
}

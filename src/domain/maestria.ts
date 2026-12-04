import type { Modulo } from '../content/tipos';
import type { EstadoProgresso } from './tipos';

/** Maestria do módulo (0–100): 70% melhor resultado na prática + 30% exercícios já acertados. */
export function maestria(m: Modulo, s: Pick<EstadoProgresso, 'modulos' | 'acertados'>) {
  const melhor = s.modulos[m.id]?.melhor ?? 0;
  const vistos = m.exercicios.filter((e) => s.acertados[e.id]).length;
  return Math.round(0.7 * melhor + 0.3 * (vistos / m.exercicios.length) * 100);
}
export const concluido = (m: Modulo, s: Pick<EstadoProgresso, 'modulos'>) => (s.modulos[m.id]?.melhor ?? 0) >= 70;
export const estrelas = (p: number) => (p >= 100 ? 3 : p >= 80 ? 2 : p >= 50 ? 1 : 0);
/** ~20 s por exercício de uma prática de 10 + 30 s por tópico de teoria. */
export const minutosEstimados = (m: Modulo) => Math.max(3, Math.round((m.teoria.length * 30 + 10 * 20) / 60));

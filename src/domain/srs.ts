import { somaDias } from '../lib/datas';
import type { ItemRevisao } from './tipos';

/** Intervalo a partir do qual a questão é considerada dominada e sai da revisão. */
export const INTERVALO_DOMINADO = 30;

/**
 * Repetição espaçada (SM-2 simplificado).
 * Errou: volta amanhã e fica "mais difícil". Acertou: intervalo 1 → 3 → int × facilidade.
 * Retorna undefined quando a questão sai da revisão (dominada ou nunca errada).
 */
export function atualizarItem(item: ItemRevisao | undefined, certo: boolean, hojeK: string): ItemRevisao | undefined {
  if (!certo) {
    const ef = Math.max(1.3, (item?.ef ?? 2.5) - 0.2);
    return { ef, int: 1, rep: 0, prox: somaDias(1, hojeK), erros: (item?.erros ?? 0) + 1 };
  }
  if (!item) return undefined;
  const rep = item.rep + 1;
  const ef = Math.min(2.8, item.ef + 0.1);
  const int = rep === 1 ? 1 : rep === 2 ? 3 : Math.round(item.int * ef);
  if (int > INTERVALO_DOMINADO) return undefined;
  return { ef, int, rep, prox: somaDias(int, hojeK), erros: item.erros };
}

export const pendentes = (revisao: Record<string, ItemRevisao>, hojeK: string) =>
  Object.entries(revisao).filter(([, i]) => i.prox <= hojeK).map(([id]) => id);

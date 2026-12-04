import type { Exercicio, Modulo } from '../content/tipos';
import { embaralha } from '../lib/texto';

export type ExComModulo = Exercicio & { modulo: string };

export const comModulo = (m: Modulo): ExComModulo[] => m.exercicios.map((e) => ({ ...e, modulo: m.id }));

/** Prática de um módulo: n questões, priorizando variedade de tipos e as ainda não acertadas. */
export function selecionarPratica(m: Modulo, acertados: Record<string, 1>, n = 10): ExComModulo[] {
  const todas = embaralha(comModulo(m));
  const novas = todas.filter((e) => !acertados[e.id]);
  const vistas = todas.filter((e) => acertados[e.id]);
  const ordem = [...novas, ...vistas];
  // garante ao menos um de cada tipo disponível
  const escolhidas: ExComModulo[] = [];
  const tipos = new Set(ordem.map((e) => e.t));
  for (const t of tipos) { const e = ordem.find((x) => x.t === t); if (e) escolhidas.push(e); }
  for (const e of ordem) { if (escolhidas.length >= n) break; if (!escolhidas.includes(e)) escolhidas.push(e); }
  return embaralha(escolhidas.slice(0, n));
}

/** Treino adaptativo: sorteia mais questões dos módulos com menor maestria. */
export function selecionarAdaptativo(mods: Modulo[], maestriaDe: (m: Modulo) => number, n = 10): ExComModulo[] {
  const pesos = mods.map((m) => ({ m, w: 110 - maestriaDe(m) }));
  const total = pesos.reduce((s, p) => s + p.w, 0);
  const usadas = new Set<string>();
  const res: ExComModulo[] = [];
  let tentativas = 0;
  while (res.length < n && tentativas++ < 500) {
    let r = Math.random() * total;
    const p = pesos.find((x) => (r -= x.w) <= 0) ?? pesos[pesos.length - 1];
    const ex = embaralha(p.m.exercicios).find((e) => !usadas.has(e.id));
    if (ex) { usadas.add(ex.id); res.push({ ...ex, modulo: p.m.id }); }
  }
  return res;
}

/** Simulado: n questões distribuídas entre todos os módulos. */
export function selecionarSimulado(mods: Modulo[], n = 20): ExComModulo[] {
  const porMod = embaralha(mods).map((m) => embaralha(comModulo(m)));
  const res: ExComModulo[] = [];
  for (let i = 0; res.length < n; i++) {
    for (const lista of porMod) { if (lista[i] && res.length < n) res.push(lista[i]); }
    if (i > 50) break;
  }
  return embaralha(res);
}

import { somaDias } from '../lib/datas';
import type { Placar } from './tipos';

export const XP_ACERTO = 10;
export const XP_BONUS_SESSAO = 10;
export const XP_BONUS_PERFEITA = 10;

/** Dias seguidos com prática. Se hoje ainda não praticou, conta a sequência até ontem. */
export function ofensiva(dias: Record<string, number>, hojeK: string) {
  let n = 0;
  let i = dias[hojeK] ? 0 : -1;
  while (dias[somaDias(i, hojeK)]) { n++; i--; }
  return n;
}
export const nivelDe = (xp: number) => Math.floor(Math.sqrt(xp / 50)) + 1;
export const xpDoNivel = (n: number) => 50 * (n - 1) ** 2;

/** Soma de XP de uma janela de 7 dias. semanasAtras = 0 → últimos 7 dias. */
export function xpSemana(dias: Record<string, number>, hojeK: string, semanasAtras = 0) {
  let s = 0;
  for (let i = 0; i < 7; i++) s += dias[somaDias(-i - semanasAtras * 7, hojeK)] ?? 0;
  return s;
}
export function precisaoJanela(hist: Record<string, Placar>, hojeK: string, nDias: number, deslocamento = 0) {
  let ok = 0; let tot = 0;
  for (let i = 0; i < nDias; i++) {
    const p = hist[somaDias(-i - deslocamento, hojeK)];
    if (p) { ok += p.ok; tot += p.tot; }
  }
  return tot ? Math.round((ok / tot) * 100) : null;
}

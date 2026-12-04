import { somaDias } from '../lib/datas';
import { estadoInicial, type EstadoProgresso, type ItemRevisao } from './tipos';

/** Formato salvo pelo Prosa 1.0 (localStorage "prosa:v1"). */
interface EstadoV1 {
  nome?: string; meta?: number; boasVindas?: boolean; criado?: string;
  xp?: number; dias?: Record<string, number>;
  modulos?: Record<string, { teoria?: boolean; melhor?: number; vezes?: number }>;
  erros?: Record<string, { caixa: number; prox: string }>;
  acertos?: number; respondidas?: number; sessoes?: number; perfeitas?: number;
  ditadoMelhor?: number; relampagoMelhor?: number;
}

const INT_V1 = [1, 3, 7];

/** Converte o progresso do Prosa 1.0 para o formato 2.0, sem perder nada que exista nos dois. */
export function migrarV1(v1: EstadoV1, hojeK: string): EstadoProgresso {
  const s = estadoInicial(v1.criado ?? hojeK);
  s.nome = v1.nome ?? '';
  s.meta = v1.meta ?? 50;
  s.boasVindas = v1.boasVindas ?? false;
  s.xp = v1.xp ?? 0;
  s.dias = { ...(v1.dias ?? {}) };
  s.sessoes = v1.sessoes ?? 0;
  s.perfeitas = v1.perfeitas ?? 0;
  s.recordes = { relampago: v1.relampagoMelhor ?? 0, ditado: v1.ditadoMelhor ?? 0, simulado: 0 };
  for (const [id, m] of Object.entries(v1.modulos ?? {})) {
    s.modulos[id] = { teoria: !!m.teoria, melhor: m.melhor ?? 0, vezes: m.vezes ?? 0 };
  }
  for (const [id, e] of Object.entries(v1.erros ?? {})) {
    const int = INT_V1[Math.min(e.caixa, 2)] ?? 1;
    const item: ItemRevisao = { ef: 2.5, int, rep: e.caixa, prox: e.prox ?? somaDias(1, hojeK), erros: 1 };
    s.revisao[id] = item;
  }
  if (v1.respondidas) s.porTipo.mc = { ok: v1.acertos ?? 0, tot: v1.respondidas };
  return s;
}

import type { Exercicio, TipoExercicio } from '../content/tipos';

/** Item da revisão espaçada (só questões que a pessoa já errou). */
export interface ItemRevisao {
  /** facilidade (SM-2) */
  ef: number;
  /** intervalo atual em dias */
  int: number;
  /** acertos seguidos desde o último erro */
  rep: number;
  /** próxima revisão (AAAA-MM-DD) */
  prox: string;
  erros: number;
}

export interface ProgressoModulo { teoria: boolean; melhor: number; vezes: number }
export interface Placar { ok: number; tot: number }

export interface EstadoProgresso {
  versao: 2;
  nome: string;
  meta: number;
  boasVindas: boolean;
  criado: string;
  xp: number;
  /** XP ganho por dia */
  dias: Record<string, number>;
  /** acertos e respostas por dia */
  hist: Record<string, Placar>;
  porTipo: Partial<Record<TipoExercicio, Placar>>;
  modulos: Record<string, ProgressoModulo>;
  /** exercícios já acertados ao menos uma vez */
  acertados: Record<string, 1>;
  revisao: Record<string, ItemRevisao>;
  /** exercícios criados pela IA (para poderem voltar na revisão) */
  exerciciosIA: Record<string, Exercicio & { modulo?: string }>;
  recordes: { relampago: number; ditado: number; simulado: number };
  sessoes: number;
  perfeitas: number;
  conquistas: Record<string, string>;
}

export const estadoInicial = (hojeK: string): EstadoProgresso => ({
  versao: 2, nome: '', meta: 50, boasVindas: false, criado: hojeK,
  xp: 0, dias: {}, hist: {}, porTipo: {}, modulos: {}, acertados: {}, revisao: {}, exerciciosIA: {},
  recordes: { relampago: 0, ditado: 0, simulado: 0 }, sessoes: 0, perfeitas: 0, conquistas: {},
});

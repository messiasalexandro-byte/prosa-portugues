import { MODULOS } from '../content/modulos';
import { concluido } from './maestria';
import type { EstadoProgresso } from './tipos';
import { ofensiva } from './xp';

export interface Conquista { id: string; icone: string; nome: string; desc: string; ok: (s: EstadoProgresso, hojeK: string) => boolean }

const melhor = (s: EstadoProgresso, id: string) => s.modulos[id]?.melhor ?? 0;

export const CONQUISTAS: Conquista[] = [
  { id: 'primeiro', icone: '🌱', nome: 'Primeiro passo', desc: 'Conclua sua primeira sessão', ok: (s) => s.sessoes >= 1 },
  { id: 'of3', icone: '🔥', nome: 'Embalado', desc: '3 dias seguidos', ok: (s, h) => ofensiva(s.dias, h) >= 3 },
  { id: 'of7', icone: '📅', nome: 'Uma semana', desc: '7 dias seguidos', ok: (s, h) => ofensiva(s.dias, h) >= 7 },
  { id: 'of30', icone: '🗓️', nome: 'Hábito formado', desc: '30 dias seguidos', ok: (s, h) => ofensiva(s.dias, h) >= 30 },
  { id: 'xp100', icone: '⚡', nome: '100 XP', desc: 'Acumule 100 XP', ok: (s) => s.xp >= 100 },
  { id: 'xp1000', icone: '💎', nome: '1.000 XP', desc: 'Acumule 1.000 XP', ok: (s) => s.xp >= 1000 },
  { id: 'xp5000', icone: '👑', nome: '5.000 XP', desc: 'Acumule 5.000 XP', ok: (s) => s.xp >= 5000 },
  { id: 'perfeita', icone: '🏆', nome: 'Gabaritou', desc: 'Uma sessão sem erros', ok: (s) => s.perfeitas >= 1 },
  { id: 'crase', icone: 'à', nome: 'Domina a crase', desc: '80% ou mais em Crase', ok: (s) => melhor(s, 'crase') >= 80 },
  { id: 'porques', icone: '?', nome: 'Mestre dos porquês', desc: '100% em Os porquês', ok: (s) => melhor(s, 'porques') >= 100 },
  { id: 'basico', icone: '📘', nome: 'Básico completo', desc: 'Conclua o nível Básico', ok: (s) => MODULOS.filter((m) => m.nivel === 'Básico').every((m) => concluido(m, s)) },
  { id: 'superior', icone: '🏛️', nome: 'Universitário', desc: 'Conclua o nível Superior', ok: (s) => MODULOS.filter((m) => m.nivel === 'Superior').every((m) => concluido(m, s)) },
  { id: 'todos', icone: '🎓', nome: 'Formado', desc: 'Conclua todos os módulos', ok: (s) => MODULOS.every((m) => concluido(m, s)) },
  { id: 'ditado', icone: '🎧', nome: 'Ouvido afiado', desc: '8/10 ou mais no ditado', ok: (s) => s.recordes.ditado >= 8 },
  { id: 'relampago', icone: '⏱️', nome: 'Relâmpago', desc: '15 acertos no desafio de 60 s', ok: (s) => s.recordes.relampago >= 15 },
  { id: 'simulado', icone: '📝', nome: 'Aprovado', desc: '80% ou mais no simulado', ok: (s) => s.recordes.simulado >= 80 },
  { id: 'ia', icone: '✨', nome: 'Parceria com IA', desc: 'Faça uma sessão gerada pela IA', ok: (s) => Object.keys(s.exerciciosIA).length > 0 },
];

/** Conquistas que acabaram de ser liberadas. */
export const novasConquistas = (s: EstadoProgresso, hojeK: string) => CONQUISTAS.filter((c) => !s.conquistas[c.id] && c.ok(s, hojeK));

import silabas from './silabas';
import acentuacao from './acentuacao';
import ortografia from './ortografia';
import porques from './porques';
import confusoes from './confusoes';
import crase from './crase';
import concVerbal from './conc-verbal';
import concNominal from './conc-nominal';
import pontuacao from './pontuacao';
import coesao from './coesao';
import regencia from './regencia';
import colocacao from './colocacao';
import verbos from './verbos';
import hifen from './hifen';
import estilo from './estilo';
import figuras from './figuras';
import type { Modulo } from '../tipos';

/** Ordem pedagógica da trilha. */
export const MODULOS: Modulo[] = [
  silabas,
  acentuacao,
  ortografia,
  porques,
  confusoes,
  crase,
  concVerbal,
  concNominal,
  pontuacao,
  coesao,
  regencia,
  colocacao,
  verbos,
  hifen,
  estilo,
  figuras,
];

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
import supGeneros from './sup-generos';
import supAbnt from './sup-abnt';
import supArgumentacao from './sup-argumentacao';
import supMorfologia from './sup-morfologia';
import supSintaxe from './sup-sintaxe';
import supPeriodo from './sup-periodo';
import supFonologia from './sup-fonologia';
import supVariacao from './sup-variacao';
import supSemantica from './sup-semantica';
import supHistoria from './sup-historia';
import supLitClassica from './sup-lit-classica';
import supLitSeculo19 from './sup-lit-seculo19';
import supLitModerna from './sup-lit-moderna';
import supLitAnalise from './sup-lit-analise';
import type { Area, Modulo } from '../tipos';

const comArea = (area: Area, ...ms: Modulo[]) => ms.map((m) => ({ ...m, area }));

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
  // Superior (conteúdo de faculdade)
  ...comArea('Escrita acadêmica', supGeneros, supAbnt, supArgumentacao),
  ...comArea('Gramática', supMorfologia, supSintaxe, supPeriodo),
  ...comArea('Linguística', supFonologia, supVariacao, supSemantica, supHistoria),
  ...comArea('Literatura', supLitClassica, supLitSeculo19, supLitModerna, supLitAnalise),
];

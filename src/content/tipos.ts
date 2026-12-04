/* Tipos do conteúdo pedagógico do Prosa. Os textos de teoria e explicação são HTML estático (confiável). */
export type Nivel = 'Básico' | 'Intermediário' | 'Avançado' | 'Superior';
export const NIVEIS: Nivel[] = ['Básico', 'Intermediário', 'Avançado', 'Superior'];
/** Áreas do nível Superior (conteúdo de faculdade). */
export type Area = 'Escrita acadêmica' | 'Gramática' | 'Linguística' | 'Literatura';
export const AREAS: Area[] = ['Escrita acadêmica', 'Gramática', 'Linguística', 'Literatura'];

interface Base {
  id: string;
  /** enunciado */
  q: string;
  /** explicação mostrada depois da resposta (HTML) */
  e: string;
}
export interface ExMultipla extends Base { t: 'mc'; o: string[]; a: number }
export interface ExCompletar extends Base { t: 'fill'; a: string[] }
export interface ExVerdadeiroFalso extends Base { t: 'vf'; a: boolean }
export interface ExErro extends Base { t: 'erro'; frase: string[]; a: number; correcao: string }
export interface ExOrdem extends Base { t: 'ordem'; a: string[] }
export interface ExDitado extends Base { t: 'dit'; palavra: string; dica: string }

export type Exercicio = ExMultipla | ExCompletar | ExVerdadeiroFalso | ExErro | ExOrdem | ExDitado;
export type TipoExercicio = Exercicio['t'];

export interface Topico { h: string; p: string }

export interface Modulo {
  id: string;
  titulo: string;
  nivel: Nivel;
  /** só no nível Superior */
  area?: Area;
  icone: string;
  cor: string;
  resumo: string;
  teoria: Topico[];
  exercicios: Exercicio[];
}

export const NOME_TIPO: Record<TipoExercicio, string> = {
  mc: 'Escolha a resposta',
  fill: 'Complete',
  vf: 'Verdadeiro ou falso?',
  erro: 'Encontre o erro',
  ordem: 'Ordene a frase',
  dit: 'Ditado',
};

import type { Exercicio } from '../content/tipos';
import { normaliza, semAcento } from '../lib/texto';

export type Resposta = number | string | boolean | string[];

export interface Resultado {
  certo: boolean;
  /** errou só por acento */
  quase: boolean;
  /** texto da resposta certa, para mostrar */
  respostaCerta: string;
}

export function respostaCerta(ex: Exercicio): string {
  switch (ex.t) {
    case 'mc': return ex.o[ex.a];
    case 'fill': return ex.a[0];
    case 'vf': return ex.a ? 'Verdadeiro' : 'Falso';
    case 'erro': return `"${ex.frase[ex.a]}" → ${ex.correcao}`;
    case 'ordem': return ex.a.join(' ');
    case 'dit': return ex.palavra;
  }
}

export function corrigir(ex: Exercicio, r: Resposta): Resultado {
  const base = { quase: false, respostaCerta: respostaCerta(ex) };
  switch (ex.t) {
    case 'mc': case 'erro': return { ...base, certo: r === ex.a };
    case 'vf': return { ...base, certo: r === ex.a };
    case 'ordem': return { ...base, certo: Array.isArray(r) && r.join(' ') === ex.a.join(' ') };
    case 'fill': case 'dit': {
      const aceitas = ex.t === 'dit' ? [ex.palavra] : ex.a;
      const txt = String(r);
      const certo = aceitas.some((a) => normaliza(a) === normaliza(txt));
      const quase = !certo && aceitas.some((a) => semAcento(normaliza(a)) === semAcento(normaliza(txt)));
      return { ...base, certo, quase };
    }
  }
}

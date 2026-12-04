import { z } from 'zod';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { Exercicio } from '../content/tipos';
import { BETAS, criarCliente, ErroIA, FALLBACKS, mensagemErro, modelo, sistemaComCache, verificarRecusa } from './cliente';

/* Formato plano (todos os campos sempre presentes) para a saída estruturada; depois vira Exercicio. */
const EsquemaGerado = z.object({
  exercicios: z.array(z.object({
    tipo: z.enum(['mc', 'vf', 'erro', 'ordem', 'fill']),
    enunciado: z.string().describe('pergunta; em "fill" e "mc" pode usar ___ para a lacuna'),
    opcoes: z.array(z.string()).describe('mc: 3 ou 4 opções distintas; outros tipos: []'),
    indice_correto: z.number().int().describe('mc: índice da opção certa; outros: 0'),
    verdadeiro: z.boolean().describe('vf: se a afirmação é verdadeira; outros: false'),
    frase: z.array(z.string()).describe('erro: frase dividida em palavras, com exatamente UM erro; outros: []'),
    indice_erro: z.number().int().describe('erro: índice da palavra errada; outros: 0'),
    correcao: z.string().describe('erro: forma correta da palavra; outros: ""'),
    palavras_em_ordem: z.array(z.string()).describe('ordem: frase correta dividida em 4 a 8 palavras, sem palavras repetidas; outros: []'),
    respostas_aceitas: z.array(z.string()).describe('fill: respostas aceitas (com acentos corretos); outros: []'),
    explicacao: z.string().describe('explicação curta da regra (1 ou 2 frases)'),
  })),
});

const esc = (t: string) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));

/** Converte e valida; descarta o que vier inconsistente. */
function converter(lista: z.infer<typeof EsquemaGerado>['exercicios'], prefixo: string): Exercicio[] {
  const res: Exercicio[] = [];
  lista.forEach((g, i) => {
    const base = { id: `${prefixo}-${i}`, q: g.enunciado.trim(), e: esc(g.explicacao.trim()) };
    if (!base.q || !base.e) return;
    if (g.tipo === 'mc' && g.opcoes.length >= 2 && g.indice_correto >= 0 && g.indice_correto < g.opcoes.length && new Set(g.opcoes).size === g.opcoes.length)
      res.push({ ...base, t: 'mc', o: g.opcoes, a: g.indice_correto });
    else if (g.tipo === 'vf') res.push({ ...base, t: 'vf', a: g.verdadeiro });
    else if (g.tipo === 'erro' && g.frase.length >= 3 && g.indice_erro >= 0 && g.indice_erro < g.frase.length && g.correcao)
      res.push({ ...base, q: base.q || 'Toque na palavra com erro.', t: 'erro', frase: g.frase, a: g.indice_erro, correcao: g.correcao });
    else if (g.tipo === 'ordem' && g.palavras_em_ordem.length >= 3 && new Set(g.palavras_em_ordem).size === g.palavras_em_ordem.length)
      res.push({ ...base, t: 'ordem', a: g.palavras_em_ordem });
    else if (g.tipo === 'fill' && g.respostas_aceitas.length) res.push({ ...base, t: 'fill', a: g.respostas_aceitas });
  });
  return res;
}

export async function gerarExercicios(tema: string, nivel: string, quantidade: number, signal?: AbortSignal): Promise<Exercicio[]> {
  try {
    const msg = await criarCliente().beta.messages.parse({
      model: modelo(),
      max_tokens: 16000,
      betas: [...BETAS],
      fallbacks: FALLBACKS,
      system: sistemaComCache(),
      output_config: { effort: 'medium', format: betaZodOutputFormat(EsquemaGerado) },
      messages: [{
        role: 'user',
        content: `Crie ${quantidade} exercícios inéditos de português sobre: "${tema}". Nível: ${nivel}.
- Misture os tipos: múltipla escolha (mc), verdadeiro ou falso (vf), encontre o erro (erro), ordene a frase (ordem) e complete (fill).
- Cada exercício deve ter uma única resposta correta pela norma-padrão brasileira, sem ambiguidade.
- Frases naturais, do cotidiano brasileiro. Nada de pegadinhas injustas.
- Preencha os campos que não se aplicam ao tipo com valores vazios ([], "", 0 ou false).`,
      }],
    }, { signal });
    verificarRecusa(msg);
    const lista = msg.parsed_output?.exercicios ?? [];
    const ex = converter(lista, `ia-${Date.now().toString(36)}`);
    if (!ex.length) throw new ErroIA('A IA não gerou exercícios válidos. Tente outro tema.');
    return ex;
  } catch (e) {
    throw new ErroIA(mensagemErro(e));
  }
}

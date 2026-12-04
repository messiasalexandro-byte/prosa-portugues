import { z } from 'zod';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { BETAS, criarCliente, ErroIA, FALLBACKS, mensagemErro, modelo, sistemaComCache, verificarRecusa } from './cliente';

export const CATEGORIAS = ['ortografia', 'acentuação', 'crase', 'concordância', 'regência', 'pontuação', 'colocação pronominal', 'verbo', 'estilo', 'outro'] as const;

export const EsquemaCorrecao = z.object({
  erros: z.array(z.object({
    trecho: z.string().describe('trecho exato do texto original, copiado sem alteração'),
    correcao: z.string().describe('como o trecho deve ficar'),
    categoria: z.enum(CATEGORIAS),
    regra: z.string().describe('nome curto da regra, ex.: "Crase antes de hora"'),
    explicacao: z.string().describe('explicação didática em 1 ou 2 frases'),
  })),
  texto_corrigido: z.string().describe('o texto inteiro já corrigido'),
  nota_clareza: z.number().int().describe('clareza do texto, de 0 a 10'),
  comentario_geral: z.string().describe('2 ou 3 frases de retorno geral, com um elogio sincero e a principal dica'),
});
export type Correcao = z.infer<typeof EsquemaCorrecao>;

export async function corrigirTexto(texto: string, signal?: AbortSignal): Promise<Correcao> {
  try {
    const msg = await criarCliente().beta.messages.parse({
      model: modelo(),
      max_tokens: 16000,
      betas: [...BETAS],
      fallbacks: FALLBACKS,
      system: sistemaComCache(),
      output_config: { effort: 'medium', format: betaZodOutputFormat(EsquemaCorrecao) },
      messages: [{
        role: 'user',
        content: `Revise o texto abaixo segundo a norma-padrão do português brasileiro.
- Liste cada problema separadamente; "trecho" deve aparecer exatamente igual no texto original (curto, só as palavras necessárias).
- Inclua problemas de estilo (pleonasmo, ambiguidade, repetição) apenas quando prejudicarem a clareza.
- Não reescreva o estilo da pessoa além do necessário.
- Se não houver erros, devolva a lista vazia.

<texto>
${texto}
</texto>`,
      }],
    }, { signal });
    verificarRecusa(msg);
    if (!msg.parsed_output) throw new ErroIA('A IA não devolveu a correção no formato esperado. Tente de novo.');
    return msg.parsed_output;
  } catch (e) {
    throw new ErroIA(mensagemErro(e));
  }
}

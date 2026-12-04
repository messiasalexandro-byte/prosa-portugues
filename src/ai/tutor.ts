import type { BetaMessageParam } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import type { Exercicio } from '../content/tipos';
import { respostaCerta, type Resposta } from '../domain/correcao';
import { stripHtml } from '../lib/texto';
import { BETAS, criarCliente, ErroIA, FALLBACKS, mensagemErro, modelo, sistemaComCache, verificarRecusa } from './cliente';

export type MensagemChat = { papel: 'eu' | 'ia'; texto: string };

async function transmitir(messages: BetaMessageParam[], onTexto: (t: string) => void, signal?: AbortSignal) {
  try {
    const stream = criarCliente().beta.messages.stream({
      model: modelo(),
      max_tokens: 8000,
      betas: [...BETAS],
      fallbacks: FALLBACKS,
      system: sistemaComCache(),
      output_config: { effort: 'low' },
      messages,
    }, { signal });
    stream.on('text', (_delta, snapshot) => onTexto(snapshot));
    const msg = await stream.finalMessage();
    verificarRecusa(msg);
    return msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  } catch (e) {
    throw new ErroIA(mensagemErro(e));
  }
}

/** Conversa com o tutor (streaming). */
export function conversar(historico: MensagemChat[], onTexto: (t: string) => void, signal?: AbortSignal) {
  const messages: BetaMessageParam[] = historico.map((m) => ({ role: m.papel === 'eu' ? 'user' : 'assistant', content: m.texto }));
  return transmitir(messages, onTexto, signal);
}

function descreverResposta(ex: Exercicio, r: Resposta | null) {
  if (r === null) return '(sem resposta)';
  switch (ex.t) {
    case 'mc': return ex.o[r as number] ?? String(r);
    case 'vf': return r ? 'Verdadeiro' : 'Falso';
    case 'erro': return `marcou a palavra "${ex.frase[r as number]}"`;
    case 'ordem': return (r as string[]).join(' ');
    default: return String(r);
  }
}

/** "Explique melhor": aprofunda a regra por trás de uma questão. */
export function explicarQuestao(ex: Exercicio, r: Resposta | null, certo: boolean, onTexto: (t: string) => void, signal?: AbortSignal) {
  const enunciado = ex.t === 'erro' ? `${ex.q} Frase: "${ex.frase.join(' ')}"` : ex.t === 'dit' ? `Ditado da palavra "${ex.palavra}"` : ex.q;
  const opcoes = ex.t === 'mc' ? `\nOpções: ${ex.o.join(' | ')}` : '';
  const pedido = `Um aluno respondeu a este exercício e ${certo ? 'acertou' : 'errou'}.
Exercício: ${enunciado}${opcoes}
Resposta do aluno: ${descreverResposta(ex, r)}
Resposta correta: ${respostaCerta(ex)}
Explicação curta do app: ${stripHtml(ex.e)}

Explique a regra com mais profundidade, em até 180 palavras: por que a resposta certa é essa${certo ? '' : ', onde o raciocínio do aluno provavelmente falhou'}, mais 2 exemplos novos e um truque para memorizar.`;
  return transmitir([{ role: 'user', content: pedido }], onTexto, signal);
}

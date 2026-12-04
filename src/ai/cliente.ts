/* Cliente da API do Claude rodando direto no navegador, com a chave da própria pessoa. */
import Anthropic, {
  APIConnectionError, APIUserAbortError, AuthenticationError, BadRequestError, OverloadedError,
  PaymentRequiredError, PermissionDeniedError, RateLimitError,
} from '@anthropic-ai/sdk';
import type { BetaMessage } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { useAjustes } from '../store/ajustes';

export class ErroIA extends Error {}

/** Recusa por segurança: a API refaz no modelo de reserva automaticamente (fallbacks "default"). */
export const BETAS = ['server-side-fallback-2026-07-01'] as const;
export const FALLBACKS = 'default' as const;

export function criarCliente(apiKey = useAjustes.getState().apiKey) {
  if (!apiKey) throw new ErroIA('Cadastre sua chave da API da Anthropic no Assistente para usar a IA.');
  // dangerouslyAllowBrowser: a chave é da própria pessoa e fica só no aparelho dela.
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 });
}
export const modelo = () => useAjustes.getState().modelo;

export const SISTEMA = `Você é o professor de português do app Prosa: especialista na norma-padrão do português brasileiro, já com o Novo Acordo Ortográfico, e excelente didata.
Regras:
- Responda sempre em português do Brasil, com ortografia e acentuação impecáveis.
- Seja claro e direto: regra → exemplo certo → exemplo errado (quando ajudar) → dica para lembrar.
- Quando um uso for comum na fala mas evitado na escrita formal, diga isso com respeito, sem tratar a fala como "errada".
- Se houver divergência entre gramáticos, mencione as duas posições.
- Não invente regras. Se não tiver certeza, diga.
- Use Markdown simples (negrito, listas curtas). Nada de tabelas largas.`;

export const sistemaComCache = () => [{ type: 'text' as const, text: SISTEMA, cache_control: { type: 'ephemeral' as const } }];

export function verificarRecusa(m: BetaMessage) {
  if (m.stop_reason === 'refusal') throw new ErroIA('A IA preferiu não responder a esse pedido. Tente reformular.');
  if (m.stop_reason === 'max_tokens') throw new ErroIA('A resposta ficou longa demais. Tente com um texto menor.');
}

/** Traduz os erros do SDK em mensagens úteis. */
export function mensagemErro(e: unknown): string {
  if (e instanceof ErroIA) return e.message;
  if (e instanceof APIUserAbortError) return 'Cancelado.';
  if (e instanceof AuthenticationError) return 'Chave inválida. Confira a chave da API no Assistente.';
  if (e instanceof PermissionDeniedError) return 'Sua chave não tem permissão para este modelo. Tente outro modelo nos ajustes do Assistente.';
  if (e instanceof PaymentRequiredError) return 'Sua conta da Anthropic está sem créditos. Adicione créditos no Console da Anthropic.';
  if (e instanceof RateLimitError) return 'Muitas solicitações seguidas. Espere um minuto e tente de novo.';
  if (e instanceof OverloadedError) return 'O serviço está sobrecarregado agora. Tente de novo em instantes.';
  if (e instanceof BadRequestError) return /credit/i.test(e.message) ? 'Sua conta da Anthropic está sem créditos.' : 'Pedido inválido para a IA. Tente reformular.';
  if (e instanceof APIConnectionError) return 'Sem conexão com a internet. A IA precisa de internet; o resto do app funciona offline.';
  return 'Não foi possível falar com a IA agora. Tente de novo.';
}

/** Testa a chave com um pedido mínimo. */
export async function testarChave(apiKey: string) {
  const c = criarCliente(apiKey);
  await c.models.retrieve(modelo());
}

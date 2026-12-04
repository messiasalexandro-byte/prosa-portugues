import { useAjustes } from '../store/ajustes';

let vozPt: SpeechSynthesisVoice | null = null;
function carregar() {
  const vozes = window.speechSynthesis?.getVoices() ?? [];
  vozPt = vozes.find((v) => v.lang === 'pt-BR') ?? vozes.find((v) => /^pt/i.test(v.lang)) ?? null;
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  carregar();
  speechSynthesis.addEventListener?.('voiceschanged', carregar);
}
export const temVoz = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function falar(texto: string, lento = false) {
  if (!temVoz()) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = 'pt-BR';
  if (vozPt) u.voice = vozPt;
  const v = useAjustes.getState().vozVelocidade;
  u.rate = lento ? v * 0.65 : v;
  speechSynthesis.speak(u);
  return true;
}
export const calar = () => { if (temVoz()) speechSynthesis.cancel(); };

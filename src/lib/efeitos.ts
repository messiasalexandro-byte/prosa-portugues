import { useAjustes } from '../store/ajustes';

/* Sons curtos gerados na hora (sem arquivos) e vibração. */
let ctx: AudioContext | undefined;
function tom(freqs: number[], dur = 0.09) {
  if (!useAjustes.getState().som) return;
  try {
    ctx ??= new AudioContext();
    freqs.forEach((f, i) => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t = ctx!.currentTime + i * dur;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.6);
      o.connect(g).connect(ctx!.destination);
      o.start(t);
      o.stop(t + dur * 1.8);
    });
  } catch { /* sem áudio */ }
}
const vibrar = (p: number | number[]) => { if (useAjustes.getState().vibracao) navigator.vibrate?.(p); };

export const efeitos = {
  certo: () => { tom([660, 880]); vibrar(15); },
  erro: () => { tom([220, 180], 0.12); vibrar([40, 40, 40]); },
  fim: () => tom([523, 659, 784, 1047], 0.11),
  toque: () => vibrar(8),
};

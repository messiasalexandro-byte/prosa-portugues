import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Tema = 'auto' | 'claro' | 'escuro';
export type ModeloIA = 'claude-opus-5-5' | 'claude-sonnet-5-5' | 'claude-haiku-5-5';

export const MODELOS: { v: ModeloIA; nome: string; desc: string }[] = [
  { v: 'claude-opus-5-5', nome: 'Opus 5.5', desc: 'O mais capaz (recomendado)' },
  { v: 'claude-sonnet-5-5', nome: 'Sonnet 5.5', desc: 'Equilíbrio entre qualidade e custo' },
  { v: 'claude-haiku-5-5', nome: 'Haiku 5.5', desc: 'O mais rápido e barato' },
];

interface Ajustes {
  tema: Tema;
  som: boolean;
  vibracao: boolean;
  vozVelocidade: number;
  /** chave da API da Anthropic — fica só neste aparelho e não entra no backup */
  apiKey: string;
  modelo: ModeloIA;
  set: (p: Partial<Omit<Ajustes, 'set'>>) => void;
}

export const useAjustes = create<Ajustes>()(
  persist(
    (set) => ({
      tema: 'auto', som: true, vibracao: true, vozVelocidade: 0.9, apiKey: '', modelo: 'claude-opus-5-5',
      set: (p) => set(p),
    }),
    { name: 'prosa:ajustes' },
  ),
);

export function aplicarTema(tema: Tema) {
  const escuro = tema === 'escuro' || (tema === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', escuro);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', escuro ? '#0B0D12' : '#F6F7F9');
}

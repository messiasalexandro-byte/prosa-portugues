import { create } from 'zustand';

/* Avisos rápidos (toasts). */
export interface Aviso { id: number; texto: string; icone?: string }
interface Estado { avisos: Aviso[]; avisar: (texto: string, icone?: string) => void; remover: (id: number) => void }
let n = 0;
export const useAvisos = create<Estado>((set, get) => ({
  avisos: [],
  avisar: (texto, icone) => {
    const id = ++n;
    set({ avisos: [...get().avisos.slice(-2), { id, texto, icone }] });
    setTimeout(() => get().remover(id), 3200);
  },
  remover: (id) => set({ avisos: get().avisos.filter((a) => a.id !== id) }),
}));
export const avisar = (texto: string, icone?: string) => useAvisos.getState().avisar(texto, icone);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Exercicio } from '../content/tipos';
import { hoje } from '../lib/datas';
import { novasConquistas, type Conquista } from '../domain/conquistas';
import { migrarV1 } from '../domain/migracao';
import { atualizarItem } from '../domain/srs';
import { estadoInicial, type EstadoProgresso } from '../domain/tipos';

export const CHAVE_PROGRESSO = 'prosa:v2';

/** Na primeira abertura do 2.0, traz o progresso salvo pelo 1.0. */
function estadoDePartida(): EstadoProgresso {
  try {
    if (!localStorage.getItem(CHAVE_PROGRESSO)) {
      const v1 = localStorage.getItem('prosa:v1');
      if (v1) return migrarV1(JSON.parse(v1), hoje());
    }
  } catch { /* sem acesso ao armazenamento */ }
  return estadoInicial(hoje());
}

export interface FimSessao {
  xp: number;
  pct: number;
  modulo?: string;
  recorde?: { tipo: keyof EstadoProgresso['recordes']; valor: number };
}
export interface ResultadoFim { bateuMeta: boolean; novas: Conquista[]; recordeNovo: boolean; concluiuModulo: boolean }

interface Acoes {
  comecar: (nome: string, meta: number) => void;
  setNome: (nome: string) => void;
  setMeta: (meta: number) => void;
  marcarTeoria: (modulo: string) => void;
  responder: (ex: Exercicio, certo: boolean, contaNaRevisao?: boolean) => void;
  concluirSessao: (f: FimSessao) => ResultadoFim;
  guardarExerciciosIA: (lista: (Exercicio & { modulo?: string })[]) => void;
  importar: (s: EstadoProgresso) => void;
  zerar: () => void;
}

export const useProgresso = create<EstadoProgresso & Acoes>()(
  persist(
    (set, get) => ({
      ...estadoDePartida(),

      comecar: (nome, meta) => set({ nome, meta, boasVindas: true }),
      setNome: (nome) => set({ nome }),
      setMeta: (meta) => set({ meta }),
      marcarTeoria: (id) => set((s) => ({ modulos: { ...s.modulos, [id]: { ...{ melhor: 0, vezes: 0 }, ...s.modulos[id], teoria: true } } })),

      responder: (ex, certo, contaNaRevisao = true) => set((s) => {
        const h = hoje();
        const dia = s.hist[h] ?? { ok: 0, tot: 0 };
        const tipo = s.porTipo[ex.t] ?? { ok: 0, tot: 0 };
        const revisao = { ...s.revisao };
        if (contaNaRevisao) {
          const novo = atualizarItem(revisao[ex.id], certo, h);
          if (novo) revisao[ex.id] = novo; else delete revisao[ex.id];
        }
        return {
          hist: { ...s.hist, [h]: { ok: dia.ok + (certo ? 1 : 0), tot: dia.tot + 1 } },
          porTipo: { ...s.porTipo, [ex.t]: { ok: tipo.ok + (certo ? 1 : 0), tot: tipo.tot + 1 } },
          acertados: certo ? { ...s.acertados, [ex.id]: 1 } : s.acertados,
          revisao,
        };
      }),

      concluirSessao: ({ xp, pct, modulo, recorde }) => {
        const h = hoje();
        const antes = get();
        const metaAntes = (antes.dias[h] ?? 0) >= antes.meta;
        let concluiuModulo = false;
        let recordeNovo = false;
        set((s) => {
          const modulos = { ...s.modulos };
          if (modulo) {
            const p = modulos[modulo] ?? { teoria: false, melhor: 0, vezes: 0 };
            concluiuModulo = p.melhor < 70 && pct >= 70;
            modulos[modulo] = { ...p, melhor: Math.max(p.melhor, pct), vezes: p.vezes + 1 };
          }
          const recordes = { ...s.recordes };
          if (recorde && recorde.valor > recordes[recorde.tipo]) { recordes[recorde.tipo] = recorde.valor; recordeNovo = recorde.valor > 0; }
          return {
            xp: s.xp + xp,
            dias: { ...s.dias, [h]: (s.dias[h] ?? 0) + xp },
            sessoes: s.sessoes + 1,
            perfeitas: s.perfeitas + (pct === 100 ? 1 : 0),
            modulos, recordes,
          };
        });
        const depois = get();
        const novas = novasConquistas(depois, h);
        if (novas.length) set((s) => ({ conquistas: { ...s.conquistas, ...Object.fromEntries(novas.map((c) => [c.id, h])) } }));
        return { bateuMeta: !metaAntes && (depois.dias[h] ?? 0) >= depois.meta, novas, recordeNovo, concluiuModulo };
      },

      guardarExerciciosIA: (lista) => set((s) => {
        const todos = { ...s.exerciciosIA, ...Object.fromEntries(lista.map((e) => [e.id, e])) };
        const ids = Object.keys(todos);
        for (const id of ids.slice(0, Math.max(0, ids.length - 300))) delete todos[id];
        return { exerciciosIA: todos };
      }),

      importar: (novo) => set({ ...estadoInicial(hoje()), ...novo, versao: 2 }),
      zerar: () => set({ ...estadoInicial(hoje()) }),
    }),
    { name: CHAVE_PROGRESSO, version: 2 },
  ),
);

/** Só os dados (sem as funções), para backup. */
export function dadosProgresso(): EstadoProgresso {
  const s = useProgresso.getState();
  const { comecar: _1, setNome: _2, setMeta: _3, marcarTeoria: _4, responder: _5, concluirSessao: _6, guardarExerciciosIA: _7, importar: _8, zerar: _9, ...dados } = s;
  return dados;
}

// Grava já na primeira abertura o progresso migrado do 1.0 (o persist só grava após uma mudança).
try {
  if (!localStorage.getItem(CHAVE_PROGRESSO) && localStorage.getItem('prosa:v1')) useProgresso.setState({});
} catch { /* sem acesso ao armazenamento */ }

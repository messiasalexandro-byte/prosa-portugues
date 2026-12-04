import { describe, expect, it } from 'vitest';
import { MODULOS } from './modulos';
import { AREAS, NIVEIS } from './tipos';
import { DITADO } from './ditado';
import { DUVIDAS } from './duvidas';

const todos = MODULOS.flatMap((m) => m.exercicios.map((e) => ({ m: m.id, e })));

describe('conteúdo', () => {
  it('tem 30 módulos com ids únicos e todos os níveis', () => {
    expect(MODULOS).toHaveLength(30);
    expect(new Set(MODULOS.map((m) => m.id)).size).toBe(30);
    expect(new Set(MODULOS.map((m) => m.nivel))).toEqual(new Set(NIVEIS));
  });
  it('módulos do Superior têm área, e só eles', () => {
    for (const m of MODULOS) expect(!!m.area, m.id).toBe(m.nivel === 'Superior');
    expect(new Set(MODULOS.filter((m) => m.area).map((m) => m.area))).toEqual(new Set(AREAS));
  });
  it('não há exercício idêntico repetido', () => {
    const qs = todos.map(({ e: { id: _id, e: _expl, ...resto } }) => JSON.stringify(resto));
    expect(new Set(qs).size).toBe(qs.length);
  });
  it('ids de exercícios são únicos', () => {
    const ids = todos.map((x) => x.e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('todo módulo tem teoria e ao menos 10 exercícios', () => {
    for (const m of MODULOS) {
      expect(m.teoria.length, m.id).toBeGreaterThan(0);
      expect(m.exercicios.length, m.id).toBeGreaterThanOrEqual(10);
    }
  });
  it.each(todos.map((x) => [x.e.id, x.e] as const))('%s é consistente', (_id, e) => {
    expect(e.e.trim().length).toBeGreaterThan(0);
    expect(e.q.trim().length).toBeGreaterThan(0);
    if (e.t === 'mc') {
      expect(e.a).toBeGreaterThanOrEqual(0);
      expect(e.a).toBeLessThan(e.o.length);
      expect(new Set(e.o).size).toBe(e.o.length);
    }
    if (e.t === 'fill') expect(e.a.length).toBeGreaterThan(0);
    if (e.t === 'erro') {
      expect(e.a).toBeGreaterThanOrEqual(0);
      expect(e.a).toBeLessThan(e.frase.length);
      expect(e.correcao.length).toBeGreaterThan(0);
    }
    if (e.t === 'ordem') {
      expect(e.a.length).toBeGreaterThanOrEqual(3);
      expect(new Set(e.a).size).toBe(e.a.length); // palavras repetidas tornariam a ordem ambígua
    }
  });
  it('ditado e dúvidas estão preenchidos', () => {
    expect(DITADO.length).toBe(40);
    expect(DUVIDAS.length).toBeGreaterThanOrEqual(30);
  });
});

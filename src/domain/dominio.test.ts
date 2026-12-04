import { describe, expect, it } from 'vitest';
import { atualizarItem, pendentes } from './srs';
import { nivelDe, ofensiva, xpDoNivel, xpSemana } from './xp';
import { migrarV1 } from './migracao';
import { corrigir } from './correcao';
import type { Exercicio } from '../content/tipos';

const H = '2026-12-04';

describe('repetição espaçada', () => {
  it('erro cria item para amanhã; acertos espaçam e dominam', () => {
    let i = atualizarItem(undefined, false, H)!;
    expect(i.prox).toBe('2026-12-05');
    i = atualizarItem(i, true, H)!; expect(i.int).toBe(1);
    i = atualizarItem(i, true, H)!; expect(i.int).toBe(3);
    i = atualizarItem(i, true, H)!; expect(i.int).toBeGreaterThan(3);
    let n = 0; let it: typeof i | undefined = i;
    while (it && n++ < 10) it = atualizarItem(it, true, H);
    expect(it).toBeUndefined();
  });
  it('acerto sem erro anterior não entra na revisão', () => {
    expect(atualizarItem(undefined, true, H)).toBeUndefined();
  });
  it('pendentes considera a data', () => {
    expect(pendentes({ a: { ef: 2.5, int: 1, rep: 0, prox: H, erros: 1 }, b: { ef: 2.5, int: 1, rep: 0, prox: '2026-12-09', erros: 1 } }, H)).toEqual(['a']);
  });
});

describe('xp e ofensiva', () => {
  it('ofensiva conta até ontem se hoje não praticou', () => {
    expect(ofensiva({ '2026-12-03': 10, '2026-12-02': 5 }, H)).toBe(2);
    expect(ofensiva({ [H]: 10, '2026-12-03': 10, '2026-12-01': 5 }, H)).toBe(2);
    expect(ofensiva({}, H)).toBe(0);
  });
  it('níveis', () => {
    expect(nivelDe(0)).toBe(1);
    expect(nivelDe(xpDoNivel(3))).toBe(3);
    expect(nivelDe(xpDoNivel(3) - 1)).toBe(2);
  });
  it('xp da semana', () => {
    expect(xpSemana({ [H]: 10, '2026-11-28': 5, '2026-11-27': 99 }, H)).toBe(15);
    expect(xpSemana({ '2026-11-27': 99 }, H, 1)).toBe(99);
  });
});

describe('migração do 1.0', () => {
  it('preserva xp, dias, módulos, erros e recordes', () => {
    const s = migrarV1({ nome: 'Messias', meta: 100, boasVindas: true, xp: 340, dias: { [H]: 60 },
      modulos: { crase: { teoria: true, melhor: 80, vezes: 2 } }, erros: { cr1: { caixa: 1, prox: '2026-12-07' } },
      acertos: 7, respondidas: 10, sessoes: 3, perfeitas: 1, ditadoMelhor: 6, relampagoMelhor: 12 }, H);
    expect(s).toMatchObject({ nome: 'Messias', meta: 100, boasVindas: true, xp: 340, sessoes: 3, perfeitas: 1, versao: 2 });
    expect(s.dias[H]).toBe(60);
    expect(s.modulos.crase).toEqual({ teoria: true, melhor: 80, vezes: 2 });
    expect(s.revisao.cr1.prox).toBe('2026-12-07');
    expect(s.recordes).toEqual({ relampago: 12, ditado: 6, simulado: 0 });
    expect(s.porTipo.mc).toEqual({ ok: 7, tot: 10 });
  });
});

describe('correção', () => {
  const fill: Exercicio = { id: 'x', t: 'fill', q: '', e: '', a: ['pôr'] };
  it('acento conta e "quase" é detectado', () => {
    expect(corrigir(fill, 'Pôr').certo).toBe(true);
    const r = corrigir(fill, 'por');
    expect(r.certo).toBe(false);
    expect(r.quase).toBe(true);
  });
  it('ordem e vf', () => {
    expect(corrigir({ id: 'o', t: 'ordem', q: '', e: '', a: ['Não', 'me', 'diga'] }, ['Não', 'me', 'diga']).certo).toBe(true);
    expect(corrigir({ id: 'o', t: 'ordem', q: '', e: '', a: ['Não', 'me', 'diga'] }, ['Não', 'diga', 'me']).certo).toBe(false);
    expect(corrigir({ id: 'v', t: 'vf', q: '', e: '', a: false }, false).certo).toBe(true);
  });
});

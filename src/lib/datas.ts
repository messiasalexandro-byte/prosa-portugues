/** Datas no formato AAAA-MM-DD, no fuso do aparelho. */
export const chaveData = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const hoje = () => chaveData(new Date());
export function somaDias(n: number, base: string = hoje()) {
  const [a, m, d] = base.split('-').map(Number);
  const dt = new Date(a, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return chaveData(dt);
}
export const DIAS_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export function dataDe(k: string) {
  const [a, m, d] = k.split('-').map(Number);
  return new Date(a, m - 1, d);
}

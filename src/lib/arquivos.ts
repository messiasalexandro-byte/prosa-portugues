import { dadosProgresso } from '../store/progresso';
import { hoje } from './datas';

export function baixar(nome: string, conteudo: string, tipo: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  a.download = nome;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Backup do progresso. A chave da API nunca entra aqui. */
export const exportarBackup = () => baixar(`prosa-backup-${hoje()}.json`, JSON.stringify(dadosProgresso(), null, 2), 'application/json');

/** Evento diário recorrente para o calendário do celular (lembrete de estudo). */
export function lembreteIcs(hora: string) {
  const [h, m] = hora.split(':');
  const d = hoje().replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Prosa//PT-BR', 'BEGIN:VEVENT',
    `UID:prosa-lembrete-${d}@prosa`, `DTSTAMP:${d}T000000`,
    `DTSTART:${d}T${h}${m}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY',
    'SUMMARY:Praticar português no Prosa', 'DESCRIPTION:Cinco minutos por dia: https://messiasalexandro-byte.github.io/prosa-portugues/',
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de praticar português!', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  baixar('lembrete-prosa.ics', ics, 'text/calendar');
}

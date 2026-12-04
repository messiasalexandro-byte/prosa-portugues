/* Guarda o convite de instalação do navegador (Android/Chrome) para oferecer um botão "Instalar". */
import { create } from 'zustand';

interface EventoInstalar extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export const useInstalar = create<{ evento: EventoInstalar | null; instalado: boolean }>(() => ({
  evento: null,
  instalado: typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches,
}));

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); useInstalar.setState({ evento: e as EventoInstalar }); });
  window.addEventListener('appinstalled', () => useInstalar.setState({ evento: null, instalado: true }));
}

export async function instalar() {
  const e = useInstalar.getState().evento;
  if (!e) return false;
  await e.prompt();
  const { outcome } = await e.userChoice;
  useInstalar.setState({ evento: null, instalado: outcome === 'accepted' });
  return outcome === 'accepted';
}

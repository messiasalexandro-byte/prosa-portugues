/* Ponte do Prosa 1.0 para o 2.0: o service worker antigo se substitui por este,
   apaga o cache do 1.0, se desregistra e recarrega a página — o 2.0 registra o seu (sw.js). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    await caches.delete('prosa-v1');
    await self.registration.unregister();
    const janelas = await self.clients.matchAll({ type: 'window' });
    janelas.forEach((j) => j.navigate(j.url));
  })());
});

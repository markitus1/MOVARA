const LEGACY_CACHE_PREFIX = 'training-lab-';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const scope = new URL(self.registration.scope);
    const cacheNames = await caches.keys();
    const legacyCaches = cacheNames.filter((name) => name.startsWith(LEGACY_CACHE_PREFIX));
    await Promise.all(legacyCaches.map((name) => caches.delete(name)));

    await self.registration.unregister();

    const clientsInScope = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true,
    });
    const affectedClients = clientsInScope.filter((client) => {
      try {
        const clientUrl = new URL(client.url);
        return clientUrl.origin === scope.origin && clientUrl.pathname.startsWith(scope.pathname);
      } catch {
        return false;
      }
    });

    await Promise.all(affectedClients.map(async (client) => {
      try {
        await client.navigate(client.url);
      } catch {
        // The registration is already removed; a closed tab needs no further action.
      }
    }));
  })());
});

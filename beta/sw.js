/* Minimal service worker: lets the platform be installed as an app. It does not cache anything, so updates appear at once. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

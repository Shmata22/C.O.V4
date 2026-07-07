const CACHE_NAME = 'stats-cov-pwa-COV83';
const CACHEABLE_EXTERNAL_ORIGINS = new Set(['https://www.gstatic.com']);

const APP_ASSETS = [
  './',
  './index.html',
  './styles.css?v=COV83',
  './app.js?v=COV83',
  './manifest.webmanifest?v=COV83',
  './icon-192.png',
  './icon-512.png',
  './logo-cov.webp',
  './MaillotDomicile.webp',
  './MaillotExterier.webp',
  './MaillotThird.webp',
  './Avatar_N1.webp',
  './Avatar_N2.webp',
  './Avatar_B1.webp',
  './Avatar_B2.webp',
  './Avatar_J1.webp',
  './Avatar_J2.webp',
  './Avatar_BG1.webp',
  './Avatar_BG2.webp',
  './Avatar_G1.webp',
  './Avatar_G2.webp',
  './Avatar_JG1.webp',
  './Avatar_JG2.webp',
  './MVP_B1.webp',
  './MVP_B2.webp',
  './MVP_J1.webp',
  './MVP_J2.webp',
  './MVP_1.webp',
  './MVP_2.webp',
  './ChampionTrophy.webp',
  './Champion_1.webp',
  './Champion_2.webp',
  './GoldenBootTrophy.webp',
  './MVPTrophy.webp',
  './Scorer_1.webp',
  './Scorer_2.webp',
  './PlaymakerTrophy.webp',
  './Playmaker_1.webp',
  './Playmaker_2.webp',
  './CupWinnerWhite.webp',
  './CupWinnerBlack.webp',
  './WinCup_N1.webp',
  './WinCup_N2.webp',
  './UclWinner_N1.webp',
  './UclWinner_N2.webp',
  './SuperCup_N1.webp',
  './SuperCup_N2.webp',
  './ModelCompo.webp',
  './Terrain.webp',
  './PlayerCardTemplate.webp',
  './BallonOrCardTemplate.webp',
  './TrophyRoomShowcase.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

function shouldRuntimeCache(request) {
  if (request.method !== 'GET') return false;
  const url = new URL(request.url);
  return url.origin === self.location.origin || CACHEABLE_EXTERNAL_ORIGINS.has(url.origin);
}

self.addEventListener('fetch', (event) => {
  if (!shouldRuntimeCache(event.request)) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => (
      fetch(event.request).then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached)
    ))
  );
});

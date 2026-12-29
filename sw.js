/* INWARD service worker
 * - 앱 화면(index.html): 항상 네트워크 먼저. 오프라인이거나 응답이 늦을 때만 저장본을 보여 줌.
 *   그래서 새 버전을 배포하면 다음에 앱을 열 때 바로 반영되고, 옛 화면이 계속 남지 않음.
 * - 아이콘·매니페스트: 저장본을 바로 쓰고 뒤에서 새로 받아 둠.
 * - 버전이 붙은 CDN 파일(Tailwind, supabase-js, Pretendard): 한 번 받으면 저장본 사용.
 * - Supabase, Gemini, 책 검색, 표지 이미지 등 그 밖의 요청은 손대지 않음(로그인·동기화에 영향 없음).
 * 이 파일을 고치면 SW_VERSION을 올려 주세요. 옛 캐시는 활성화될 때 지워집니다.
 */
const SW_VERSION = 'v1';
const SHELL_CACHE = `inward-shell-${SW_VERSION}`;
const CDN_CACHE = `inward-cdn-${SW_VERSION}`;
const SCOPE_URL = new URL('./', self.location).href;          // 예: https://paulkim910728.github.io/Seojae/
const APP_URL = SCOPE_URL;                                     // 앱 화면을 저장해 둘 열쇠
const NETWORK_TIMEOUT_MS = 6000;

const SHELL_FILES = [
  './',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
];
const CDN_FILES = [
  'https://cdn.tailwindcss.com/3.4.17',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0',
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(SHELL_FILES.map((u) => new Request(new URL(u, self.location).href, { cache: 'reload' })));
    // CDN 파일은 받을 수 있는 것만 미리 받아 둠(실패해도 설치는 계속)
    const cdn = await caches.open(CDN_CACHE);
    await Promise.all(CDN_FILES.map((u) => cdn.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [SHELL_CACHE, CDN_CACHE];
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('inward-') && !keep.includes(n)).map((n) => caches.delete(n)));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (_) {}
    }
    await self.clients.claim();
  })());
});

function isAppPage(url) {
  return url.href.split(/[?#]/)[0] === APP_URL || url.href.split(/[?#]/)[0] === APP_URL + 'index.html';
}

async function handleNavigation(event) {
  const url = new URL(event.request.url);
  const cache = await caches.open(SHELL_CACHE);
  const network = (async () => {
    const res = (await event.preloadResponse) || (await fetch(event.request));
    if (res && res.ok && !res.redirected && isAppPage(url)) {
      await cache.put(APP_URL, res.clone());
    }
    return res;
  })();
  event.waitUntil(network.catch(() => {}));

  const cached = await cache.match(APP_URL);
  if (!cached || !isAppPage(url)) {
    // 저장본이 없거나 앱 화면이 아닌 주소: 네트워크 결과를 그대로(오프라인이면 저장본 시도)
    try { return await network; } catch (err) { if (cached) return cached; throw err; }
  }
  // 저장본이 있으면: 네트워크를 기다리다가 끊기거나 너무 늦을 때만 저장본
  let timer;
  const timeout = new Promise((resolve) => { timer = setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS); });
  try {
    return await Promise.race([network, timeout]);
  } catch (_) {
    return cached;
  } finally {
    clearTimeout(timer);
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(SHELL_CACHE);
  const cached = await cache.match(event.request, { ignoreSearch: true });
  const update = fetch(event.request).then((res) => {
    if (res && res.ok) return cache.put(event.request, res.clone()).then(() => res);
    return res;
  });
  event.waitUntil(update.catch(() => {}));
  return cached || update;
}

async function cacheFirst(event) {
  const cache = await caches.open(CDN_CACHE);
  const cached = await cache.match(event.request);
  if (cached) return cached;
  const res = await fetch(event.request);
  if (res && (res.ok || res.type === 'opaque')) {
    event.waitUntil(cache.put(event.request, res.clone()).catch(() => {}));
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (req.mode === 'navigate' && url.href.startsWith(SCOPE_URL)) {
    event.respondWith(handleNavigation(event));
    return;
  }
  if (url.origin === self.location.origin && url.href.startsWith(SCOPE_URL) && url.pathname !== new URL('./sw.js', self.location).pathname) {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(event));
  }
  // 그 밖의 요청(Supabase, Gemini, 책 검색, 표지 이미지)은 브라우저 기본 동작 그대로
});

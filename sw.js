// 여행 플래너 서비스 워커: 항상 인터넷에서 최신 파일을 먼저 받고, 끊겼을 때만 저장해 둔 파일 사용
const CACHE = 'travel-planner-v2';
// 처음 설치할 때 미리 저장해 둘 파일 (첫 방문 다음부터 바로 인터넷 없이도 열리도록)
const PRECACHE = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE)
            // 하나가 실패해도 나머지는 저장되도록 따로따로
            .then(cache => Promise.all(PRECACHE.map(url => cache.add(url).catch(() => {}))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => event.waitUntil(
    caches.keys()
        .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))   // 예전 저장본 정리
        .then(() => self.clients.claim())
));

self.addEventListener('fetch', event => {
    const req = event.request;
    // 카카오맵·지도 타일·Firebase 같은 바깥 주소는 건드리지 않음
    if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
    event.respondWith(
        fetch(req)
            .then(res => {
                if (res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE).then(cache => cache.put(req, copy));
                }
                return res;
            })
            .catch(() => caches.match(req, { ignoreSearch: true })
                .then(hit => hit || (req.mode === 'navigate'
                    ? caches.match('./').then(h => h || caches.match('index.html'))
                    : undefined))
                .then(hit => hit || Response.error()))
    );
});

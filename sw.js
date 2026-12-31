// 예준 연산 (기본): 인터넷이 없어도 열리도록 (새 버전은 인터넷 될 때 자동으로 받아요)
const C = 'yjb-yeonsan-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', '16000000.png', '16000008.png', '16000001.png', '16000002.png', '16000003.png', '16000010.png', '16000006.png', '16000013.png', '16000024.png', '16000007.png', '16000009.png', '16000022.png', '16000027.png', '16000004.png', '16000018.png', '16000019.png', '16000025.png', '16000034.png', '16000015.png', '16000016.png', '16000020.png', '16000026.png', '16000029.png', '16000030.png', '16000014.png', '16000043.png', '16000045.png', '16000011.png', '16000017.png', '16000021.png', '16000032.png', '16000031.png', '16000005.png', '16000012.png', '16000028.png', '16000023.png']))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r && r.ok && (r.type === 'basic' || r.type === 'cors')) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});

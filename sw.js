/* R 语言期末冲刺 · Service Worker
   首次打开后缓存整站，之后断网也能用（需通过 http/https 访问，如 GitHub Pages）。
   更新网站内容后，把 CACHE 版本号 +1 即可让用户拿到新版。 */
var CACHE = 'r-review-v1';
var ASSETS = [
  './',
  './index.html',
  './knowledge.html',
  './quiz.html',
  './plan.html',
  './manifest.json',
  './assets/style.css',
  './assets/common.js',
  './assets/home.js',
  './assets/knowledge.js',
  './assets/quiz.js',
  './assets/plan-data.js',
  './assets/plan-core.js',
  './assets/plan.js',
  './data/questions-exam.js',
  './data/questions-extra.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/favicon-32.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(ASSETS).catch(function () { /* 个别文件缺失不阻塞安装 */ });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // 页面：网络优先，失败时用缓存
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) { return r || caches.match('./index.html'); });
      })
    );
    return;
  }
  // 静态资源：缓存优先
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      });
    })
  );
});

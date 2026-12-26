/* Offline support. The network always wins, so updates show at once; the saved copy is used when offline. */
const CACHE = "vlyne-v1";
const SHELL = ["./", "index.html", "manifest.json", "css/main.css?v=46", "icon-192.png", "icon-512.png",
    "js/nav.js?v=1", "js/about.js?v=3", "js/quiz-ui.js?v=8", "js/friend.js?v=17", "js/app.js?v=70", "js/streak.js?v=3", "js/install.js?v=1",
    "js/sections.js?v=58", "js/hub.js?v=48", "js/hub-bank.js?v=1", "js/banks/index.js?v=18", "js/content.js?v=5", "js/catalog.js?v=3",
    "js/online.js?v=5", "js/covers.js?v=7", "js/search.js?v=1", "js/ranking.js?v=6", "js/auth.js?v=10", "js/profile.js?v=4", "js/social.js?v=3", "js/fb.js?v=1", "js/match.js?v=3", "js/history.js?v=3"];
self.addEventListener("install", event => {
    self.skipWaiting();
    event.waitUntil(caches.open(CACHE).then(cache => Promise.all(SHELL.map(url => cache.add(url).catch(() => {})))));
});
self.addEventListener("activate", event => event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);
    // Only the app's own files and the Firebase and font libraries; never database traffic
    if (event.request.method !== "GET" || !(url.origin === location.origin || url.hostname === "www.gstatic.com" || url.hostname.startsWith("fonts."))) return;
    event.respondWith(fetch(event.request).then(reply => {
        if (reply.ok || reply.type === "opaque") {
            const copy = reply.clone();
            event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy)));
        }
        return reply;
    }).catch(async () => (await caches.match(event.request)) || (event.request.mode === "navigate" ? caches.match("index.html") : Response.error())));
});

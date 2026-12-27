/* Offline support. The network always wins, so updates show at once; the saved copy is used when offline. */
const CACHE = "vlyne-v1";
const SHELL = ["./", "index.html", "manifest.json", "css/main.css?v=57", "icon-192.png", "icon-512.png",
    "js/nav.js?v=10", "js/about.js?v=12", "js/quiz-ui.js?v=19", "js/friend.js?v=26", "js/app.js?v=86", "js/streak.js?v=13", "js/install.js?v=10",
    "js/sections.js?v=74", "js/hub.js?v=64", "js/hub-bank.js?v=10", "js/banks/index.js?v=31", "js/content.js?v=14", "js/catalog.js?v=12",
    "js/online.js?v=16", "js/covers.js?v=16", "js/search.js?v=10", "js/ranking.js?v=22", "js/auth.js?v=19", "js/profile.js?v=13", "js/social.js?v=19", "js/fb.js?v=10", "js/clock.js?v=10", "js/push.js?v=10", "js/push-config.js?v=10", "js/ring.js?v=10", "js/clock.js?v=10", "js/push.js?v=10", "js/push-config.js?v=10", "js/ring.js?v=10", "js/chat.js?v=13", "js/match.js?v=19", "js/history.js?v=19"];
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

/* Phone notifications, sent by cloudflare/worker.js */
self.addEventListener("push", event => {
    const note = event.data?.json()?.data;
    if (!note) return;
    const count = Number(note.count) || 0;
    event.waitUntil(Promise.all([
        self.registration.showNotification(note.title || "Vlyne", { body: note.body, icon: "icon-192.png", badge: "icon-192.png", tag: note.tag, data: note.hash }),
        count && self.navigator.setAppBadge ? self.navigator.setAppBadge(count).catch(() => {}) : null
    ]));
});
self.addEventListener("notificationclick", event => {
    event.notification.close();
    const url = new URL("./#" + (event.notification.data || "inbox"), self.registration.scope).href;
    event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async list => {
        const open = list.find(c => c.url.startsWith(self.registration.scope));
        if (!open) return self.clients.openWindow(url);
        await open.focus();
        return open.navigate(url).catch(() => self.clients.openWindow(url));
    }));
});

/* Phone notifications and the number on the app icon */
import { getMessaging, getToken, deleteToken, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";
import { auth, fs, ref, me, el, button, toast } from "./fb.js?v=1";

// Firebase console > Project settings > Cloud Messaging > Web Push certificates > Key pair
const VAPID_KEY = "";

const possible = () => VAPID_KEY && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
let current = "";

async function register() {
    if (!possible() || Notification.permission !== "granted" || !me() || !(await isSupported())) return false;
    const worker = await navigator.serviceWorker.ready;
    current = await getToken(getMessaging(auth.app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: worker });
    if (current) await fs.setDoc(ref("pushTokens", current), { uid: me(), at: fs.serverTimestamp() });
    return !!current;
}
export const startPush = () => register().catch(console.warn);

// Permission is only asked when the player taps the button
export function pushButton() {
    if (!possible() || Notification.permission === "granted") return el("span");
    if (Notification.permission === "denied") return el("p", "muted", "Notifications are blocked. Allow them for Vlyne in your browser settings.");
    const ask = button("🔔 Turn on phone notifications", async () => {
        if (await Notification.requestPermission() !== "granted") return;
        const ok = await register().catch(error => { console.warn(error); return false; });
        toast(ok ? "Notifications are on." : "Notifications could not be turned on.");
        if (ok) ask.remove();
    }, "btn-primary");
    return ask;
}

export function showBadge(unread) {
    if (navigator.setAppBadge) (unread.length ? navigator.setAppBadge(unread.length) : navigator.clearAppBadge()).catch(() => {});
    // Notices that have been read leave the notification tray too
    const waiting = new Set(unread.map(n => n.id));
    navigator.serviceWorker?.getRegistration().then(worker => worker?.getNotifications()).then(list =>
        list?.forEach(n => { if (!waiting.has(n.tag)) n.close(); })).catch(() => {});
}

// Signing out stops this phone receiving that account's notifications
document.addEventListener("click", event => {
    if (!event.target.closest("[data-sign-out]") || !current) return;
    fs.deleteDoc(ref("pushTokens", current)).catch(console.warn);
    deleteToken(getMessaging(auth.app)).catch(console.warn);
    current = "";
}, true);

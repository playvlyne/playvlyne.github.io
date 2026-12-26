/* Phone notifications and the number on the app icon */
import { getMessaging, getToken, deleteToken, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";
<<<<<<< HEAD
import { auth, fs, ref, me, el, button, toast } from "./fb.js?v=6";
import { VAPID_KEY, SENDER_URL } from "./push-config.js?v=6";
=======
import { auth, fs, ref, me, el, button, toast } from "./fb.js?v=5";
import { VAPID_KEY, SENDER_URL } from "./push-config.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const possible = () => VAPID_KEY && SENDER_URL && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
let current = "", step = "";

async function register() {
    if (!possible() || Notification.permission !== "granted" || !me() || !(await isSupported())) return false;
    step = "starting the app's background worker";
    const worker = await navigator.serviceWorker.ready;
    step = "getting this phone's address from Google";
    current = await getToken(getMessaging(auth.app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: worker });
    step = "saving it in the database";
    if (current) await fs.setDoc(ref("pushTokens", current), { uid: me(), at: fs.serverTimestamp() });
    return !!current;
}
export const startPush = () => register().catch(console.warn);

// Permission is only asked when the player taps the button
export function pushButton() {
    // Stays until this phone is saved, so a failed try can be repeated
    if (!possible() || current) return el("span");
    if (Notification.permission === "denied") return el("p", "muted", "Notifications are blocked. Allow them for Vlyne in your browser settings.");
    const box = el("div", "stack"), why = el("p", "muted");
    const ask = button("🔔 Turn on phone notifications", async () => {
        if (await Notification.requestPermission() !== "granted") return;
        why.textContent = "Turning on...";
        let reason = "this browser does not support them";
        const ok = await register().catch(error => { console.warn(error); reason = `failed while ${step}: ${error.code || error.message}`; return false; });
        toast(ok ? "Notifications are on." : "Notifications could not be turned on.");
        why.textContent = ok ? "" : `Reason: ${reason}`;
        if (ok) ask.remove();
    }, "btn-primary");
    box.append(ask, why);
    return box;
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

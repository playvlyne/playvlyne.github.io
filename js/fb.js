/* Shared by the social features: Firebase, small page helpers, levels and social links */
import { getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const auth = getAuth(getApp());
export const db = fs.getFirestore(getApp());
export { fs };
export const me = () => auth.currentUser?.uid;
export const ref = (...path) => fs.doc(db, ...path);
export const col = (...path) => fs.collection(db, ...path);
export const rows = snap => snap.docs.map(d => ({ id: d.id, ...d.data() }));
export const millis = t => t?.toMillis ? t.toMillis() : Number(t) || 0;
export const pair = (a, b) => [a, b].sort().join("_");
export const signIn = () => document.querySelector(".top-actions .btn-primary")?.click();

export function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
}
export function button(text, run, cls = "btn-secondary") {
    const node = el("button", "btn " + cls, text);
    node.type = "button";
    node.onclick = async () => {
        node.disabled = true;
        try { await run(node); }
        catch (error) { console.warn(error); toast(error.code === "permission-denied" ? "That is not allowed." : "Something went wrong. Check your connection and try again."); }
        finally { node.disabled = false; }
    };
    return node;
}
export function toast(message) {
    const box = document.getElementById("toast");
    box.textContent = message;
    box.classList.add("show");
    clearTimeout(window.vlyneToastTimer);
    window.vlyneToastTimer = setTimeout(() => box.classList.remove("show"), 3000);
}
export const ago = t => {
    const m = Math.round((Date.now() - millis(t)) / 60000);
    return !millis(t) || m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : new Date(millis(t)).toLocaleDateString();
};

// Levels measure activity, not skill. Level 6 is 625 XP, level 16 is 5,625 XP.
export const levelOf = xp => Math.min(100, Math.floor(Math.sqrt((xp || 0) / 25)) + 1);
export const rankOf = level => level <= 5 ? "Beginner" : level <= 15 ? "Intermediate" : level <= 30 ? "Advanced" : level <= 50 ? "Expert" : level <= 75 ? "Master" : "Elite";
export function levelBar(xp) {
    const level = levelOf(xp), from = 25 * (level - 1) ** 2, to = 25 * level ** 2;
    const box = el("div", "level-bar");
    const bar = el("progress");
    bar.max = to - from; bar.value = level === 100 ? bar.max : (xp || 0) - from;
    box.append(el("strong", "", `Level ${level} · ${rankOf(level)}`), bar,
        el("small", "", level === 100 ? `${xp} XP` : `${(xp || 0) - from} / ${to - from} XP to level ${level + 1}`));
    return box;
}

export const safePhoto = p => /^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"')]+)$/.test(p || "") ? p : "";
export function face(player, size = "") {
    const name = player?.name || "Player";
    const node = el("span", "face-pic " + size, name.split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join(""));
    if (safePhoto(player?.photo)) { node.textContent = ""; node.style.backgroundImage = `url("${player.photo}")`; }
    return node;
}

// Public profiles, remembered briefly so lists do not read the same one twice
const cache = new Map();
export async function getPlayer(uid, fresh) {
    const hit = cache.get(uid);
    if (!fresh && hit && Date.now() - hit.at < 30000) return hit.value;
    const snap = await fs.getDoc(ref("players", uid));
    const value = snap.exists() ? { uid, ...snap.data() } : { uid, name: "Player", username: "", missing: true };
    cache.set(uid, { value, at: Date.now() });
    return value;
}

// Official brand marks come from the Simple Icons library
const ICON = name => `https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${name}.svg`;
export function brand(key) {
    const node = el("span", "brand-icon brand-" + key, key === "website" ? "🌐" : "");
    node.setAttribute("aria-hidden", "true");
    if (key !== "website") node.style.setProperty("--icon", `url("${ICON(key)}")`);
    return node;
}
export function socialLinks(data) {
    const box = el("div", "social-links");
    const add = (key, label, href) => {
        const a = el("a");
        a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
        a.title = label; a.setAttribute("aria-label", label);
        a.append(brand(key));
        box.append(a);
    };
    if (/^[A-Za-z0-9._]{1,30}$/.test(data.instagram || "")) add("instagram", "Instagram", "https://instagram.com/" + data.instagram);
    if (/^[A-Za-z0-9._]{1,30}$/.test(data.tiktok || "")) add("tiktok", "TikTok", "https://tiktok.com/@" + data.tiktok);
    if (/^\d{8,15}$/.test(data.whatsapp || "")) add("whatsapp", "WhatsApp", "https://wa.me/" + data.whatsapp);
    if (/^https?:\/\/[^\s]+$/i.test(data.website || "")) add("website", "Website", data.website);
    return box;
}

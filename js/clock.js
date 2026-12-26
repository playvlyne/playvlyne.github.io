/* Challenge timing, measured with the server's clock */
<<<<<<< HEAD
import { fs, ref, millis, me } from "./fb.js?v=6";
=======
import { fs, ref, millis, me } from "./fb.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

export const DAY = 24 * 3600000;        // time to accept or reject
export const PLAY = 72 * 3600000;       // time to finish an accepted match
let offset = 0, synced = "";

export async function syncClock() {
    const uid = me();
    if (!uid || synced === uid) return;
    try {
        const target = ref("users", uid, "clock", "now");
        const before = Date.now();
        await fs.setDoc(target, { at: fs.serverTimestamp() });
        const at = millis((await fs.getDoc(target)).data().at);
        if (at) { offset = at - (before + Date.now()) / 2; synced = uid; }
    } catch (error) { console.warn(error); }    // the database rules still enforce the limits
}
export const serverNow = () => Date.now() + offset;
export const born = match => millis(match.at) || serverNow();
export const isOpen = match => serverNow() < born(match) + DAY;
export const isOver = match => serverNow() >= born(match) + PLAY;
export function timeLeft(match) {
    const minutes = Math.max(0, Math.ceil((born(match) + DAY - serverNow()) / 60000));
    return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m left` : `${minutes}m left`;
}
// What one invited player has done with the invitation
export function inviteStatus(match, entry, state) {
    if (!entry) return isOpen(match) ? "pending" : "expired";
    return entry.status === "declined" ? "rejected" : entry.status === "joined" ? "accepted" : state;
}

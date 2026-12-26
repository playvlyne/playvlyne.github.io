/* Public profiles, friends, player search, Inbox and the pages they live on */
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
<<<<<<< HEAD
import { auth, fs, ref, col, rows, millis, me, pair, el, button, toast, face, getPlayer, levelOf, levelBar, socialLinks, ago, signIn } from "./fb.js?v=6";
import { openChallenge, randomOpponent, renderMatch, answerChallenge, notify, myMatches } from "./match.js?v=15";
import { renderHistory, record, shareActivity } from "./history.js?v=15";
import { syncClock, isOpen, timeLeft, inviteStatus } from "./clock.js?v=6";
import { renderChat } from "./chat.js?v=9";
import { pushButton, showBadge, startPush } from "./push.js?v=6";
=======
import { auth, fs, ref, col, rows, millis, me, pair, el, button, toast, face, getPlayer, levelOf, levelBar, socialLinks, ago, signIn } from "./fb.js?v=5";
import { openChallenge, randomOpponent, renderMatch, answerChallenge, notify, myMatches } from "./match.js?v=14";
import { renderHistory, record, shareActivity } from "./history.js?v=14";
import { syncClock, isOpen, timeLeft, inviteStatus } from "./clock.js?v=5";
import { renderChat } from "./chat.js?v=8";
import { pushButton, showBadge, startPush } from "./push.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const view = document.getElementById("view");
const ROUTE = /^(friends|players|inbox|history(\/[a-z]+)?|install|u\/[A-Za-z0-9]+|match\/[A-Za-z0-9]+|chat\/[A-Za-z0-9]+)$/;
let ships = [], inbox = [], stops = [], leave = null, turn = 0, ready = false;

/* ---------- public profile ---------- */
// Every part of the start of a name, so typing any letters finds the player
function searchKeys(username, name) {
    const out = new Set();
    for (const word of [username, name.toLowerCase(), ...name.toLowerCase().split(/\s+/)])
        for (let i = 0; i < word.length; i++)
            for (let j = i + 1; j <= Math.min(word.length, i + 20); j++) out.add(word.slice(i, j));
    return [...out].slice(0, 500);
}

let publishing = Promise.resolve();
function publish(user, data) {
    publishing = publishing.then(async () => {
        if (!data.username) return;
        // Profiles no longer hold phone numbers: erase any saved earlier
        if (data.whatsapp !== undefined) await fs.updateDoc(ref("users", user.uid), { whatsapp: fs.deleteField() }).catch(console.warn);
        const target = ref("players", user.uid);
        const old = (await fs.getDoc(target)).data();
        const name = String(data.name || user.displayName || "Player").slice(0, 40);
        const photo = String(data.photo ?? user.photoURL ?? "");
        // Bio and links become public only after the player saves them on the new form
        const open = data.shared === true;
        const pick = (key, max) => open ? String(data[key] || "").slice(0, max) : "";
        const next = {
            name, username: data.username, photo: photo.length < 60000 ? photo : "",
            bio: pick("bio", 160), location: pick("location", 40), instagram: pick("instagram", 30), tiktok: pick("tiktok", 30),
            website: pick("website", 100), whatsapp: "", mood: pick("mood", 20), animal: pick("animal", 30),
            listed: data.listed !== false, challenges: data.challenges !== false, showActivity: data.showActivity !== false,
            keys: data.listed === false ? [] : searchKeys(data.username, name)
        };
        if (old && Object.entries(next).every(([k, v]) => JSON.stringify(old[k]) === JSON.stringify(v))) return;
        if (old) await fs.updateDoc(target, next);
        else await fs.setDoc(target, { ...next, xp: 0, open: false });
        await getPlayer(user.uid, true);
    }).catch(console.warn);
    return publishing;
}

/* ---------- badges ---------- */
function badges() {
    const unread = inbox.filter(n => !n.read);
    const set = (selector, count) => document.querySelectorAll(selector).forEach(node => {
        node.dataset.count = count || "";
    });
    set("[data-badge=inbox]", unread.length);
    if (ready) showBadge(unread);
    set("[data-badge=challenge]", unread.filter(n => ["challenge", "accepted", "declined", "result", "expired"].includes(n.type)).length);
}
new MutationObserver(badges).observe(view, { childList: true });

/* ---------- friends ---------- */
const other = ship => ship.users.find(u => u !== me());
const shipWith = uid => ships.find(s => s.users.includes(uid));
const friendIds = () => ships.filter(s => s.status === "accepted").map(other);
const friends = () => Promise.all(friendIds().map(u => getPlayer(u)));

async function addFriend(uid) {
    if (shipWith(uid)) return toast("You already have a request or friendship with this player.");
    await fs.setDoc(ref("friendships", pair(me(), uid)), { users: [me(), uid].sort(), from: me(), status: "pending", at: fs.serverTimestamp() });
    await notify(uid, "request").catch(console.warn);
    toast("Friend request sent.");
}
async function accept(uid) {
    await fs.updateDoc(ref("friendships", pair(me(), uid)), { status: "accepted" });
    await notify(uid, "friend").catch(console.warn);
    toast("You are now friends.");
}
const unfriend = uid => fs.deleteDoc(ref("friendships", pair(me(), uid)));

function actions(player) {
    const box = el("div", "row-actions");
    if (!me() || player.uid === me()) return box;
    const ship = shipWith(player.uid);
    if (!ship) box.append(button("＋ Add friend", () => addFriend(player.uid)));
    else if (ship.status === "accepted") {
        const talk = el("a", "btn btn-secondary", "💬 Message");
        talk.href = "#chat/" + player.uid;
        box.append(el("span", "tag finished", "Friends"), talk);
    }
    else if (ship.from === me()) box.append(button("Cancel request", () => unfriend(player.uid)));
    else box.append(button("Accept", () => accept(player.uid), "btn-primary"), button("Decline", () => unfriend(player.uid)));
    if (player.challenges !== false) box.append(button("⚔️ Challenge", async () => openChallenge(player, await friends()), "btn-primary"));
    return box;
}
function playerRow(player, extra) {
    const row = el("div", "card-row wrap");
    const link = el("a", "who");
    link.href = "#u/" + player.uid;
    const words = el("div", "grow");
    words.append(el("strong", "", player.name), el("small", "muted", `@${player.username} · Level ${levelOf(player.xp)}`));
    if (extra) words.append(extra);
    link.append(face(player), words);
    row.append(link, actions(player));
    return row;
}

async function findPlayers(text, max = 25) {
    const term = text.trim().toLowerCase().replace(/^@/, "").slice(0, 20);
    if (!term || !me()) return [];
    const found = rows(await fs.getDocs(fs.query(col("players"), fs.where("keys", "array-contains", term), fs.limit(max))))
        .map(p => ({ uid: p.id, ...p })).filter(p => p.uid !== me());
    const weight = p => p.username === term || p.name.toLowerCase() === term ? 0 : p.username.startsWith(term) || p.name.toLowerCase().startsWith(term) ? 1 : 2;
    return found.sort((a, b) => weight(a) - weight(b) || a.name.localeCompare(b.name));
}

/* ---------- pages ---------- */
async function playersPage(box) {
    const input = el("input");
    input.type = "search"; input.placeholder = "Type a name or username"; input.setAttribute("aria-label", "Find players");
    const list = el("div", "stack");
    let wait, latest = 0;
    input.oninput = () => {
        clearTimeout(wait);
        wait = setTimeout(async () => {
            const turnNow = ++latest, text = input.value;
            if (!text.trim()) return list.replaceChildren();
            const found = await findPlayers(text).catch(error => { console.warn(error); return null; });
            if (turnNow !== latest) return;
            list.replaceChildren(...(!found ? [el("p", "", "Search failed. Check your connection.")]
                : found.length ? found.map(p => playerRow(p)) : [el("p", "", "No matching players found.")]));
        }, 300);
    };
    box.append(el("h1", "", "Find Players"), input, list,
        el("p", "tiny-note", "Players appear here once they have opened this version of Vlyne while signed in."),
        button("🎲 Challenge a random player", randomOpponent, "btn-primary"));
}

async function friendsPage(box, alive) {
    const mine = await getPlayer(me(), true);
    const find = el("a", "btn btn-primary", "🔍 Find players");
    find.href = "#players";
    const open = el("label", "check");
    const tick = el("input");
    tick.type = "checkbox"; tick.checked = !!mine.open;
    tick.onchange = () => fs.updateDoc(ref("players", me()), { open: tick.checked }).catch(() => toast("Could not save that."));
    open.append(tick, " I'm open to random challenges");
    const top = el("div", "q-actions");
    top.append(find, button("🎲 Random opponent", randomOpponent));
    const list = el("div", "stack");
    box.append(el("h1", "", "Friends"), top, open, list);
    const groups = [["Friend requests", ships.filter(s => s.status === "pending" && s.from !== me())],
        ["Your friends", ships.filter(s => s.status === "accepted")],
        ["Sent requests", ships.filter(s => s.status === "pending" && s.from === me())]];
    for (const [title, group] of groups) {
        if (!group.length) continue;
        list.append(el("h2", "", title));
        for (const ship of group) {
            const uid = other(ship), player = await getPlayer(uid);
            const doing = el("small", "muted");
            const row = playerRow(player, doing);
            if (ship.status === "accepted") {
                fs.getDoc(ref("users", uid, "shared", "activity")).then(s => {
                    if (s.exists() && player.showActivity !== false) doing.textContent = `${s.data().text} · ${ago(s.data().at)}`;
                }).catch(() => {});
                row.lastChild.append(button("Remove", () => confirm(`Remove ${player.name} from your friends?`) && unfriend(uid)));
            }
            if (!alive()) return;
            list.append(row);
        }
    }
    if (!ships.length) list.append(el("p", "", "No friends yet. Find players and send a request."));
}

async function profilePage(box, uid, alive) {
    const player = await getPlayer(uid, true);
    if (!alive()) return;
    if (player.missing) return box.append(el("p", "", "This player has not set up a public profile yet."));
    const card = el("div", "public-card");
    const links = socialLinks(player);
    card.append(face(player, "big"), el("h1", "", `${player.name} ${player.mood || ""}`), el("p", "muted", "@" + player.username));
    if (player.bio) card.append(el("p", "", player.bio));
    if (player.location) card.append(el("p", "", "📍 " + player.location));
    if (player.animal) card.append(el("p", "chip", "Spirit animal: " + player.animal));
    if (links.children.length) card.append(links);
    card.append(levelBar(player.xp));
    if (player.badges?.length) {
        const shelf = el("div", "badges");
        shelf.append(...player.badges.slice(0, 12).map(b => el("span", "badge got", String(b).slice(0, 40))));
        card.append(shelf);
    }
    if (!me()) card.append(button("Sign in to add or challenge", signIn, "btn-primary"));
    else if (uid !== me()) {
        const safety = el("div", "q-actions");
        safety.append(button("🚫 Block", async () => {
            if (!confirm(`Block ${player.name}? They will not be able to send you requests or challenges.`)) return;
            await fs.setDoc(ref("users", me(), "blocked", uid), { at: fs.serverTimestamp() });
            if (shipWith(uid)) await unfriend(uid);
            toast("Blocked.");
        }), button("Unblock", async () => { await fs.deleteDoc(ref("users", me(), "blocked", uid)); toast("Unblocked."); }),
        button("⚑ Report", async () => {
            const reason = prompt("What is wrong with this player?");
            if (!reason?.trim()) return;
            await fs.addDoc(col("reports"), { from: me(), about: uid, reason: reason.trim().slice(0, 300), at: fs.serverTimestamp() });
            toast("Report sent. Thank you.");
        }));
        card.append(actions(player), safety);
    }
    box.append(card);
}

export function showProfile(uid) {
    const dialog = el("dialog", "auth-box profile-pop"), box = el("div", "social");
    const shut = () => dialog.close();
    dialog.append(button("← Back", shut), box);
    dialog.onclose = () => { removeEventListener("hashchange", shut); dialog.remove(); };
    addEventListener("hashchange", shut);
    document.body.append(dialog);
    dialog.showModal();
    profilePage(box, uid, () => dialog.open).catch(error => { console.warn(error); box.append(el("p", "", "Could not load this profile.")); });
}

const MESSAGES = { request: "sent you a friend request", friend: "accepted your friend request", challenge: "challenged you",
    accepted: "accepted your challenge", declined: "rejected your challenge", result: "finished your match",
    expired: "did not answer your challenge in time", message: "sent you a message" };

// Challenges this player sent, with what each invited player has done
async function sentChallenges() {
    const mine = (await myMatches()).filter(m => m.host === me()).slice(0, 8);
    if (!mine.length) return null;
    const section = el("div", "stack");
    section.append(el("h2", "", "Sent challenges"));
    for (const match of mine) {
        const entries = Object.fromEntries(rows(await fs.getDocs(col("matches", match.id, "entries"))).map(e => [e.id, e]));
        const link = el("a", "card-row wrap"), words = el("div", "grow");
        link.href = "#match/" + match.id;
        words.append(el("strong", "", match.title));
        for (const uid of match.players.filter(p => p !== me())) {
            const state = inviteStatus(match, entries[uid], entries[uid]?.status);
            const label = state === "pending" ? `Pending · ${timeLeft(match)}` : ["accepted", "rejected", "expired"].includes(state) ? state[0].toUpperCase() + state.slice(1) : `Accepted · ${state}`;
            words.append(el("small", "muted", `${match.who[uid]?.name || "Player"}: ${label}`));
        }
        link.append(words);
        section.append(link);
    }
    return section;
}

async function inboxPage(box, alive) {
    const list = el("div", "stack");
    box.append(el("h1", "", "Inbox"), button("Mark all as read", () =>
        Promise.all(inbox.filter(n => !n.read).map(n => fs.updateDoc(ref("users", me(), "inbox", n.id), { read: true })))), pushButton(), list);
    await syncClock();
    const sent = await sentChallenges().catch(error => { console.warn(error); return null; });
    if (sent) box.append(sent);
    const items = [];
    for (const n of inbox) {
        if (!(n.type in MESSAGES)) continue;
        const player = await getPlayer(n.from);
        const row = el("div", "card-row wrap" + (n.read ? "" : " unread"));
        const words = el("div", "grow");
        words.append(el("strong", "", `${player.name} ${MESSAGES[n.type]}`), el("small", "muted", `@${player.username} · Level ${levelOf(player.xp)} · ${ago(n.at)}`));
        const link = el("a", "who");
        link.href = "#u/" + n.from;
        link.append(face(player), words);
        const acts = el("div", "row-actions");
        const read = () => fs.updateDoc(ref("users", me(), "inbox", n.id), { read: true });
        if (n.type === "request" && shipWith(n.from)?.status === "pending")
            acts.append(button("Accept", async () => { await accept(n.from); await read(); }, "btn-primary"),
                button("Decline", async () => { await unfriend(n.from); await read(); }));
        if (n.type === "message") {
            const talk = el("a", "btn btn-primary", "Open chat");
            talk.href = "#chat/" + n.from;
            acts.append(talk);
        }
        if (n.match) {
            const match = (await fs.getDoc(ref("matches", n.match)).catch(() => null))?.data();
            if (match) {
                match.id = n.match;
                words.append(el("small", "muted", `${match.title} · ${match.category} · ${match.level}`));
                const mine = await fs.getDoc(ref("matches", n.match, "entries", me()));
                if (n.type === "challenge" && !mine.exists()) {
                    if (isOpen(match)) words.append(el("small", "muted", `Pending · ${timeLeft(match)}`));
                    if (!isOpen(match)) words.append(el("small", "muted", "Expired"));
                    else acts.append(button("Accept", async () => { await read(); await answerChallenge(match, true); }, "btn-primary"),
                        button("Reject", async () => { await answerChallenge(match, false); await read(); }));
                } else {
                    const go = el("a", "btn btn-secondary", "Open match");
                    go.href = "#match/" + n.match;
                    go.onclick = () => { read().catch(console.warn); };
                    acts.append(go);
                }
            }
        }
        if (!n.read) acts.append(button("Read", read));
        acts.append(button("Dismiss", () => fs.deleteDoc(ref("users", me(), "inbox", n.id))));
        row.append(link, acts);
        items.push(row);
    }
    if (alive()) list.replaceChildren(...(items.length ? items : [el("p", "", "Nothing here yet.")]));
}

// The notice for a chat goes away once the chat is open, so the next message can raise a new one
const clearNotice = from => { if (inbox.some(n => n.type === "message" && n.from === from)) fs.deleteDoc(ref("users", me(), "inbox", `message_${from}_x`)).catch(console.warn); };

/* ---------- routing ---------- */
function route() {
    const hash = location.hash.slice(1);
    leave?.(); leave = null;
    const mine = ++turn;
    if (!ROUTE.test(hash)) return;
    const box = el("section", "social");
    view.replaceChildren(box);
    window.vlyneBackTo(null);
    document.getElementById("sidebar").classList.remove("open");
    document.querySelectorAll("[data-route], [data-social]").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + hash.split("/")[0]));
    const [page, arg] = hash.split("/");
    const alive = () => mine === turn && box.isConnected;
    if (page === "install") return window.vlyneInstallGuide(box);
    if (!ready) return box.append(el("p", "", "Loading..."));
    if (!me() && !["u", "history"].includes(page))
        return box.append(el("h1", "", "Sign in to continue"), el("p", "", "Friends, challenges and your Inbox need an account."), button("Sign in", signIn, "btn-primary"));
    const fail = error => { console.warn(error); if (alive()) box.append(el("p", "", "This page could not load. Check your connection and try again.")); };
    if (page === "match") leave = renderMatch(box, arg);
    else if (page === "chat") { clearNotice(arg); leave = renderChat(box, arg, shipWith(arg)?.status === "accepted"); }
    else if (page === "history") renderHistory(box, arg, alive).catch(fail);
    else if (page === "u") profilePage(box, arg, alive).catch(fail);
    else if (page === "friends") friendsPage(box, alive).catch(fail);
    else if (page === "players") playersPage(box).catch(fail);
    else inboxPage(box, alive).catch(fail);
}
addEventListener("hashchange", () => { if (ROUTE.test(location.hash.slice(1))) scrollTo(0, 0); route(); });
const redraw = (...pages) => { if (pages.includes(location.hash.slice(1))) route(); };

/* ---------- live data ---------- */
let waiting = null;
onAuthStateChanged(auth, user => {
    stops.forEach(stop => stop());
    stops = []; ships = []; inbox = []; ready = true;
    badges();
    route();
    if (!user) return;
    startPush();
    stops.push(
        fs.onSnapshot(ref("users", user.uid), snap => { if (snap.data()) publish(user, snap.data()); }, console.warn),
        fs.onSnapshot(fs.query(col("friendships"), fs.where("users", "array-contains", user.uid)), snap => {
            ships = rows(snap);
            redraw("friends");
            if (location.hash.startsWith("#chat/")) route();
        }, console.warn),
        fs.onSnapshot(fs.query(col("users", user.uid, "inbox"), fs.orderBy("at", "desc"), fs.limit(50)), snap => {
            inbox = rows(snap);
            badges();
            if (location.hash.startsWith("#chat/")) clearNotice(location.hash.slice(6));
            // Redraw once per burst of changes
            clearTimeout(waiting);
            waiting = setTimeout(() => redraw("inbox"), 150);
        }, console.warn)
    );
});

/* ---------- quiz events from the players ---------- */
addEventListener("vlyne-finished", e => record(e.detail));
addEventListener("vlyne-started", e => shareActivity(`Playing ${e.detail}`));

/* ---------- players in the top search box ---------- */
const search = document.getElementById("global-search");
let wait;
search.placeholder = "Search quizzes and players...";
search.addEventListener("input", () => {
    clearTimeout(wait);
    const text = search.value;
    wait = setTimeout(async () => {
        const found = await findPlayers(text, 4).catch(() => []);
        const list = document.getElementById("global-search-list");
        if (!list || list.hidden || search.value !== text) return;
        list.querySelectorAll(".suggest-player").forEach(x => x.remove());
        for (const player of found.slice(0, 4)) {
            const option = el("button", "suggest-player");
            option.type = "button";
            option.append(face(player, "small"), el("span", "", `${player.name} @${player.username}`), el("small", "", `Player · Lv ${levelOf(player.xp)}`));
            option.onclick = () => { search.value = ""; search.blur(); location.hash = "u/" + player.uid; };
            list.append(option);
        }
    }, 300);
});

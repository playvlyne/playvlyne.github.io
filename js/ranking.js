/* Leaderboards: every quiz has a top 20 for each ranked round length: 50, 100, 200, 500 or all its questions.
   A ranked round uses every difficulty. Higher score wins; a faster time breaks a tie. Signed-in players only. */
const SDK = "https://www.gstatic.com/firebasejs/10.12.2/firebase-";

async function connect() {
    const [app, auth, store] = await Promise.all(["app", "auth", "firestore"].map(name => import(`${SDK}${name}.js`)));
    const me = auth.getAuth(app.getApp());
    await me.authStateReady();
    return { user: me.currentUser, db: store.getFirestore(app.getApp()), f: store };
}
const SIZES = [50, 100, 200, 500, "all"];
const label = size => size === "all" ? "All" : String(size);
// Which board a round belongs to, or null when the round is not ranked
export const rankedSize = (count, bank) => count < 50 ? null : count === bank ? "all" : SIZES.includes(count) ? count : null;
// The bank size is part of the name, so a bigger question bank starts a fresh board
export const boardId = (title, bank, size) => `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${bank}-${size}`;

export async function submit(board, score, total, secs) {
    const { user, db, f } = await connect();
    if (!user) return "Sign in before your next round to appear on the leaderboard.";
    if (board) f.setDoc(f.doc(db, "users", user.uid), { boards: { [board]: { title: board.replace(/-\d+-(\d+|all)$/, "").replace(/-/g, " ") } } }, { merge: true }).catch(console.warn);
    const profile = (await f.getDoc(f.doc(db, "users", user.uid))).data() || {};
    const ref = f.doc(db, "boards", board, "entries", user.uid);
    const points = score * 100000 - secs;
    if ((await f.getDoc(ref)).data()?.points >= points) return "Your best score stays on the leaderboard.";
    const photo = String(profile.photo || "");
    await f.setDoc(ref, { name: String(profile.name || user.displayName || "Player").slice(0, 40), username: profile.username || "",
        photo: photo.length < 60000 ? photo : "", score, total, secs, points, at: f.serverTimestamp() });
    return "New best. You are on the leaderboard.";
}

const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
};
const time = secs => secs < 60 ? `${secs}s` : `${Math.floor(secs / 60)}m ${secs % 60}s`;

function face(entry, place) {
    const node = el("span", `rank-face tone-${place % 6}`, (entry.name || "P")[0].toUpperCase());
    if (/^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"')]+)$/.test(entry.photo || "")) {
        node.textContent = "";
        node.style.backgroundImage = `url("${entry.photo}")`;
    }
    return node;
}
// The first three stand on a podium
// Shows the player's latest name and photo, not the copy saved with the score
async function latest(entries, db, f) {
    return Promise.all(entries.map(async entry => {
        try {
            const p = (await f.getDoc(f.doc(db, "players", entry.uid))).data();
            return p ? { ...entry, name: p.name, username: p.username, photo: p.photo, level: Math.min(100, Math.floor(Math.sqrt((p.xp || 0) / 25)) + 1) } : entry;
        } catch { return entry; }
    }));
}
function open(item, entry) {
    if (!entry.uid) return item;
    item.tabIndex = 0;
    item.setAttribute("role", "link");
    item.classList.add("clickable");
    // Opens over the leaderboard, so Back returns to it
<<<<<<< HEAD
    item.onclick = () => import("./social.js?v=15").then(m => m.showProfile(entry.uid))
=======
    item.onclick = () => import("./social.js?v=14").then(m => m.showProfile(entry.uid))
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db
        .catch(() => { location.hash = "u/" + entry.uid; });
    item.onkeydown = event => { if (event.key === "Enter") item.onclick(); };
    return item;
}
const handle = entry => "@" + entry.username + (entry.level ? ` · Lv ${entry.level}` : "");
function step(entry, place, mine) {
    const item = el("li", `podium-step place-${place}${mine ? " me" : ""}`);
    item.append(el("span", "podium-medal", ["🥇", "🥈", "🥉"][place - 1]), face(entry, place),
        el("strong", "", entry.name), el("small", "", handle(entry)),
        el("b", "", `${entry.score}/${entry.total}`), el("small", "", time(entry.secs)));
    return open(item, entry);
}
function row(entry, place, mine) {
    const item = el("li", mine ? "rank-row me" : "rank-row");
    const who = el("span", "rank-who");
    who.append(el("strong", "", entry.name), el("small", "", handle(entry)));
    const score = el("span", "rank-score", `${entry.score}/${entry.total}`);
    score.append(el("small", "", time(entry.secs)));
    item.append(el("b", "rank-place", `${place}`), face(entry, place), who, score);
    return open(item, entry);
}

let shut = null;
export const closeRanking = () => shut?.();

/* The ranking sidebar. It sits beside the quiz, so the round carries on.
   alive() says whether the quiz that opened it is still on screen. */
export function openRanking(options) {
    const { size, levels, level = 0, alive = () => true } = options;
    const title = levels ? `${options.title} ${levels[level].name}` : options.title;
    const bank = levels ? levels[level].bank : options.bank;
    closeRanking();
    const sizes = SIZES.filter(s => s === "all" ? bank >= 50 : s < bank);
    const panel = el("aside", "rank-panel");
    panel.setAttribute("aria-label", `${title} ranking`);
    const close = el("button", "rank-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "Close ranking");
    const head = el("header", "rank-head");
    const words = el("div");
    words.append(el("h2", "", "🏆 Top 20"), el("p", "", title));
    head.append(words, close);
    const tabs = el("div", "rank-tabs");
    const body = el("div", "rank-body");
    body.setAttribute("role", "status");
    const levelTabs = el("div", "rank-tabs");
    levelTabs.append(...(levels || []).map((item, n) => {
        const tab = el("button", "rank-tab", item.name);
        tab.type = "button";
        tab.setAttribute("aria-pressed", n === level);
        tab.onclick = () => openRanking({ ...options, level: n });
        return tab;
    }));
    panel.append(head, levelTabs, tabs, body);
    document.body.append(panel);
    document.body.classList.add("ranking-open");

    const view = document.getElementById("view");
    const watcher = new MutationObserver(() => { if (!alive()) shut(); });
    watcher.observe(view, { childList: true, subtree: true });
    const onKey = event => { if (event.key === "Escape") shut(); };
    const onMove = () => shut();
    addEventListener("keydown", onKey);
    addEventListener("hashchange", onMove);
    shut = () => {
        watcher.disconnect();
        removeEventListener("keydown", onKey);
        removeEventListener("hashchange", onMove);
        panel.remove();
        document.body.classList.remove("ranking-open");
        shut = null;
    };
    close.onclick = () => shut();

    if (!sizes.length) {
        body.textContent = "This quiz needs at least 50 questions to have a ranking.";
        return;
    }
    let shown;
    async function load(wanted) {
        shown = wanted;
        for (const tab of tabs.children) tab.setAttribute("aria-pressed", tab.dataset.size === String(wanted));
        body.replaceChildren(el("p", "rank-note", "Loading scores..."));
        body.setAttribute("aria-busy", "true");
        try {
            const { user, db, f } = await connect();
            const entries = f.collection(db, "boards", boardId(title, bank, wanted), "entries");
            const docs = (await f.getDocs(f.query(entries, f.orderBy("points", "desc"), f.limit(20)))).docs;
            const top = await latest(docs.map(d => ({ ...d.data(), uid: d.id })), db, f);
            let mine, ahead;
            if (user && !top.some(d => d.uid === user.uid)) {
                mine = (await f.getDoc(f.doc(entries, user.uid))).data();
                if (mine) [mine] = await latest([{ ...mine, uid: user.uid }], db, f);
                if (mine) ahead = (await f.getCountFromServer(f.query(entries, f.where("points", ">", mine.points)))).data().count;
            }
            if (shown !== wanted) return;     // another tab was tapped meanwhile
            const podium = el("ol", "podium"), list = el("ol", "rank-list");
            top.forEach((d, i) => (i < 3 ? podium : list).append((i < 3 ? step : row)(d, i + 1, d.uid === user?.uid)));
            if (mine) list.append(row(mine, ahead + 1, true));
            body.replaceChildren(...(top.length ? [podium, list] : [el("p", "rank-note", "No scores yet. Be the first.")]));
            if (!user) body.append(el("p", "rank-note", "Sign in to get your own place."));
        } catch (error) {
            console.warn(error);
            if (shown !== wanted) return;
            const retry = el("button", "btn btn-secondary", "Try again");
            retry.type = "button";
            retry.onclick = () => load(wanted);
            body.replaceChildren(el("p", "rank-note", "Could not load the ranking. Check your connection."), retry);
        } finally { if (shown === wanted) body.removeAttribute("aria-busy"); }
    }
    tabs.append(...sizes.map(s => {
        const tab = el("button", "rank-tab", label(s));
        tab.type = "button";
        tab.dataset.size = s;
        tab.onclick = () => load(s);
        return tab;
    }));
    load(sizes.includes(size) ? size : sizes[0]);
}

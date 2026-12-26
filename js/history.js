/* Personal History, XP and achievements */
<<<<<<< HEAD
import { auth, fs, ref, col, rows, millis, me, el, button, face, getPlayer, levelBar, levelOf, ago, signIn } from "./fb.js?v=6";
import { myMatches, standing } from "./match.js?v=15";
=======
import { auth, fs, ref, col, rows, millis, me, el, button, face, getPlayer, levelBar, levelOf, ago, signIn } from "./fb.js?v=5";
import { myMatches, standing } from "./match.js?v=14";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const today = () => new Date().toISOString().slice(0, 10);
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60) || "quiz";

// XP once per quiz per day, so replaying the same quiz cannot farm it
export async function awardXP(key, amount) {
    const uid = me();
    if (!uid) return;
    try {
        await fs.runTransaction(ref("players", uid).firestore, async tx => {
            const player = await tx.get(ref("players", uid));
            const mine = (await tx.get(ref("users", uid))).data() || {};
            if (!player.exists()) return;
            const log = mine.xpLog || {};
            if (log[key] === today() || log[key] === "once") return;
            if (millis(player.data().xpAt) > Date.now() - 21000) return;
            const kept = Object.fromEntries(Object.entries(log).filter(([, day]) => day === today() || day === "once").slice(-200));
            kept[key] = key.startsWith("win-") || key.startsWith("match-") ? "once" : today();
            tx.set(ref("users", uid), { xpLog: kept }, { mergeFields: ["xpLog"] });
            tx.update(ref("players", uid), { xp: (player.data().xp || 0) + Math.min(100, amount), xpAt: fs.serverTimestamp() });
        });
    } catch (error) { console.warn(error); }
}

export async function shareActivity(text) {
    const uid = me();
    if (!uid) return;
    try {
        const player = await getPlayer(uid);
        if (player.showActivity === false) return;
        await fs.setDoc(ref("users", uid, "shared", "activity"), { text: text.slice(0, 120), at: fs.serverTimestamp() });
    } catch (error) { console.warn(error); }
}

export async function record({ title, score = 0, total = 0, match = false }) {
    const uid = me();
    if (!uid || !title) return;
    try {
        if (!match) await fs.addDoc(col("users", uid, "history"), { title: String(title).slice(0, 100), score, total, at: fs.serverTimestamp() });
        shareActivity(`Finished ${title}${total ? ` (${score}/${total})` : ""}`);
        if (!match) await awardXP("quiz-" + slug(title), 10 + (total ? Math.round(20 * score / total) : 10));
    } catch (error) { console.warn(error); }
}

function stat(value, label) {
    const card = el("div", "stat-card");
    card.append(el("span", "stat-number", value), el("span", "stat-label", label));
    return card;
}
const note = text => el("p", "tiny-note", text);
const TABS = [["created", "Created Quizzes"], ["activity", "Quiz Activity"], ["matches", "Multiplayer History"], ["ranks", "Leaderboard & Rankings"], ["stats", "Achievements & Stats"]];

function localQuizzes() { try { return JSON.parse(localStorage.getItem("vlyne")) || []; } catch { return []; } }

export async function renderHistory(box, tab = "created", alive) {
    box.append(el("h1", "", "Personal History"), note("Only you can see this page."));
    const tabs = el("div", "q-actions");
    tabs.append(...TABS.map(([id, label]) => {
        const a = el("a", "btn " + (id === tab ? "btn-primary" : "btn-secondary"), label);
        a.href = "#history/" + id;
        return a;
    }));
    const body = el("div", "stack");
    body.append(el("p", "", "Loading..."));
    box.append(tabs, body);
    const uid = me(), out = [];

    if (tab === "created") {
        const saved = uid ? (await fs.getDoc(ref("users", uid))).data()?.quizzes || [] : [];
        const list = [...new Map([...localQuizzes(), ...saved].map(q => [q.id, q])).values()];
        for (const q of list) {
            const row = el("div", "card-row wrap"), who = el("small", "muted", "");
            const dash = el("a", "btn btn-primary", "Dashboard");
            dash.href = "#d=" + q.id + (q.key ? "." + q.key : "");
            const words = el("div", "grow");
            words.append(el("strong", "", `${q.n}’s Vlyne`), who);
            row.append(words, button("Who answered?", async () => {
                const found = rows(await fs.getDocs(col("quizzes", q.id, "results"))).map(r => { try { return JSON.parse(r.d); } catch { return null; } }).filter(Boolean);
                who.textContent = found.length ? found.sort((a, b) => b.s - a.s).map(r => `${r.n} ${r.s}/${r.t}`).join(" · ") : "No one yet.";
            }), dash, button("Remove", () => {
                if (!confirm("Remove this quiz from your list? The shared link will still work.")) return;
                localStorage.setItem("vlyne", JSON.stringify(localQuizzes().filter(x => x.id !== q.id)));
                window.dispatchEvent(new CustomEvent("vlyne-delete", { detail: q.id }));
                row.remove();
            }));
            out.push(row);
        }
        if (!out.length) out.push(note("No quizzes yet."));
        const make = el("a", "btn btn-secondary", "＋ Create a quiz");
        make.href = "#new";
        out.push(make);
    } else if (!uid) {
        out.push(el("p", "", "Sign in to keep this history on your account."), button("Sign in", signIn, "btn-primary"));
    } else if (tab === "activity") {
        const list = rows(await fs.getDocs(fs.query(col("users", uid, "history"), fs.orderBy("at", "desc"), fs.limit(100))));
        for (const h of list) {
            const row = el("div", "card-row");
            const words = el("div", "grow");
            words.append(el("strong", "", h.title), el("small", "muted", ago(h.at)));
            row.append(words, el("b", "", h.total ? `${h.score}/${h.total}` : "Done"));
            out.push(row);
        }
        if (!out.length) out.push(note("Finish a quiz while signed in and it will appear here."));
    } else if (tab === "matches") {
        for (const match of (await myMatches()).slice(0, 30)) {
            const s = await standing(match);
            const others = await Promise.all(match.players.filter(p => p !== uid).map(p => getPlayer(p)));
            const row = el("a", "card-row");
            row.href = "#match/" + match.id;
            const words = el("div", "grow");
            const scores = s.ranked.map(r => `${r.uid === uid ? "You" : match.who?.[r.uid]?.name || "Player"} ${r.score}/${r.total}`).join(" · ");
            words.append(el("strong", "", match.title),
                el("small", "muted", `vs ${others.map(o => `${o.name} @${o.username}`).join(", ")} · ${ago(match.at)}`),
                el("small", "muted", scores + (s.winner ? ` · Winner: ${s.winner === uid ? "You" : match.who?.[s.winner]?.name}` : "")));
            others.slice(0, 3).forEach(o => row.append(face(o, "small")));
            row.append(words, el("b", "tag " + s.mine, s.mine));
            out.push(row);
        }
        if (!out.length) out.push(note("No matches yet. Challenge a friend to start one."));
    } else if (tab === "ranks") {
        const boards = (await fs.getDoc(ref("users", uid))).data()?.boards || {};
        for (const [board, info] of Object.entries(boards)) {
            const mine = (await fs.getDoc(ref("boards", board, "entries", uid))).data();
            if (!mine) continue;
            const above = await fs.getCountFromServer(fs.query(col("boards", board, "entries"), fs.where("points", ">", mine.points)));
            const row = el("div", "card-row");
            const words = el("div", "grow");
            words.append(el("strong", "", info.title || board), el("small", "muted", `Best ${mine.score}/${mine.total} in ${mine.secs}s`));
            row.append(words, el("b", "", `#${above.data().count + 1}`));
            out.push(row);
        }
        if (!out.length) out.push(note("Play a ranked round (50 or more questions, one difficulty). Ranks earned from now on are listed here."));
    } else {
        const list = rows(await fs.getDocs(fs.query(col("users", uid, "history"), fs.orderBy("at", "desc"), fs.limit(500))));
        const results = [];
        for (const match of (await myMatches()).slice(0, 50)) results.push((await standing(match)).mine);
        const count = k => results.filter(r => r === k).length;
        const graded = list.filter(h => h.total);
        const average = graded.length ? Math.round(graded.reduce((a, h) => a + h.score / h.total, 0) / graded.length * 100) : 0;
        const player = await getPlayer(uid, true);
        const made = localQuizzes().length;
        const grid = el("div", "stats-grid");
        grid.append(stat(list.length, "Solo quizzes"), stat(average + "%", "Average score"), stat(count("Win"), "Wins"),
            stat(count("Loss"), "Losses"), stat(count("Draw"), "Draws"), stat(made, "Quizzes created"));
        const badges = [["🎯", "First quiz", list.length >= 1], ["🔥", "10 quizzes", list.length >= 10], ["🏅", "50 quizzes", list.length >= 50],
            ["💯", "Perfect score", graded.some(h => h.score === h.total && h.total >= 10)], ["⚔️", "First match", results.some(r => ["Win", "Loss", "Draw"].includes(r))],
            ["👑", "First win", count("Win") >= 1], ["🏆", "10 wins", count("Win") >= 10], ["✍️", "Quiz maker", made >= 1], ["⭐", "Level 6", levelOf(player.xp) >= 6]];
        const earned = badges.filter(b => b[2]).map(b => `${b[0]} ${b[1]}`);
        fs.setDoc(ref("players", uid), { badges: earned }, { merge: true }).catch(console.warn);
        const shelf = el("div", "badges");
        shelf.append(...badges.map(([icon, name, got]) => el("span", got ? "badge got" : "badge", `${got ? icon : "🔒"} ${name}`)));
        out.push(levelBar(player.xp), grid, el("h2", "", "Achievements"), shelf);
    }
    if (alive()) body.replaceChildren(...out);
}

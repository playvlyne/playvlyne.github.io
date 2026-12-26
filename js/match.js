/* Challenges, matchmaking and multiplayer matches */
<<<<<<< HEAD
import { fs, db, ref, col, rows, millis, me, el, button, toast, face, getPlayer, levelOf, ago } from "./fb.js?v=6";
import { BANKS, LEVELS, draw, loadBank } from "./banks/index.js?v=27";
import { ringPhone } from "./ring.js?v=6";
import { record, awardXP, shareActivity } from "./history.js?v=15";
import { ONLINE, fetchQuestions } from "./online.js?v=12";
import { DAY, PLAY, serverNow, syncClock, born, isOpen, isOver, timeLeft, inviteStatus } from "./clock.js?v=6";
=======
import { fs, db, ref, col, rows, millis, me, el, button, toast, face, getPlayer, levelOf, ago } from "./fb.js?v=5";
import { BANKS, LEVELS, draw, loadBank } from "./banks/index.js?v=26";
import { ringPhone } from "./ring.js?v=5";
import { record, awardXP, shareActivity } from "./history.js?v=14";
import { ONLINE, fetchQuestions } from "./online.js?v=11";
import { DAY, PLAY, serverNow, syncClock, born, isOpen, isOver, timeLeft, inviteStatus } from "./clock.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const MAX_BYTES = 850000;       // a Firestore record holds about 1 MB
const OPINION = ["Moral Dilemmas: What Would You Do?", "Would You Rather?", "Guess the Flag", "What's in the Picture?"];
const ANIME = "Anime Knowledge Challenge";
const category = title => title === ANIME ? "Anime" : /k-?drama/i.test(BANKS[title]?.[0] || "") || /k-?drama/i.test(title) ? "K-Drama"
    : /football|messi/i.test(title) ? "Sports" : /movie/i.test(title) ? "Movies" : /world/i.test(title) ? "Geography" : /celeb/i.test(title) ? "Celebrities" : "Knowledge";
const titles = () => [...new Set([ANIME, ...Object.keys(BANKS).filter(t => !OPINION.includes(t) && !/would you rather|moral/i.test(t)), ...Object.keys(ONLINE)])];

const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
async function questionsFor(title, level, amount, progress) {
    // amount 0 means every question there is
    if (title === ANIME) {
<<<<<<< HEAD
        const { animeQuestions } = await import("./anime-questions.js?v=7");
=======
        const { animeQuestions } = await import("./anime-questions.js?v=6");
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db
        const names = [["easy"], ["medium"], ["hard", "expert", "legendary"]];
        return shuffle(animeQuestions.filter(q => level === "" || names[level].includes(q.difficulty))).slice(0, amount || undefined).map(q => {
            const options = shuffle(q.options);
            return [q.question, options, options.indexOf(q.options[q.answer])];
        });
    }
    if (!BANKS[title]) {
        const all = ["easy", "medium", "hard"];
        const list = await fetchQuestions(title, amount || 5000, level === "" ? all : [all[level]], progress);
        return list.map(q => [q.q, q.options, q.answer]);
    }
    const bank = await loadBank(title);
    const pool = level === "" ? bank.pool : bank.levels[level];
    return draw(pool, amount || pool.length).map(q => [q.q, q.options, q.answer]);
}
// Matches made before this change keep their questions on the match itself
const loadQuestions = async match => JSON.parse(match.questions || (await fs.getDoc(ref("matches", match.id, "data", "questions"))).data().list);

export async function myMatches() {
    const list = rows(await fs.getDocs(fs.query(col("matches"), fs.where("players", "array-contains", me()), fs.limit(200))));
    return list.sort((a, b) => millis(b.at) - millis(a.at));
}

// Higher score wins, then the faster time. The same score and time is a draw.
export function rankEntries(match, entries) {
    const by = Object.fromEntries(entries.map(e => [e.id, e]));
    const ranked = entries.filter(e => e.status === "finished").map(e => ({ uid: e.id, score: e.score, total: e.total, secs: e.secs }))
        .sort((a, b) => b.score - a.score || a.secs - b.secs);
    ranked.forEach((r, i) => { const p = ranked[i - 1]; r.place = p && p.score === r.score && p.secs === r.secs ? p.place : i + 1; });
    const open = isOpen(match);
    const complete = isOver(match) || match.players.every(p => ["finished", "declined", "left"].includes(by[p]?.status) || (!by[p] && !open));
    const top = ranked.filter(r => r.place === 1);
    const winner = complete && ranked.length > 1 && top.length === 1 ? top[0].uid : null;
    const mineRow = ranked.find(r => r.uid === me());
    const mine = !complete ? "Waiting" : !mineRow || ranked.length < 2 ? "No result" : mineRow.place > 1 ? "Loss" : winner ? "Win" : "Draw";
    return { by, ranked, complete, winner, mine };
}
export const standing = async match => rankEntries(match, rows(await fs.getDocs(col("matches", match.id, "entries"))));

export async function notify(to, type, about = "") {
    const id = `${type}_${me()}_${about || "x"}`;
    await fs.setDoc(ref("users", to, "inbox", id), { type, from: me(), match: about, read: false, at: fs.serverTimestamp() });
    ringPhone(to, id);
}

async function createMatch(opponents, title, level, amount, progress) {
    const uid = me();
    await syncClock();
    const recent = await myMatches();
    const open = recent.filter(m => m.host === uid && isOpen(m));
    for (const match of open) {
        if (match.title !== title || !opponents.every(o => match.players.includes(o))) continue;
        const s = await standing(match);
        if (!s.complete) { toast("You already have this challenge waiting."); return match.id; }
    }
    if (open.filter(m => born(m) > serverNow() - 600000).length >= 5) { toast("Too many challenges. Wait a few minutes."); return null; }
    let questions;
    try { questions = await questionsFor(title, level, amount, progress); }
    catch (error) { console.warn(error); toast("Questions could not load. The question bank may be busy, so try again in a minute."); return null; }
    if (!questions.length) { toast("No questions for that choice."); return null; }
    if (progress() === false) return null;     // the player closed the window
    const size = () => new TextEncoder().encode(JSON.stringify(questions)).length;
    while (size() > MAX_BYTES) questions = questions.slice(0, Math.floor(questions.length * .9));
    const players = [uid, ...opponents];
    const who = {};
    for (const p of players) { const player = await getPlayer(p); who[p] = { name: player.name, username: player.username }; }
    const match = fs.doc(col("matches"));
    const batch = fs.writeBatch(db);
    batch.set(match, { host: uid, players, who, title, category: category(title), level: level === "" ? "Mixed" : LEVELS[level],
        count: questions.length, at: fs.serverTimestamp(), expires: fs.Timestamp.fromMillis(serverNow() + DAY) });
    batch.set(ref("matches", match.id, "data", "questions"), { list: JSON.stringify(questions) });
    // The sender reads this list to find invitations nobody answered
    batch.set(ref("pending", match.id), { at: fs.serverTimestamp() });
    await batch.commit();
    await fs.setDoc(ref("matches", match.id, "entries", uid), { status: "joined", score: 0, total: questions.length, secs: 0, answered: 0, seen: Date.now() });
    const failed = [];
    for (const to of opponents) await notify(to, "challenge", match.id).catch(() => failed.push(who[to].name));
    toast(failed.length ? `${failed.join(", ")} cannot be challenged right now.` : `Challenge sent: ${questions.length} questions.`);
    return match.id;
}

// The challenge window. friends: [{uid,name}] offered as extra players.
export function openChallenge(target, friends = []) {
    const box = el("dialog", "auth-box challenge-box");
    const form = el("form");
    const quiz = el("select"), level = el("select"), amount = el("select");
    quiz.append(...titles().map(t => new Option(`${category(t)} · ${t}`, t)));
    level.append(new Option("Mixed difficulty", ""), ...LEVELS.map((name, i) => new Option(name, i)));
    amount.append(...[10, 20, 30, 50, 100, 200, 500].map(n => new Option(`${n} questions`, n)), new Option("All questions", 0));
    const more = el("div", "checks");
    for (const friend of friends.filter(f => f.uid !== target.uid).slice(0, 30)) {
        const label = el("label"), tick = el("input");
        tick.type = "checkbox"; tick.value = friend.uid;
        label.append(tick, ` ${friend.name}`);
        more.append(label);
    }
    form.append(el("h2", "", `⚔️ Challenge ${target.name}`), quiz, level, amount);
    if (more.children.length) form.append(el("strong", "", "Invite more friends (up to 8 players)"), more);
    const note = el("small", "muted");
    const send = button("Send challenge", async () => {
        const extra = [...more.querySelectorAll(":checked")].map(x => x.value);
        send.disabled = true; note.textContent = "Preparing questions...";
        const progress = n => { if (n) note.textContent = `Loaded ${n} questions. Big sets take a few minutes.`; return box.open; };
        const id = await createMatch([target.uid, ...extra].slice(0, 7), quiz.value, level.value === "" ? "" : Number(level.value), Number(amount.value), progress)
            .catch(error => { console.warn(error); toast("Could not send the challenge."); });
        send.disabled = false; note.textContent = "";
        if (id && box.open) { box.close(); location.hash = "match/" + id; }
    }, "btn-primary");
    form.append(note, send, button("Cancel", () => box.close()));
    form.onsubmit = e => e.preventDefault();
    box.append(form);
    box.onclose = () => box.remove();
    document.body.append(box);
    box.showModal();
}

export async function randomOpponent() {
    const uid = me();
    const mine = (await getPlayer(uid, true));
    const open = rows(await fs.getDocs(fs.query(col("players"), fs.where("open", "==", true), fs.limit(100))))
        .filter(p => p.id !== uid && p.challenges !== false);
    if (!open.length) return toast("No one is waiting right now. Try again later.");
    const recent = (await myMatches()).slice(0, 5).flatMap(m => m.players);
    const fresh = open.filter(p => !recent.includes(p.id));
    const pool = (fresh.length ? fresh : open)
        .sort((a, b) => Math.abs(levelOf(a.xp) - levelOf(mine.xp)) - Math.abs(levelOf(b.xp) - levelOf(mine.xp))).slice(0, 5);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openChallenge({ uid: pick.id, ...pick });
}

export async function answerChallenge(match, accept) {
    await syncClock();
    if (!isOpen(match)) return toast("This challenge has expired.");
    const uid = me();
    const total = match.count ?? JSON.parse(match.questions).length;
    const mine = ref("matches", match.id, "entries", uid);
    if (!(await fs.getDoc(mine)).exists()) {
        await fs.setDoc(mine, { status: accept ? "joined" : "declined", score: 0, total, secs: 0, answered: 0, seen: Date.now() });
        await notify(match.host, accept ? "accepted" : "declined", match.id).catch(console.warn);
    }
    if (accept) location.hash = "match/" + match.id;
}

// The match page: lobby, live player status, the quiz itself and the results
export function renderMatch(box, id) {
    const uid = me();
    const people = el("div", "stack"), stage = el("div", "stack");
    let match, entries, stops = [], beat, clock, playing = false, closed = false, done = false;
    const mineRef = ref("matches", id, "entries", uid);
    const saveKey = `vlyne_match_${id}_${uid}`;
    const read = () => { try { return JSON.parse(localStorage.getItem(saveKey)) || null; } catch { return null; } };
    box.append(el("h1", "", "Multiplayer match"), people, stage);
    stage.append(el("p", "", "Loading..."));
    const gone = () => { stage.replaceChildren(el("p", "", "This match could not be opened. It may not be yours.")); };

    const statusOf = e => !e ? "invited" : e.status === "playing" && Date.now() - e.seen > 45000 ? "disconnected" : e.status;
    async function paintPeople() {
        const s = rankEntries(match, entries);
        const list = await Promise.all(match.players.map(p => getPlayer(p)));
        if (closed) return;
        people.replaceChildren(el("p", "muted", `${match.title} · ${match.category} · ${match.level} · ${ago(match.at)}`), ...list.map(p => {
            const e = s.by[p.uid], row = el("a", "card-row");
            row.href = "#u/" + p.uid;
            const words = el("div", "grow");
            words.append(el("strong", "", p.name + (p.uid === uid ? " (you)" : "")), el("small", "muted", `@${p.username} · Level ${levelOf(p.xp)}`));
            const state = p.uid === match.host ? statusOf(e) : inviteStatus(match, e, statusOf(e));
            const label = state === "playing" ? `playing ${e.answered}/${e.total}` : state === "pending" ? `pending · ${timeLeft(match)}` : state;
            row.append(face(p), words, el("span", "tag " + state, label));
            return row;
        }));
    }
    function results(s) {
        const list = [];
        list.push(el("h2", "", !s.complete ? "Waiting for the others" : s.winner ? `🏆 ${s.winner === uid ? "You win!" : `${match.who[s.winner].name} wins`}`
            : s.ranked.length > 1 ? "It's a draw" : "No contest: only one player finished"));
        for (const r of s.ranked) {
            const row = el("div", "card-row" + (r.uid === uid ? " me" : ""));
            const words = el("div", "grow");
            words.append(el("strong", "", match.who[r.uid]?.name || "Player"), el("small", "muted", `@${match.who[r.uid]?.username} · ${r.secs}s · ${Math.round(r.score / r.total * 100)}%`));
            row.append(el("b", "", `#${r.place}`), words, el("b", "", `${r.score}/${r.total}`));
            list.push(row);
        }
        const own = s.by[uid];
        if (own?.status === "finished") list.push(button("📤 Share results", () => window.VUI.share(
            `I scored ${own.score}/${own.total} in a ${match.title} match on Vlyne. Think you can beat me?`, location.href.split("#")[0]), "btn-primary"));
        if (s.complete && s.winner === uid) awardXP("win-" + id, 30);
        return list;
    }
    function paintStage() {
        if (playing || closed) return;
        const s = rankEntries(match, entries);
        const mine = s.by[uid];
        const open = isOpen(match), over = isOver(match);
        const accepted = match.players.some(p => p !== match.host && s.by[p] && s.by[p].status !== "declined");
        if (mine?.status === "finished" || (s.complete && s.ranked.length && (over || !mine || mine.status === "declined"))) stage.replaceChildren(...results(s));
        else if (over || (!open && (!mine || !accepted))) stage.replaceChildren(el("p", "", "This challenge has expired."));
        else if (!mine) stage.replaceChildren(el("p", "", `${match.who[match.host]?.name} challenged you.`),
            el("p", "muted", `${match.count || ""} questions · ${timeLeft(match)} to answer`),
            button("Accept", () => answerChallenge(match, true), "btn-primary"), button("Reject", async () => { await answerChallenge(match, false); location.hash = "inbox"; }));
        else if (mine.status === "declined") stage.replaceChildren(el("p", "", "You rejected this challenge."));
        else {
            const others = match.players.filter(p => p !== uid);
            const ready = others.some(p => s.by[p] && s.by[p].status !== "declined");
            const out = others.every(p => s.by[p]?.status === "declined");
            stage.replaceChildren(el("p", "", out ? "Your challenge was rejected." : ready ? "Ready when you are. Everyone answers on their own, and speed breaks ties." : "Waiting for someone to accept..."));
            if (ready) stage.append(button(read() ? "Continue" : "▶ Start", start, "btn-primary"));
        }
    }
    async function start() {
        if (isOver(match)) return paintStage();
        let questions;
        try { questions = await loadQuestions(match); }
        catch (error) { console.warn(error); return toast("Questions could not load. Check your connection and try again."); }
        const state = read() || { picks: [], began: Date.now() };
        const keep = () => localStorage.setItem(saveKey, JSON.stringify(state));
        const score = () => state.picks.filter((p, i) => p === questions[i][2]).length;
        const send = status => fs.setDoc(mineRef, { status, score: score(), total: questions.length, answered: state.picks.length,
            secs: Math.max(1, Math.round((Date.now() - state.began) / 1000)), seen: Date.now() });
        playing = true; keep();
        await send("playing");
        shareActivity(`Playing a match: ${match.title}`);
        beat = setInterval(() => send("playing").catch(console.warn), 20000);
        async function finish() {
            clearInterval(beat); done = true;
            await send("finished");
            playing = false;
            record({ title: match.title, score: score(), total: questions.length, match: true });
            awardXP("match-" + id, 20 + score());
            for (const to of match.players.filter(p => p !== uid && entries.some(e => e.id === p && e.status !== "declined")))
                notify(to, "result", id).catch(console.warn);
            entries = [...entries.filter(e => e.id !== uid), { id: uid, status: "finished", score: score(), total: questions.length, secs: Math.round((Date.now() - state.began) / 1000) }];
            paintStage();
        }
        function ask() {
            if (closed) return;
            const at = state.picks.length;
            if (at >= questions.length) {
                stage.replaceChildren(el("p", "", "Saving your score..."));
                return finish().catch(error => { console.warn(error); stage.replaceChildren(el("p", "", "Could not save your score."), button("Try again", finish, "btn-primary")); });
            }
            const [q, options, answer] = questions[at];
            const list = options.map((text, i) => button(text, () => {
                state.picks.push(i); keep();
                list.forEach((b, j) => { b.onclick = null; if (j === answer) b.classList.add("is-right"); });
                if (i !== answer) list[i].classList.add("is-wrong");
                send("playing").catch(console.warn);
                clock = setTimeout(ask, 900);
            }));
            const card = el("div", "player");
            card.append(el("small", "", `${at + 1} of ${questions.length}`), el("h2", "", q), ...list);
            stage.replaceChildren(card);
        }
        ask();
    }
    let first = true;
    const update = () => {
        if (!match || !entries || closed) return;
        paintPeople().catch(console.warn);
        if (first || !playing) paintStage();
        first = false;
    };
    syncClock().then(() => update());
    stops.push(fs.onSnapshot(ref("matches", id), snap => { if (!snap.exists()) return gone(); match = snap.data(); match.id = id; update(); }, gone));
    stops.push(fs.onSnapshot(col("matches", id, "entries"), snap => { entries = rows(snap); update(); }, gone));
    const refresh = setInterval(() => match && entries && paintPeople().catch(console.warn), 20000);
    // Called when the player leaves this page
    return () => {
        closed = true;
        stops.forEach(stop => stop());
        clearInterval(beat); clearInterval(refresh); clearTimeout(clock);
        const state = read();
        if (playing && !done && state) fs.updateDoc(mineRef, { status: "left", seen: Date.now() }).catch(console.warn);
    };
}

/* Leaderboards: one per quiz. Ranked rounds are 20 questions across all difficulties.
   Higher score wins; a faster time breaks a tie. Signed-in players only. */
const SDK = "https://www.gstatic.com/firebasejs/10.12.2/firebase-";

async function connect() {
    const [app, auth, store] = await Promise.all(["app", "auth", "firestore"].map(name => import(`${SDK}${name}.js`)));
    const me = auth.getAuth(app.getApp());
    await me.authStateReady();
    return { user: me.currentUser, db: store.getFirestore(app.getApp()), f: store };
}
// The bank size is part of the name, so a bigger question bank starts a fresh board
export const boardId = quiz => `${quiz.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${quiz.pool.length}`;
export const isRanked = quiz => !!quiz.levels && quiz.count === 20 && quiz.ticked?.length === 3;

export async function submit(board, score, secs) {
    const { user, db, f } = await connect();
    if (!user) return "Sign in before your next round to appear on the leaderboard.";
    const profile = (await f.getDoc(f.doc(db, "users", user.uid))).data() || {};
    const ref = f.doc(db, "boards", board, "entries", user.uid);
    const points = score * 100000 - secs;
    if ((await f.getDoc(ref)).data()?.points >= points) return "Your best score stays on the leaderboard.";
    const photo = String(profile.photo || "");
    await f.setDoc(ref, { name: String(profile.name || user.displayName || "Player").slice(0, 40), username: profile.username || "",
        photo: photo.length < 60000 ? photo : "", score, total: 20, secs, points, at: f.serverTimestamp() });
    return "New best. You are on the leaderboard.";
}

const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
};
function row(entry, place, mine) {
    const item = el("li", mine ? "rank-row me" : "rank-row");
    const face = el("span", "rank-face", (entry.name || "P")[0].toUpperCase());
    if (/^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"')]+)$/.test(entry.photo || "")) {
        face.textContent = "";
        face.style.backgroundImage = `url("${entry.photo}")`;
    }
    const who = el("span", "rank-who");
    who.append(el("strong", "", entry.name), el("small", "", "@" + entry.username));
    item.append(el("b", "", `#${place}`), face, who, el("span", "rank-score", `${entry.score}/20 · ${entry.secs}s`));
    return item;
}

// Opens over the quiz, so the round is not lost
export async function showBoard(quiz) {
    const box = el("dialog", "auth-box rank-box");
    const close = el("button", "btn btn-secondary", "Back to my quiz");
    close.type = "button";
    close.onclick = () => box.close();
    box.onclose = () => box.remove();
    const body = el("div");
    body.setAttribute("aria-busy", "true");
    box.append(el("h2", "", `🏆 ${quiz.title}`), el("p", "", "Ranked rounds: 20 questions, all difficulties."), body, close);
    document.body.append(box);
    box.showModal();
    try {
        const { user, db, f } = await connect();
        const entries = f.collection(db, "boards", boardId(quiz), "entries");
        const top = (await f.getDocs(f.query(entries, f.orderBy("points", "desc"), f.limit(20)))).docs;
        const list = el("ol", "rank-list");
        list.append(...top.map((d, i) => row(d.data(), i + 1, d.id === user?.uid)));
        body.replaceChildren(top.length ? list : el("p", "", "No scores yet. Be the first."));
        if (!user) body.append(el("p", "", "Sign in to get your own place."));
        else if (!top.some(d => d.id === user.uid)) {
            const mine = (await f.getDoc(f.doc(entries, user.uid))).data();
            if (mine) {
                const ahead = (await f.getCountFromServer(f.query(entries, f.where("points", ">", mine.points)))).data().count;
                list.append(row(mine, ahead + 1, true));
            }
        }
    } catch (error) {
        console.warn(error);
        body.replaceChildren(el("p", "", "Could not load the leaderboard. Check your connection."));
    } finally { body.removeAttribute("aria-busy"); }
}

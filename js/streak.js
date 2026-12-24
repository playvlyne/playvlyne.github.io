/* Daily streak: saved on the account when signed in, in this browser for guests. One missed day can be revived for free. */
(function () {
    const KEY = "vlyne_streak";
    const EARLY = ["We appreciate and love you 💜", "You keep showing up, and we love it 🥰", "That brain is on fire 🧠🔥", "Vlyne is happier with you here 🎉"];
    const LEGEND = ["Past 100 days: you are Vlyne royalty 👑", "A true legend. Thank you for staying with us 🏆💜", "Few ever get this far. We are grateful for you 🌟🙏"];
    // Whole days in the player's own time zone
    const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
    const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

    let record = null, uid = null, cloud = null;
    const guest = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
    const ref = () => cloud.doc(cloud.db, "users", uid);
    function keep(s) {
        record = s;
        if (uid) cloud.setDoc(ref(), { streak: s }, { merge: true }).catch(console.warn);
        else save(s);
    }

    // Counts today's visit. A new account starts from the guest streak on this device.
    async function load() {
        const who = uid;
        let s, fresh = false;
        try {
            if (who) {
                s = (await cloud.getDoc(ref())).data()?.streak;
                if (!s) { s = guest(); fresh = true; }
            } else s = guest();
        } catch (error) {
            console.warn(error);      // never overwrite an account streak we could not read
            if (who === uid) { record = null; redraw(); }
            return;
        }
        if (who !== uid) return;      // signed in or out while loading
        const now = today();
        if (!s) keep({ count: 1, last: now });
        else if (now - s.last === 1) keep({ count: s.count + 1, last: now });
        else if (fresh) keep(s);
        else record = s;
        redraw();
    }

    function card() {
        const gap = today() - record.last;
        const s = { ...record, state: gap <= 1 ? "lit" : gap === 2 ? "grace" : "broken" };
        const box = document.createElement("section");
        box.className = s.state === "lit" ? "streak" : "streak off";
        box.dataset.key = `${s.state}-${s.count}-${today()}`;
        const days = n => `${n} day${n === 1 ? "" : "s"}`;
        const list = s.count > 100 ? LEGEND : EARLY;
        const title = s.state === "lit" ? `${days(s.count)} streak` : s.state === "grace" ? "Your flame is fading" : "Your streak ended";
        const text = s.state === "lit" ? `You have used Vlyne for ${days(s.count)} straight. ${list[s.count % list.length]}`
            : s.state === "grace" ? `You missed a day. Revive your ${days(s.count)} streak for free today 🕯️`
            : `It reached ${days(s.count)}. Light a new flame today 💪`;
        box.innerHTML = `<span class="flame" aria-hidden="true">🔥</span><p><strong></strong><span></span></p>`;
        box.querySelector("strong").textContent = title;
        box.querySelector("p span").textContent = text;
        if (s.state !== "lit") {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "btn btn-primary";
            b.textContent = s.state === "grace" ? "Revive streak" : "Start again";
            b.onclick = () => { keep({ count: s.state === "grace" ? s.count + 1 : 1, last: today() }); redraw(); };
            box.append(b);
        }
        return box;
    }

    // Shown at the top of the homepage and under the profile card
    const view = document.getElementById("view");
    function place() {
        const hero = view.querySelector(".vhero"), profile = view.querySelector(".profile-card");
        if (!hero && !profile) return;
        if (record && !view.querySelector(".streak")) hero ? hero.before(card()) : profile.after(card());
    }
    function redraw() {
        view.querySelector(".streak")?.remove();
        place();
    }
    new MutationObserver(place).observe(view, { childList: true });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });

    // Wait to know who is playing before counting the day
    const SDK = "https://www.gstatic.com/firebasejs/10.12.2/firebase-";
    Promise.all(["app", "auth", "firestore"].map(name => import(`${SDK}${name}.js`))).then(([app, auth, store]) => {
        cloud = { db: store.getFirestore(app.getApp()), doc: store.doc, getDoc: store.getDoc, setDoc: store.setDoc };
        auth.onAuthStateChanged(auth.getAuth(app.getApp()), user => {
            uid = user?.uid || null;
            record = null;
            redraw();
            load();
        });
    }).catch(error => { console.warn(error); load(); });
})();

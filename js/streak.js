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

    // Vlyne's streak is a bloom: smiling while alive, drooping on the missed day, a bare seed when lost
    function bloom(state, count) {
        const petal = count > 100 ? "#ffc933" : state === "grace" ? "#a99bb8" : "#ff6fb5";
        const face = state === "lit" ? "M19 19q1.500-2 3 0M26 19q1.500-2 3 0M20 25q4 4 8 0" : "M19 20h3M26 20h3M21 27q3-3 6 0";
        if (state === "broken") return '<svg class="bloom broken" viewBox="0 0 48 56" aria-hidden="true"><path d="M13 42h22l-4 12H17Z" fill="#8d7ca6"/><ellipse cx="24" cy="38" rx="7" ry="5" fill="#b9a98f"/></svg>';
        return `<svg class="bloom ${state}" viewBox="0 0 48 56" aria-hidden="true"><path d="M24 34v10M24 40q-10 1-11-7 9-1 11 7q1-8 11-7-1 8-11 7" stroke="#27d9a0" stroke-width="3" fill="#27d9a0"/>
          <g class="head"><g fill="${petal}">${[0, 60, 120, 180, 240, 300].map(r => `<circle cx="24" cy="11" r="8" transform="rotate(${r} 24 22)"/>`).join("")}</g>
          <circle cx="24" cy="22" r="11" fill="#ffe27a"/><path d="${face}" stroke="#25104a" stroke-width="2" fill="none" stroke-linecap="round"/></g>
          <path d="M13 42h22l-4 12H17Z" fill="#9b6bff"/></svg>`;
    }
    const days = n => `${n} day${n === 1 ? "" : "s"}`;
    function status() {
        const gap = today() - record.last;
        return { ...record, state: gap <= 1 ? "lit" : gap === 2 ? "grace" : "broken" };
    }
    function card() {
        const s = status(), box = document.createElement("section");
        const list = s.count > 100 ? LEGEND : EARLY;
        const title = s.state === "lit" ? `${days(s.count)} in bloom` : s.state === "grace" ? "Your bloom is drooping" : "Your bloom is resting";
        const text = s.state === "lit" ? `You have used Vlyne for ${days(s.count)} straight. ${list[s.count % list.length]}`
            : s.state === "grace" ? `You missed a day. Water it today to keep your ${days(s.count)} streak, it is free 💧`
            : `Your streak reached ${days(s.count)}. Plant a new seed today 🌱`;
        box.className = `streak ${s.state}`;
        box.innerHTML = `${bloom(s.state, s.count)}<strong></strong><p></p>`;
        box.querySelector("strong").textContent = title;
        box.querySelector("p").textContent = text;
        if (s.state !== "lit") {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = s.state === "grace" ? "Water my bloom" : "Plant a new seed";
            b.onclick = () => { keep({ count: s.state === "grace" ? s.count + 1 : 1, last: today() }); redraw(); };
            box.append(b);
        }
        return box;
    }

    // Always at the top: the bloom with its day count, and a note underneath
    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = "streak-badge";
    badge.hidden = true;
    document.querySelector(".top-actions").prepend(badge);
    let note = null;
    const closeNote = () => { note?.remove(); note = null; };
    function openNote() {
        closeNote();
        note = card();
        note.classList.add("streak-note");
        note.style.top = `${Math.max(8, badge.getBoundingClientRect().bottom + 10)}px`;
        const x = document.createElement("button");
        x.type = "button"; x.className = "streak-x"; x.textContent = "✕";
        x.setAttribute("aria-label", "Close");
        x.onclick = closeNote;
        note.append(x);
        document.body.append(note);
    }
    badge.onclick = () => note ? closeNote() : openNote();
    addEventListener("hashchange", closeNote);

    const view = document.getElementById("view");
    function place() {
        const profile = view.querySelector(".profile-card");
        if (record && profile && !view.querySelector(".streak")) profile.after(card());
    }
    function redraw() {
        view.querySelector(".streak")?.remove();
        badge.hidden = !record;
        if (!record) return closeNote();
        const s = status();
        badge.innerHTML = `${bloom(s.state, s.count)}<small>${s.state === "lit" ? days(s.count) : s.state === "grace" ? "Water me" : "New seed"}</small>`;
        badge.setAttribute("aria-label", `Streak: ${badge.textContent}`);
        place();
        let seen;
        try { seen = localStorage.getItem("vlyne_streak_seen"); } catch {}
        // Opens by itself once a day, from the second day, and only on the homepage
        const due = record.count > 1 && /^(#home)?$/.test(location.hash) && seen !== String(today());
        if (due) try { localStorage.setItem("vlyne_streak_seen", today()); } catch {}
        if (note || due) openNote();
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

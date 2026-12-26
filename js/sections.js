/* Home, the six sections and one player that runs every quiz in content.js */
<<<<<<< HEAD
import { cover } from "./covers.js?v=12";
import { BANK } from "./content.js?v=10";
import { BANKS, LEVELS, draw, loadBank } from "./banks/index.js?v=27";
import { ONLINE, CREDIT, fetchQuestions } from "./online.js?v=12";
import { rankedSize, boardId, submit, openRanking } from "./ranking.js?v=18";
import { CATALOG, LINKS } from "./catalog.js?v=8";
=======
import { cover } from "./covers.js?v=11";
import { BANK } from "./content.js?v=9";
import { BANKS, LEVELS, draw, loadBank } from "./banks/index.js?v=26";
import { ONLINE, CREDIT, fetchQuestions } from "./online.js?v=11";
import { rankedSize, boardId, submit, openRanking } from "./ranking.js?v=17";
import { CATALOG, LINKS } from "./catalog.js?v=7";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

export const SECTIONS = {
    trend: ["🔥", "Trending", "What's popular"],
    subjective: ["💬", "Subjective", "What you think"],
    fun: ["🎉", "Personality & Fun", "Discover yourself and play"],
    kdrama: ["🇰🇷", "K-Drama", "Trivia, personality and hot takes"],
    hub: ["📚", "Quiz Hub", "What you know"],
    challenge: ["🏆", "Challenge", "What you can achieve"],
    lifestyle: ["✨", "Lifestyle", "How you live"]
};

// Wikipedia article whose picture each place uses. Change a name to change the photo.
const PHOTOS = { trend: "Taylor Swift", subjective: "Oprah Winfrey", fun: "Will Smith", hub: "Albert Einstein", kdrama: "Lee Min-ho", challenge: "Usain Bolt", lifestyle: "Rihanna" };

export async function photo(node, title, width = 500) {
    try {
        const reply = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        const small = (await reply.json()).thumbnail?.source;
        if (!small) return;
        const img = new Image();
        img.onload = () => {
            node.style.setProperty("--photo", `url("${img.src}")`);
            node.classList.add("has-photo");
        };
        img.onerror = () => { if (img.src !== small) img.src = small; };
        img.src = small.replace(/\/\d+px-/, `/${width}px-`);
    } catch (error) { console.warn(error); }
}

export function countPlay() {
    try { localStorage.setItem("vlyne_played", (Number(localStorage.getItem("vlyne_played")) || 0) + 1); } catch {}
}

export function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
}
export function button(cls, text, run) {
    const node = el("button", cls, text);
    node.type = "button";
    node.onclick = run;
    return node;
}
// Homepage quizzes: [emoji, title, size, question banks]. Anime has its own setup page.
const FEATURED = [
    ["🎌", "Anime", 988],
    ["⚽", "Football", 629, ["Guess the Footballer", "Messi vs Ronaldo: The GOAT Debate"]],
    ["🧠", "General Knowledge", 461, ["General Knowledge Challenge"]],
    ["🎬", "Movies", 486, ["The Ultimate Movie Quiz"]],
    ["🌍", "Geography", 645, ["How Well Do You Know Your World?"]],
    ["🌟", "Celebrities", 303, ["Guess the Celebrity"]]
];
function playSection(view) {
    const block = el("section", "home-block");
    block.id = "play-now";
    const grid = el("div", "featured");
    const home = () => { window.vlyneBackTo(null); renderHomePage(view); };
    for (const [emoji, title, size, banks] of FEATURED) {
        const card = el("article", "featured-card");
        const open = banks ? button("btn play-btn", "▶ Play", () => {
            open.disabled = true;
            open.setAttribute("aria-busy", "true");
            open.textContent = "Loading...";
            Promise.all(banks.map(loadBank)).then(parts => {
                if (!card.isConnected) return;     // the player moved on while it loaded
                const pool = parts.flatMap(part => part.pool);
                const levels = LEVELS.map((_, n) => parts.flatMap(part => part.levels[n]));
                choose(view, { title, photo: parts[0].photo, pool, levels, questions: draw(pool) }, "trend", home);
                scrollTo(0, 0);
            }).catch(error => {
                console.warn(error);
                open.disabled = false;
                open.removeAttribute("aria-busy");
                open.textContent = "Tap to retry";
            });
        }) : el("a", "btn play-btn", "▶ Play");
        if (!banks) open.href = "#quiz";
        open.setAttribute("aria-label", `Play ${title}`);
        card.append(el("strong", "", title), el("small", "", `${size} questions`), open);
        cover(card, title, "home");
        grid.append(card);
    }
    block.append(el("h2", "", "Play now"), el("p", "lead", "Pick your difficulty and how many questions. No account needed."), grid);
    return block;
}

// Home: the header, and how it works. The sidebar does the navigating.
const HOME_INFO = `
  <section class="home-block">
    <p class="eyebrow">HOW IT WORKS</p>
    <h2>Make. Send. Laugh.</h2>
    <ol class="steps picture-steps"><li><img src="https://images.pexels.com/photos/8263318/pexels-photo-8263318.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>Make it</strong><span>Pick a quiz, edit the questions and tick the true answers.</span></li><li><img src="https://images.pexels.com/photos/6140384/pexels-photo-6140384.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>Send it</strong><span>Share your link on WhatsApp or your group chat.</span></li><li><img src="https://images.pexels.com/photos/34340803/pexels-photo-34340803.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>See who wins</strong><span>The leaderboard shows who scored highest.</span></li></ol>
  </section>`;

// Two friends hugging, drawn for Vlyne
const BUDDIES = `<svg class="buddies" viewBox="0 0 220 140" role="img" aria-label="Two little Vlyne creatures hugging">
<ellipse cx="110" cy="130" rx="78" ry="7" fill="#000" opacity=".25"/>
<g class="buddy-a">
<path d="M45 52 40 18 70 38ZM97 36 118 16 116 50Z" fill="#9b6bff"/>
<ellipse cx="80" cy="82" rx="46" ry="46" fill="#9b6bff"/>
<ellipse cx="80" cy="100" rx="26" ry="22" fill="#d9c6ff"/>
<path d="M63 72q7-9 14 0M91 72q7-9 14 0M80 85q5 6 10 0" fill="none" stroke="#25104a" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="60" cy="84" r="6" fill="#ff6fb5" opacity=".7"/>
</g>
<g class="buddy-b">
<circle cx="126" cy="50" r="14" fill="#e6b83c"/><circle cx="170" cy="50" r="14" fill="#e6b83c"/>
<ellipse cx="146" cy="88" rx="40" ry="40" fill="#e6b83c"/>
<ellipse cx="146" cy="104" rx="22" ry="18" fill="#ffe9ad"/>
<path d="M126 80q6-8 12 0M154 80q6-8 12 0M141 92q5 6 10 0" fill="none" stroke="#25104a" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="168" cy="92" r="6" fill="#ff6fb5" opacity=".7"/>
</g>
<path class="arm" d="M108 104q18 16 38 3" fill="none" stroke="#7b3fd0" stroke-width="13" stroke-linecap="round"/>
<path class="heart" d="M118 30c-16-10-11-24 0-15 11-9 16 5 0 15Z" fill="#ff6fb5"/>
</svg>`;

// What the two friends say to each other, one line at a time
const CHATTER = ["Bet you don't know my favourite food 👀", "Say less. I know you too well.", "Messi or Ronaldo? Choose carefully.",
    "If you fail my quiz, we need to talk.", "Loser buys the jollof 🍛", "Best friends? Prove it."];
function scene() {
    const stage = el("div", "stage");
    const bubble = el("p", "bubble", CHATTER[0]);
    stage.innerHTML = BUDDIES;
    for (const [n, emoji] of ["⚽", "🎌", "🎬", "🎵", "🌍"].entries()) {
        const orb = el("span", `orb orb-${n}`, emoji);
        orb.setAttribute("aria-hidden", "true");
        stage.append(orb);
    }
    stage.prepend(bubble);
    let at = 0;
    const talk = setInterval(() => {
        if (!stage.isConnected) return clearInterval(talk);     // the player left the homepage
        bubble.textContent = CHATTER[++at % CHATTER.length];
        bubble.classList.remove("pop");
        void bubble.offsetWidth;     // restarts the pop animation
        bubble.classList.add("pop");
    }, 3200);
    return stage;
}

export function renderHomePage(view) {
    const hero = el("section", "vhero");
    const make = el("a", "btn btn-secondary", "Make a quiz for friends");
    make.href = "#new";
    const playNow = button("btn btn-primary", "▶ Play a quiz", () =>
        document.getElementById("play-now").scrollIntoView({ behavior: "smooth" }));
    const actions = el("div", "hero-actions");
    const duel = el("a", "btn btn-duel", "⚔️ Challenge a Friend");
    duel.href = "#friends";
    duel.append(el("b", "badge-dot"));
    duel.lastChild.dataset.badge = "challenge";
    const find = el("a", "btn btn-secondary", "🔍 Find Players");
    find.href = "#players";
    actions.append(playNow, make, duel, find);
    const title = el("h1", "", "Think you know? ");
    title.append(el("em", "", "Prove it."));
    const words = el("div", "vhero-words");
    words.append(title, el("p", "", "Football, anime, movies and more. Play solo, or find out which friend really knows you."),
        actions, el("small", "", "Free. No account needed."));
    hero.append(words, scene());
    view.replaceChildren(hero, playSection(view));
    view.insertAdjacentHTML("beforeend", HOME_INFO);
    if (window.vlyneInstallCard) view.append(window.vlyneInstallCard());
}

// Listed titles whose question bank has a longer name
export const ALIASES = { "Moral Dilemmas": "Moral Dilemmas: What Would You Do?" };

export function renderSection(view, key) {
    window.vlyneBackTo(null);
    const [, title, text] = SECTIONS[key];
    const head = el("div", "section-heading");
    head.append(el("h1", "", title), el("p", "", text));
    photo(head, PHOTOS[key], 960);

    const open = quiz => choose(view, quiz, key, () => renderSection(view, key));
    const ready = BANK.filter(quiz => key === "trend" ? quiz.trending : [].concat(quiz.section).some(s => (s === "personality" ? "fun" : s) === key));
    const used = new Set();
    function tile(name) {
        const node = makeTile(name);
        cover(node, name, key);
        return node;
    }
    function makeTile(name) {
        const bank = ALIASES[name] || name;
        const quiz = BANK.find(q => key === "subjective" && name === "This or That" && q.id === "this-or-that-1")
            || ready.find(q => q.title === name);
        if (!quiz && BANKS[bank]) {
            const tileButton = button("tile", "", () => loadBank(bank).then(open).catch(error => {
                console.warn(error);
                tileButton.lastChild.textContent = "Could not load. Tap to retry";
            }));
            tileButton.append(el("strong", "", name), el("span", "tag-play", "▶ Play"));
            return tileButton;
        }
        if (!quiz && ONLINE[name]) {
            const card = button("tile", "", () => chooseOnline(view, name, key, () => renderSection(view, key)));
            card.append(el("strong", "", name), el("span", "tag-play", "▶ Play"));
            return card;
        }
        const href = LINKS[key]?.[name];
        const card = quiz ? button("tile", "", () => open(quiz)) : el(href ? "a" : "div", href ? "tile" : "tile soon");
        if (quiz) used.add(quiz);
        else if (href) card.href = href;
        card.append(el("strong", "", name), el("span", quiz || href ? "tag-play" : "tag-soon", href?.startsWith("#new") ? "＋ Create" : quiz || href ? "▶ Play" : "Coming Soon"));
        return card;
    }

    const blocks = (CATALOG[key] || []).map(([group, names]) => {
        const block = el("section", "home-block");
        const grid = el("div", "tile-grid");
        grid.append(...names.map(tile));
        if (group) block.append(el("h2", "", group));
        block.append(grid);
        return block;
    });
    // Quizzes in content.js that are not on the lists above stay visible
    const extra = ready.filter(q => !used.has(q));
    if (extra.length && blocks.length) blocks[0].lastChild.append(...extra.map(quiz => {
        const card = button("tile", "", () => open(quiz));
        card.append(el("strong", "", quiz.title), el("span", "tag-play", "▶ Play"));
        cover(card, quiz.title, key);
        return card;
    }));
    view.replaceChildren(head, ...blocks);
}

// Banked quizzes: tick difficulty levels, then pick how many questions
function setup(view, quiz, key, back) {
    const ticked = new Set(quiz.ticked || [0, 1, 2]);
    let count = quiz.count || 20;
    const box = el("div", "choose bank-setup");
    const time = el("select", "timer-pick");
    for (const s of [0, 10, 20, 30]) time.append(new Option(s ? `${s} seconds per question` : "No timer", s));
    time.value = quiz.seconds || 0;
    const chosen = () => quiz.levels ? [...ticked].flatMap(n => quiz.levels[n]) : quiz.pool;
    const chip = (text, on, run) => {
        const b = button(on ? "btn btn-primary" : "btn btn-secondary", text, run);
        b.setAttribute("aria-pressed", on);
        return b;
    };
    const ranking = () => {
        const level = ticked.size === 1 ? [...ticked][0] : 0;
        openRanking({ title: quiz.title, levels: LEVELS.map((name, n) => ({ name, bank: quiz.levels[n].length })), level,
            size: rankedSize(Math.min(count, quiz.levels[level].length), quiz.levels[level].length), alive: () => box.isConnected });
    };
    function paint() {
        const pool = chosen();
        box.replaceChildren(quiz.levels ? button("rank-open", "🏆 Ranking", ranking) : "",
            el("h1", "", quiz.title), el("p", "", `${quiz.pool.length} questions available`));
        if (quiz.levels) {
            const row = el("div", "q-actions");
            row.append(...LEVELS.map((name, n) => chip(`${name} (${quiz.levels[n].length})`, ticked.has(n), () => {
                ticked.has(n) ? ticked.delete(n) : ticked.add(n);
                paint();
            })));
            box.append(el("h2", "", "Difficulty"), row);
        }
        const amounts = el("div", "q-actions");
        const sizes = [10, 20, 50, 100, 200, 500].filter(n => n < pool.length);
        if (pool.length) sizes.push(pool.length);
        const picked = Math.min(count, pool.length);
        amounts.append(...sizes.map(n => chip(n === pool.length ? `All ${n}` : n, n === picked, () => { count = n; paint(); })));
        const start = button("btn btn-primary", "▶ Play", () => play(view, { ...quiz, chosen: pool, count: picked,
            ticked: [...ticked], seconds: Number(time.value), used: false, questions: draw(pool, picked), menuBack: back }, key));
        start.disabled = !pool.length;
        box.append(el("h2", "", "Number of questions"), amounts, time, start,
            quiz.levels ? el("small", "", "Ranked: tick one difficulty only and play 50 questions or more. Signed-in players' name, username and photo show publicly on the leaderboard.") : "",
            quiz.pool.some(row => row[4]) ? "" : button("btn btn-secondary", "Create and send to friends", () => {
                const questions = draw(pool.length ? pool : quiz.pool);
                window.VLYNE_PRESET = { e: "🧠", n: quiz.title, z: quiz.levels ? 1 : 0,
                    q: questions.map(q => [q.q, q.options, q.answer]) };
                location.hash = "new/zz";
            }));
    }
    paint();
    view.replaceChildren(box);
    return box;
}

// Online banks: same choices as the other quizzes, questions downloaded on Play
export function chooseOnline(view, title, key, back) {
    window.vlyneBackTo(back);
    const names = ["easy", "medium", "hard"];
    const ticked = new Set(names);
    let count = 20, seconds = 0;
    const box = el("div", "choose bank-setup");
    const chip = (text, on, run) => {
        const node = button(on ? "btn btn-primary" : "btn btn-secondary", text, run);
        node.setAttribute("aria-pressed", on);
        return node;
    };
    const status = el("p", "load-status");
    status.setAttribute("role", "status");
    async function get(amount) {
        const controls = box.querySelectorAll("button, select");
        controls.forEach(c => { c.disabled = true; });
        status.textContent = "Getting questions...";
        status.setAttribute("aria-busy", "true");
        try {
            const list = await fetchQuestions(title, amount, [...ticked], n => { status.textContent = `Got ${n} of ${amount} questions...`; });
            return box.isConnected ? list : null;     // the player may have left while it loaded
        } catch (error) {
            console.warn(error);
            status.textContent = "Could not get the questions. Check your connection and try again.";
            return null;
        } finally { status.removeAttribute("aria-busy"); controls.forEach(c => { c.disabled = false; }); }
    }
    async function start() {
        const questions = await get(count);
        if (!questions) return;
        status.textContent = "";
        play(view, { title, photo: ONLINE[title].photo, questions, seconds, menuBack: back,
            fresh: () => { view.replaceChildren(box); window.vlyneBackTo(back); start(); },
            menu: () => chooseOnline(view, title, key, back) }, key);
    }
    async function send() {
        const questions = await get(20);
        if (!questions) return;
        window.VLYNE_PRESET = { e: "🧠", n: title, z: 1, q: questions.map(q => [q.q, q.options, q.answer]) };
        location.hash = "new/zz";
    }
    function paint() {
        const levels = el("div", "q-actions"), amounts = el("div", "q-actions");
        levels.append(...names.map(name => chip(name[0].toUpperCase() + name.slice(1), ticked.has(name), () => {
            ticked.has(name) ? ticked.delete(name) : ticked.add(name);
            paint();
        })));
        amounts.append(...[10, 20, 50, 100, 250, 500].map(n => chip(n, n === count, () => { count = n; paint(); })));
        const time = el("select", "timer-pick");
        for (const s of [0, 10, 20, 30]) time.append(new Option(s ? `${s} seconds per question` : "No timer", s));
        time.value = seconds;
        time.onchange = () => { seconds = Number(time.value); };
        const go = button("btn btn-primary", "▶ Play", start);
        const share = button("btn btn-secondary", "Create and send to friends", send);
        go.disabled = share.disabled = !ticked.size;
        const [name, url] = CREDIT.opentdb;
        const credit = el("small", "", "Questions from ");
        const link = el("a", "", name);
        link.href = url; link.target = "_blank"; link.rel = "noopener";
        credit.append(link);
        box.replaceChildren(el("h1", "", title), el("h2", "", "Difficulty"), levels,
            el("h2", "", "Number of questions"), amounts, time, go, share, status, credit);
    }
    paint();
    view.replaceChildren(box);
}

export function choose(view, quiz, key, back) {
    window.vlyneBackTo(back);
    if (quiz.pool) return setup(view, quiz, key, back);
    const time = el("select", "timer-pick");
    for (const s of [0, 10, 20, 30]) time.append(new Option(s ? `${s} seconds per question` : "No timer", s));
    const actions = el("div", "choose");
    actions.append(el("h1", "", quiz.title), time,
        button("btn btn-primary", "▶ Play", () => play(view, { ...quiz, seconds: Number(time.value), menuBack: back }, key)),
        quiz.questions.some(q => q.photo) ? "" : button("btn btn-secondary", "Create and send to friends", () => {
            const graded = quiz.questions.every(q => q.answer !== undefined);
            window.VLYNE_PRESET = { e: "🧠", n: quiz.title, z: graded ? 1 : 0,
                q: quiz.questions.slice(0, 20).map(q => [q.q, q.options, q.answer]) };
            location.hash = "new/zz";
        }));
    view.replaceChildren(actions);
    return actions;
}

export function play(view, quiz, key) {
    // Banked quizzes get a new set on "Play again"
    if (quiz.used) quiz.questions = draw(quiz.chosen || quiz.pool, quiz.count);
    if (quiz.pool) quiz.used = true;
    const total = quiz.questions.length, picks = [], ends = [];
    let at = 0, timer, saved;
    const began = Date.now();
    window.dispatchEvent(new CustomEvent("vlyne-started", { detail: quiz.title }));
    // Each difficulty has its own leaderboard
    const level = quiz.levels && quiz.ticked?.length === 1 ? quiz.ticked[0] : null;
    const size = level === null ? null : rankedSize(total, quiz.levels[level].length);
    const rankButton = () => quiz.levels ? button("rank-open", "🏆 Ranking",
        () => openRanking({ title: quiz.title, levels: LEVELS.map((name, n) => ({ name, bank: quiz.levels[n].length })),
            level: level ?? 0, size, alive: () => box.isConnected })) : "";
    const box = el("section", "player");
    view.replaceChildren(box);
    // A quiz opened from a Play button goes back to the previous page instead
    window.vlyneBackTo(quiz.direct ? null : () => {
        clearInterval(timer);
        quiz.menu ? quiz.menu() : choose(view, quiz, key, quiz.menuBack || (() => renderSection(view, key)));
    });
    const go = i => { at = i; at < total ? ask() : finish(); };

    function ask() {
        clearInterval(timer);
        const item = quiz.questions[at], done = at < picks.length, graded = item.answer !== undefined;
        box.replaceChildren(rankButton(), el("small", "", `${at + 1} of ${total}${done ? " (review)" : ""}`), el("h2", "", item.q));
        const media = el("div");
        box.append(media);
        const answer = graded ? item.options[item.answer] : "";
        const topic = item.photo || quiz.photo || PHOTOS[key];
        const hidden = !String(topic).startsWith("wiki:") && window.VUI.leaks(topic, answer);
        const pictures = Array.isArray(topic) ? (hidden ? [] : topic).concat("Korean drama") : hidden ? "" : topic;
        window.VUI.media(media, pictures,
            item.hint || (graded ? "Rule out the options you know are wrong first." : "No right answer. Go with your first instinct."), item.photo ? "" : item.q, answer);
        const next = quiz.questions[at + 1];
        if (next) window.VUI.warm(next.photo || quiz.photo || PHOTOS[key], next.photo ? "" : next.q, next.answer === undefined ? "" : next.options[next.answer]);
        const choices = item.options.map((option, i) => button("btn btn-secondary", option, () => lock(i)));
        box.append(...choices);
        if (done) {
            choices.forEach(c => { c.disabled = true; });
            const mine = picks[at];
            if (mine !== null) choices[mine].classList.add("is-picked");
            if (graded) {
                choices[item.answer].classList.add("is-right");
                choices[item.answer].textContent += " ✓";
                if (mine !== null && mine !== item.answer) {
                    choices[mine].classList.add("is-wrong");
                    choices[mine].textContent += " ✗";
                }
                const right = mine === item.answer;
                const verdict = el("p", right ? "q-verdict ok" : "q-verdict no",
                    right ? "✓ Correct!" : `${mine === null ? "⏱ Time ran out." : "✗ Not quite."} The answer is ${item.options[item.answer]}.`);
                verdict.setAttribute("role", "status");
                box.append(verdict);
                const why = item.why || item.explanation;
                if (why) box.append(el("p", "q-why", why));
            }
        }
        const nav = el("div", "q-actions");
        if (at) nav.append(button("btn btn-secondary", "← Previous question", () => go(at - 1)));
        if (done) nav.append(button("btn btn-primary", at + 1 < total ? "Next" : "See results", () => go(at + 1)));
        box.append(nav);
        if (done || !quiz.seconds) return;
        ends[at] ||= Date.now() + quiz.seconds * 1000;
        const clock = el("strong");
        box.append(clock);
        const tick = () => {
            if (!box.isConnected) return clearInterval(timer);
            const left = Math.ceil((ends[at] - Date.now()) / 1000);
            clock.textContent = `${Math.max(0, left)}s`;
            if (left <= 0) lock(null);
        };
        timer = setInterval(tick, 250);
        tick();
    }

    function lock(choice) {
        if (picks.length > at) return;
        picks.push(choice);
        quiz.questions[at].answer === undefined ? go(at + 1) : ask();
    }

    function finish() {
        clearInterval(timer);
        const graded = !quiz.results && quiz.questions.some(q => q.answer !== undefined);
        const rows = quiz.questions.map((q, i) => ({ q: q.q, you: q.options[picks[i]],
            right: q.options[q.answer], why: q.why || q.explanation }));
        countPlay();
        window.dispatchEvent(new CustomEvent("vlyne-finished", { detail: { title: quiz.title, total: graded ? total : 0,
            score: graded ? quiz.questions.filter((q, i) => picks[i] === q.answer).length : 0 } }));
        const end = window.VUI.result({ title: quiz.title, rows, total: graded ? total : 0,
            score: quiz.questions.filter((q, i) => picks[i] === q.answer).length,
            again: quiz.fresh || (() => play(view, quiz, key)) });
        box.replaceChildren(rankButton(), el("h2", "", quiz.title), end);
        if (size) {
            const note = el("p", "load-status", "Checking the leaderboard...");
            note.setAttribute("aria-busy", "true");
            end.prepend(note);
            const score = quiz.questions.filter((q, i) => picks[i] === q.answer).length;
            saved ||= submit(boardId(`${quiz.title} ${LEVELS[level]}`, quiz.levels[level].length, size), score, total, Math.max(5, Math.round((Date.now() - began) / 1000)));
            saved.catch(error => { console.warn(error); return "Your score could not be added to the leaderboard."; })
                .then(text => { note.textContent = text; note.removeAttribute("aria-busy"); });
        }
        if (quiz.results) {
            const tally = quiz.results.map((_, i) => picks.filter(p => p === i).length);
            end.prepend(el("p", "", quiz.results[tally.indexOf(Math.max(...tally))]),
                el("small", "", "Just for fun, not a psychological assessment."));
        }
    }

    go(0);
}

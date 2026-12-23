/* Home, the six sections and one player that runs every quiz in content.js */
import { BANK } from "./content.js?v=4";
import { CATALOG, LINKS } from "./catalog.js?v=1";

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
const PHOTOS = { trend: "Concert", subjective: "Conversation", fun: "Carnival", hub: "Library", kdrama: "Seoul", challenge: "Trophy", lifestyle: "Shopping" };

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
// Activity strip: only true lines. Real totals are added by liveCounts below.
const ACTIVITY = [
    "Can you score 30 out of 50 on Hard in the Anime Quiz?",
    "Make a Football Quiz and see which friend knows the game.",
    "Play a 10-question Science round right now.",
    "Send a Best Friends Quiz to your group chat."
];
function activityStrip() {
    const strip = el("section", "activity");
    const lines = [...ACTIVITY];
    const played = Number(localStorage.getItem("vlyne_played")) || 0;
    if (played) lines.unshift(`Quizzes played on this device: ${played}.`);
    const message = el("p", "", lines[0]);
    strip.append(message);
    strip.addLine = line => { lines.unshift(line); message.textContent = line; i = 0; };
    let i = 0;
    const timer = setInterval(() => {
        if (!strip.isConnected) return clearInterval(timer);
        message.textContent = lines[++i % lines.length];
    }, 3000);
    return strip;
}

// Quizzes you can play straight away: [emoji, title, text, link]
const FEATURED = [
    ["🎌", "Anime", "Five difficulty levels", "#quiz"],
    ["⚽", "Football", "10 quick questions", "#play/fb"],
    ["🎵", "Music", "10 quick questions", "#play/mu"],
    ["🎬", "Movies & TV", "10 quick questions", "#play/mv"],
    ["🌍", "Geography", "10 quick questions", "#play/ge"],
    ["🔬", "Science", "10 quick questions", "#play/sc"]
];
function playSection() {
    const block = el("section", "home-block");
    block.id = "play-now";
    const grid = el("div", "featured");
    for (const [emoji, title, text, href] of FEATURED) {
        const card = el("article", "featured-card");
        const play = el("a", "btn play-btn", "▶ Play");
        play.href = href;
        play.setAttribute("aria-label", `Play ${title}`);
        card.append(el("span", "featured-icon", emoji), el("strong", "", title), el("small", "", text), play);
        grid.append(card);
    }
    block.append(el("h2", "", "Play now"), el("p", "lead", "Jump straight into a quiz. No account needed."), grid);
    return block;
}

// Social proof: only real numbers. Live counts appear if the database allows counting.
function stat(big, label) {
    const box = el("div", "proof-item");
    box.append(el("strong", "", big), el("span", "", label));
    return box;
}
function statStrip() {
    const strip = el("section", "proof");
    strip.append(stat("980+", "anime questions"), stat("24", "quiz categories"), stat("Free", "to play and create"));
    return strip;
}
async function countAll(collectionId, allDescendants) {
    const reply = await fetch("https://firestore.googleapis.com/v1/projects/vlyne-3e07c/databases/(default)/documents:runAggregationQuery?key=AIzaSyDGD4UanW5QBKr4-38QqdVhxpkGAmbKI8g", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ structuredAggregationQuery: {
            structuredQuery: { from: [{ collectionId, allDescendants }] },
            aggregations: [{ alias: "n", count: {} }] } })
    });
    if (!reply.ok) return 0;
    return Number((await reply.json())[0]?.result?.aggregateFields?.n?.integerValue) || 0;
}
async function liveCounts(strip, activity) {
    for (const [name, deep, label] of [["results", true, "answers from friends"], ["quizzes", false, "quizzes created"]]) {
        try {
            const n = await countAll(name, deep);
            if (n >= 10) {
                const box = stat(n.toLocaleString(), label);
                box.classList.add("live");
                strip.prepend(box);
                activity.addLine(`${n.toLocaleString()} ${label} on Vlyne so far.`);
            }
        } catch (error) { console.warn(error); }
    }
}

// Home: the header, how it works, and who makes Vlyne. The sidebar does the navigating.
const HOME_INFO = `
  <section class="home-block">
    <p class="eyebrow">HOW IT WORKS</p>
    <h2>Make. Send. Laugh.</h2>
    <ol class="steps picture-steps"><li><img src="https://images.pexels.com/photos/8263318/pexels-photo-8263318.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>Make it</strong><span>Pick a quiz, edit the questions and tick the true answers.</span></li><li><img src="https://images.pexels.com/photos/6140384/pexels-photo-6140384.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>Send it</strong><span>Share your link on WhatsApp or your group chat.</span></li><li><img src="https://images.pexels.com/photos/34340803/pexels-photo-34340803.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><strong>See who wins</strong><span>The leaderboard shows who scored highest.</span></li></ol>
  </section>
  <section class="home-shout">
    <h2>Your friends say they know you.<br><em>Make them prove it.</em></h2>
    <div class="hero-actions"><a class="btn cta" href="#quiz">▶ Play a quiz</a><a class="btn cta" href="#new">Create your quiz →</a></div>
    <p>It is free, and you do not need an account.</p>
  </section>
  <section class="company">
    <img src="lordsgarden.png" alt="LORDSGARDEN logo" width="88" height="88">
    <div>
      <p class="eyebrow">THE COMPANY</p>
      <h2>Vlyne is built by LORDSGARDEN</h2>
      <p>We are the Nigerian company behind Vlyne. Got an idea, a problem or a project? Talk to us.</p>
      <div class="company-links">
        <a class="btn btn-primary" href="https://lordsgarden.github.io/contact.html" target="_blank" rel="noopener">Talk to LORDSGARDEN</a>
        <a class="btn btn-secondary" href="https://wa.me/2347019072963" target="_blank" rel="noopener">WhatsApp us</a>
        <a class="link" href="https://lordsgarden.github.io" target="_blank" rel="noopener">Visit our website →</a>
      </div>
    </div>
  </section>`;

// Category tour. Put your own picture at images/<name>.jpg to replace any card photo.
// [name, link, emoji, title, text, Pexels photo number (young people, free to use)]
const TOPICS = [
    ["football", "#new/fb", "⚽", "Football", "Clubs, legends and big nights.", 39095030],
    ["music", "#new/mu", "🎵", "Music", "Artists, hits and lyrics people argue about.", 8005447],
    ["movies", "#new/mv", "🎬", "Movies & TV", "Blockbusters, Nollywood and binge nights.", 8263318],
    ["gaming", "#new/gm", "🎮", "Gaming", "For the one who never drops the pad.", 7862600],
    ["science", "#new/sc", "🔬", "Science", "From atoms to planets.", 8471840],
    ["geography", "#new/ge", "🌍", "Geography", "Capitals, rivers and countries.", 5621907],
    ["food", "#new/fd", "🍛", "Food & Naija Life", "Jollof, gist and everyday Naija.", 6140384],
    ["friends", "#new/bf", "👯", "Best Friends", "Find out who really knows you.", 34340803]
];

function topicCard([name, href, emoji, title, text, id]) {
    const card = el("article", "topic");
    const art = el("div", "topic-art", emoji);
    const own = new Image();
    own.onload = () => {
        art.style.setProperty("--photo", `url("${own.src}")`);
        art.classList.add("has-photo");
    };
    own.onerror = () => {
        own.onerror = null;
        own.src = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;
    };
    own.src = `images/${name}.jpg`;
    const body = el("div", "topic-body");
    const make = el("a", "btn btn-secondary btn-small", "Make this quiz");
    make.href = href;
    const go = el("a", "btn play-btn btn-small", "▶ Play this quiz");
    go.href = href.replace("#new/", "#play/");
    body.append(el("strong", "", title), el("span", "", text), go, make);
    card.append(art, body);
    return card;
}

const ANIME_BAND = `
  <section class="spotlight">
    <div class="spotlight-text">
      <p class="eyebrow">ANIME UNIVERSE</p>
      <h2>980+ anime questions</h2>
      <p>Pick your level, from Easy to Legendary, and play on your own.</p>
      <a class="btn btn-primary" href="#quiz">Play the anime quiz</a>
      <a class="btn btn-secondary" href="#new/an">Create and send to friends</a>
    </div>
    <div class="spotlight-art" data-eren><span>🎌</span></div>
  </section>`;

const FIND = `
  <section class="home-block">
    <p class="eyebrow">FIND YOUR WAY</p>
    <h2>Looking for something?</h2>
    <p class="lead">Open the menu (☰ on your phone) and pick a spot.</p>
    <div class="find">
      <a href="#hub"><b>📚 Quiz Hub</b><span>Browse quizzes and categories.</span></a>
      <a href="#new"><b>＋ Create Quiz</b><span>24 categories, or write your own questions.</span></a>
      <a href="#profile"><b>◉ My Profile</b><span>Your quizzes and who answered them.</span></a>
    </div>
  </section>`;

function sectionLinks() {
    const block = el("section", "home-block");
    const grid = el("div", "find");
    for (const [key, [emoji, title, text]] of Object.entries(SECTIONS)) {
        const link = el("a");
        link.href = "#" + key;
        link.append(el("b", "", `${emoji} ${title}`), el("span", "", text));
        grid.append(link);
    }
    block.append(el("h2", "", "Explore sections"), grid);
    return block;
}

export function renderHomePage(view) {
    const hero = el("section", "home-hero lively");
    const make = el("a", "btn btn-primary", "Create your quiz →");
    make.href = "#new";
    const playNow = button("btn btn-primary", "▶ Play a quiz", () =>
        document.getElementById("play-now").scrollIntoView({ behavior: "smooth" }));
    const actions = el("div", "hero-actions");
    actions.append(playNow, make);
    hero.append(el("h1", "", "How well do your friends know you?"),
        el("p", "", "Make a quiz about yourself, share the link and see who scores highest."), actions,
        el("small", "", "Free. No account needed."));
    // Header slideshow: free Pexels photos (swap the numbers to change them)
    hero.prepend(...[18692940, 6147067, 7972663].map(id => {
        const slide = el("div", "slide");
        slide.style.backgroundImage = `url("https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400")`;
        return slide;
    }));
    const stats = statStrip();
    const activity = activityStrip();
    view.replaceChildren(hero, playSection(), activity, sectionLinks(), stats);
    liveCounts(stats, activity);
    const tour = el("section", "home-block");
    const grid = el("div", "topics");
    grid.append(...TOPICS.map(topicCard));
    tour.append(el("p", "eyebrow", "WHAT'S INSIDE"), el("h2", "", "Pick your thing"),
        el("p", "lead", "A taste of the categories. There are more when you create a quiz."), grid);
    view.insertAdjacentHTML("beforeend", ANIME_BAND);
    view.append(tour);
    view.insertAdjacentHTML("beforeend", FIND + HOME_INFO);
}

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
        const quiz = BANK.find(q => key === "subjective" && name === "This or That" && q.id === "this-or-that-1")
            || ready.find(q => q.title === name);
        const href = LINKS[key]?.[name];
        const card = quiz ? button("tile", "", () => open(quiz)) : el(href ? "a" : "div", href ? "tile" : "tile soon");
        if (quiz) used.add(quiz);
        else if (href) card.href = href;
        card.append(el("strong", "", name), el("span", quiz || href ? "tag-play" : "tag-soon", quiz || href ? "▶ Play" : "Coming Soon"));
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
        return card;
    }));
    view.replaceChildren(head, ...blocks);
}

export function choose(view, quiz, key, back) {
    window.vlyneBackTo(back);
    const time = el("select", "timer-pick");
    for (const s of [0, 10, 20, 30]) time.append(new Option(s ? `${s} seconds per question` : "No timer", s));
    const actions = el("div", "choose");
    actions.append(el("h1", "", quiz.title), time,
        button("btn btn-primary", "▶ Play", () => play(view, { ...quiz, seconds: Number(time.value), menuBack: back }, key)),
        button("btn btn-secondary", "Create and send to friends", () => {
            const graded = quiz.questions.every(q => q.answer !== undefined);
            window.VLYNE_PRESET = { e: "🧠", n: quiz.title, z: graded ? 1 : 0,
                q: quiz.questions.slice(0, 20).map(q => [q.q, q.options, q.answer]) };
            location.hash = "new/zz";
        }));
    view.replaceChildren(actions);
    return actions;
}

export function play(view, quiz, key) {
    let index = 0, score = 0, timer;
    const picks = [];
    const box = el("section", "player");
    view.replaceChildren(box);
    // A quiz opened from a Play button goes back to the previous page instead
    window.vlyneBackTo(quiz.direct ? null : () => {
        clearInterval(timer);
        choose(view, quiz, key, quiz.menuBack || (() => renderSection(view, key)));
    });

    function next(choice) {
        clearInterval(timer);
        picks.push(choice);
        if (choice !== null && choice === quiz.questions[index].answer) score++;
        index++;
        index < quiz.questions.length ? ask() : finish();
    }

    function ask() {
        const item = quiz.questions[index];
        box.replaceChildren(el("small", "", `${index + 1} of ${quiz.questions.length}`), el("h2", "", item.q));
        const picture = el("div", "question-photo");
        box.append(picture);
        photo(picture, item.photo || quiz.photo || PHOTOS[key], 960);
        item.options.forEach((option, i) => box.append(button("btn btn-secondary", option, () => next(i))));
        if (!quiz.seconds) return;
        let left = quiz.seconds;
        const clock = el("strong", "", `${left}s`);
        box.append(clock);
        timer = setInterval(() => {
            if (!box.isConnected) return clearInterval(timer);
            clock.textContent = `${--left}s`;
            if (left <= 0) next(null);
        }, 1000);
    }

    function finish() {
        box.replaceChildren(el("h2", "", quiz.title));
        if (quiz.results) {
            const tally = quiz.results.map((_, i) => picks.filter(p => p === i).length);
            box.append(el("p", "", quiz.results[tally.indexOf(Math.max(...tally))]),
                el("small", "", "Just for fun, not a psychological assessment."));
        } else if (quiz.questions.some(q => q.answer !== undefined)) {
            box.append(el("p", "", `You scored ${score} out of ${quiz.questions.length}.`));
        } else {
            quiz.questions.forEach((q, i) => box.append(el("p", "", `${q.q}: ${q.options[picks[i]] ?? "skipped"}`)));
        }
        box.append(button("btn btn-primary", "Play again", () => play(view, quiz, key)),
            button("btn btn-secondary", `Back to ${SECTIONS[key][1]}`, quiz.back || (() => renderSection(view, key))));
    }

    quiz.questions.length ? ask() : finish();
}
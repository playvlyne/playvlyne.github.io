/* Home, the six sections and one player that runs every quiz in content.js */
import { BANK } from "./content.js?v=2";

export const SECTIONS = {
    trend: ["🔥", "Trending", "What's popular"],
    subjective: ["💬", "Subjective", "What you think"],
    fun: ["🎉", "Personality & Fun", "Discover yourself and play"],
    hub: ["📚", "Quiz Hub", "What you know"],
    challenge: ["🏆", "Challenge", "What you can achieve"]
};

// Wikipedia article whose picture each place uses. Change a name to change the photo.
const PHOTOS = { trend: "Concert", subjective: "Conversation", fun: "Carnival", hub: "Library", challenge: "Trophy" };

async function photo(node, title, width = 500) {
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

function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
}
function button(cls, text, run) {
    const node = el("button", cls, text);
    node.type = "button";
    node.onclick = run;
    return node;
}
// Home: the header, how it works, and who makes Vlyne. The sidebar does the navigating.
const HOME_INFO = `
  <section class="home-block">
    <p class="eyebrow">HOW IT WORKS</p>
    <h2>Three steps. Plenty gist.</h2>
    <ol class="steps">
      <li><strong>Create</strong><span>Make a quiz about yourself or a topic you love.</span></li>
      <li><strong>Share</strong><span>Drop the link on WhatsApp or your group chat.</span></li>
      <li><strong>Compare</strong><span>Watch the leaderboard and see who really knows you.</span></li>
    </ol>
  </section>
  <section class="home-shout">
    <h2>Your friends say they know you.<br><em>Make them prove it.</em></h2>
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

export function renderHomePage(view) {
    const hero = el("section", "home-hero lively");
    const make = el("a", "btn btn-primary", "Create a quiz");
    make.href = "#new";
    hero.append(el("h1", "", "How well do your friends know you?"),
        el("p", "", "Make a quiz about yourself, share the link and see who scores highest."), make);
    // Header slideshow: free Pexels photos (swap the numbers to change them)
    hero.prepend(...[13908956, 36752392, 12896324].map(id => {
        const slide = el("div", "slide");
        slide.style.backgroundImage = `url("https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400")`;
        return slide;
    }));
    view.replaceChildren(hero);
    view.insertAdjacentHTML("beforeend", HOME_INFO);
}

export function renderSection(view, key) {
    const [, title, text] = SECTIONS[key];
    const list = BANK.filter(quiz => key === "trend" ? quiz.trending : (quiz.section === "personality" ? "fun" : quiz.section) === key);
    const head = el("div", "section-heading");
    head.append(el("h1", "", title), el("p", "", text));
    const grid = el("div", "tile-grid");
    for (const quiz of list) {
        const card = button("tile", "", () => play(view, quiz, key));
        card.append(el("strong", "", quiz.title), el("small", "", `${quiz.questions.length} questions`));
        photo(card, quiz.photo || PHOTOS[key]);
        grid.append(card);
    }
    photo(head, PHOTOS[key], 960);
    view.replaceChildren(head, list.length ? grid : el("p", "empty", "New quizzes are on the way."));
}

function play(view, quiz, key) {
    let index = 0, score = 0, timer;
    const picks = [];
    const box = el("section", "player");
    view.replaceChildren(box);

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
            button("btn btn-secondary", `Back to ${SECTIONS[key][1]}`, () => renderSection(view, key)));
    }

    quiz.questions.length ? ask() : finish();
}
/* Home, the six sections and one player that runs every quiz in content.js */
import { BANK } from "./content.js?v=1";

export const SECTIONS = {
    trend: ["🔥", "Trending", "What's popular"],
    subjective: ["💬", "Subjective", "What you think"],
    fun: ["🎉", "Personality & Fun", "Discover yourself and play"],
    hub: ["📚", "Quiz Hub", "What you know"],
    challenge: ["🏆", "Challenge", "What you can achieve"]
};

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
function tile(href, icon, title, text) {
    const a = el("a", "tile");
    a.href = href;
    a.append(el("span", "tile-icon", icon), el("strong", "", title), el("small", "", text));
    return a;
}

export function renderHomePage(view) {
    const hero = el("section", "home-hero");
    const make = el("a", "btn btn-primary", "Create a quiz");
    make.href = "#new";
    hero.append(el("h1", "", "How well do your friends know you?"),
        el("p", "", "Make a quiz about yourself, share the link and see who scores highest."), make);
    const grid = el("div", "tile-grid");
    for (const [key, [icon, title, text]] of Object.entries(SECTIONS)) grid.append(tile("#" + key, icon, title, text));
    view.replaceChildren(hero, grid);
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
        grid.append(card);
    }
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
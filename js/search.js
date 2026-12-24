/* Quiz search: matches as you type, forgives spelling mistakes and suggests related quizzes. */
const STOP = new Set("how well do does you your the a an of and or are is what which would can this my me i to in on".split(" "));

// Words that mean roughly the same thing: typing one also finds the others
const GROUPS = [
    "football footballer soccer messi ronaldo goat", "movie film cinema", "anime manga naruto otaku",
    "game gaming gamer", "science biology physics chemistry", "geography world capital country",
    "naija nigeria nigerian", "love crush relationship romance dating", "friend friendship bestie",
    "music song", "riddle logic puzzle brain", "celebrity celeb famous", "psychology mind personality",
    "technology tech computer", "moral dilemma ethics", "basketball nba", "math maths"
];
// Broad words that lead to narrower quizzes, but not the other way round
const BROAD = { sport: "football footballer basketball tennis baseball messi", opinion: "rather debate dilemma", trivia: "knowledge", food: "naija" };

const stem = word => word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;
const words = text => String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean).map(stem);

function related(token) {
    const out = new Set();
    for (const group of GROUPS) {
        const list = words(group);
        if (list.some(w => w === token || (token.length >= 4 && w.startsWith(token)))) list.forEach(w => out.add(w));
    }
    for (const [key, list] of Object.entries(BROAD)) if (stem(key) === token) words(list).forEach(w => out.add(w));
    return [...out];
}

// Number of single-letter slips between two words (a swapped pair counts as one)
function slips(a, b) {
    const rows = [Array.from({ length: b.length + 1 }, (_, j) => j)];
    for (let i = 1; i <= a.length; i++) {
        rows[i] = [i];
        for (let j = 1; j <= b.length; j++) {
            rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
        }
    }
    return rows[a.length][b.length];
}

const direct = (token, list) => list.includes(token) ? 10
    : list.some(w => w.startsWith(token)) ? 8
    : token.length >= 3 && list.some(w => w.includes(token)) ? 5 : 0;

const close = (token, list) => {
    if (token.length < 4) return false;
    const allowed = token.length >= 7 ? 2 : 1;
    // Compare with the start of each word too, so half-typed words still match
    return list.some(w => [w, w.slice(0, token.length), w.slice(0, token.length + 1)]
        .some(part => slips(token, part) <= allowed));
};

export function findQuizzes(items, query) {
    const all = words(query);
    if (!all.length) return [];
    const tokens = all.filter(t => !STOP.has(t)).length ? all.filter(t => !STOP.has(t)) : all;
    const indexed = items.map(item => ({ item, title: words(item.title), list: words(`${item.title} ${item.keywords || ""}`) }));
    // Only guess at spelling when nothing contains the word as typed
    const exists = tokens.map(t => indexed.some(x => direct(t, x.list)));
    const extra = tokens.map(related);
    const phrase = all.join(" ");

    const scored = indexed.map(({ item, title, list }) => {
        let score = 0, matched = 0;
        tokens.forEach((token, i) => {
            let points = direct(token, list);
            if (points && direct(token, title)) points += 2;
            if (!points && extra[i].some(w => list.includes(w))) points = 3;
            if (!points && !exists[i] && close(token, list)) points = 4;
            if (points) matched++;
            score += points;
        });
        const name = title.join(" ");
        if (name.includes(phrase)) score += name.startsWith(phrase) ? 25 : 20;
        return { item, score, matched };
    });

    let found = scored.filter(x => x.matched === tokens.length);
    if (!found.length) found = scored.filter(x => x.matched && x.matched >= tokens.length / 2);
    return found.sort((a, b) => b.score - a.score).map(x => x.item);
}

// The list that drops down under a search box
export function suggest(input, getItems, seeAll) {
    const box = document.createElement("div");
    box.className = "suggest";
    box.id = `${input.id}-list`;
    box.setAttribute("role", "listbox");
    box.hidden = true;
    input.parentElement.append(box);
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", box.id);
    input.setAttribute("aria-expanded", "false");
    let at = -1;

    const close = () => {
        box.hidden = true;
        at = -1;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
    };

    const row = (title, tag, run) => {
        const option = document.createElement("button");
        option.type = "button";
        option.id = `${box.id}-${box.children.length}`;
        option.setAttribute("role", "option");
        const name = document.createElement("span");
        name.textContent = title;
        const small = document.createElement("small");
        small.textContent = tag;
        option.append(name, small);
        option.onclick = () => { close(); input.blur(); run(); };
        box.append(option);
    };

    function show() {
        const query = input.value.trim();
        box.replaceChildren();
        at = -1;
        input.removeAttribute("aria-activedescendant");
        if (!query) return close();
        const found = findQuizzes(getItems(), query);
        found.slice(0, 7).forEach(item => row(item.title, item.tag, () => { input.value = ""; item.open(); }));
        row(found.length ? `See all results (${found.length})` : "No quiz found. Browse all quizzes", "→",
            () => { if (!found.length) input.value = ""; seeAll(input.value.trim()); });
        box.hidden = false;
        input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", show);
    input.addEventListener("focus", show);
    input.addEventListener("blur", close);
    box.addEventListener("mousedown", event => event.preventDefault());   // keep the box open while tapping

    input.addEventListener("keydown", event => {
        const options = [...box.children];
        if (event.key === "Escape") return close();
        if (event.key === "Enter") {
            event.preventDefault();
            if (!box.hidden && at >= 0) return options[at].click();
            close();
            return seeAll(input.value.trim());
        }
        if (!["ArrowDown", "ArrowUp"].includes(event.key) || box.hidden) return;
        event.preventDefault();
        at = (at + (event.key === "ArrowDown" ? 1 : at < 0 ? 0 : -1) + options.length) % options.length;
        options.forEach((o, i) => o.setAttribute("aria-selected", i === at));
        input.setAttribute("aria-activedescendant", options[at].id);
    });
}

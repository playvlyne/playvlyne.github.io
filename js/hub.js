import { HUB } from "./hub-bank.js?v=1";
import { el, button, photo, choose, play } from "./sections.js?v=23";

const mine = () => { try { return JSON.parse(localStorage.getItem("vlyne_custom")) || {}; } catch { return {}; } };
const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);
const cats = HUB.trim().slice(1).split("\n#").map(block => {
    const [head, ...rows] = block.split("\n");
    const [name, pic] = head.split("=");
    return { name, pic, rows: rows.map(r => r.split("|")) };
});

const IDS = { Football: "fb", Basketball: "bb", Tennis: "tn", Music: "mu", Movies: "mv", Gaming: "gm", Anime: "an", Science: "sc", History: "hi", Geography: "ge", Politics: "po", Technology: "tc", Maths: "ma", English: "en", Nature: "na", Nigeria: "ng", Riddles: "rd" };
function all(cat) {
    const bank = window.VLYNE_CATS?.find(c => c.id === IDS[cat.name])?.q || [];
    const rows = [...bank.map(([q, o, c]) => [q, o[c], ...o.filter((_, i) => i !== c)]), ...cat.rows, ...(mine()[cat.name] || [])];
    return [...new Map(rows.map(r => [r[0], r])).values()];
}

// "Play this quiz" buttons: knowledge sets are scored, "about you" sets open the quiz maker
export function playCategory(view, id) {
    const found = window.VLYNE_CATS?.find(c => c.id === id);
    const names = id === "fd" ? ["Food", "Naija Slang", "Nigeria"] : Object.keys(IDS).filter(n => IDS[n] === id);
    let questions = cats.filter(c => names.includes(c.name)).flatMap(all).map(([q, right, ...wrong]) => {
        const options = mix([right, ...wrong]);
        return { q, options, answer: options.indexOf(right) };
    });
    // Sets about one person have no right answers: they are for making and sending
    if (!questions.length && found) return location.replace("#new/" + id);
    if (!questions.length) return renderHub(view);
    play(view, { title: found?.n || names[0], direct: true, photo: cats.find(c => names.includes(c.name))?.pic, back: () => { location.hash = "hub"; },
        questions: mix(questions).slice(0, 10) }, "hub");
}

export const hubNames = cats.map(c => c.name);
export const openCategory = (view, name) => open(view, cats.find(c => c.name === name));

export function renderHub(view) {
    window.vlyneBackTo(null);
    const grid = el("div", "tile-grid");
    for (const cat of cats) {
        const card = button("tile", "", () => open(view, cat));
        card.append(el("strong", "", cat.name), el("small", "", `${all(cat).length} questions`));
        photo(card, cat.pic);
        grid.append(card);
    }
    const head = el("div", "section-heading");
    head.append(el("h1", "", "Quiz Hub"), el("p", "", `${cats.length} categories. Pick one and play.`));
    view.replaceChildren(head, grid);
}

function open(view, cat) {
    const rows = all(cat);
    const quiz = { title: cat.name, photo: cat.pic, back: () => open(view, cat),
        questions: mix(rows).map(([q, right, ...wrong]) => {
            const options = mix([right, ...wrong]);
            return { q, options, answer: options.indexOf(right) };
        }) };
    choose(view, quiz, "hub", () => renderHub(view));
}
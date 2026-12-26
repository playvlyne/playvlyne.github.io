<<<<<<< HEAD
import { HUB } from "./hub-bank.js?v=6";
import { el, button, photo, choose, play, chooseOnline } from "./sections.js?v=70";
import { cover } from "./covers.js?v=12";
import { ONLINE } from "./online.js?v=12";
import { loadBank } from "./banks/index.js?v=27";
=======
import { HUB } from "./hub-bank.js?v=5";
import { el, button, photo, choose, play, chooseOnline } from "./sections.js?v=69";
import { cover } from "./covers.js?v=11";
import { ONLINE } from "./online.js?v=11";
import { loadBank } from "./banks/index.js?v=26";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

// Categories filled by the app's own larger banks: [bank title, size]
const OWN = { Football: ["Guess the Footballer", 344], Movies: ["The Ultimate Movie Quiz", 486], Geography: ["How Well Do You Know Your World?", 645] };
const size = cat => cat.name === "Anime" ? "988 questions" : OWN[cat.name] ? `${OWN[cat.name][1]} questions`
    : ONLINE[cat.name] ? "Online question bank" : `${all(cat).length} questions`;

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
    const cat = cats.find(c => c.name === names[0]);
    if (!cat && found) return location.replace("#new/" + id);
    if (cat) return open(view, cat);
    return renderHub(view);

}

export const hubNames = cats.map(c => c.name);
export const openCategory = (view, name) => open(view, cats.find(c => c.name === name));

export function renderHub(view) {
    window.vlyneBackTo(null);
    const grid = el("div", "tile-grid");
    for (const cat of cats) {
        const soon = locked(cat);
        const card = soon ? el("div", "tile soon") : button("tile", "", () => open(view, cat));
        card.append(el("strong", "", cat.name), el("small", "", soon ? "Coming Soon" : size(cat)));
        cover(card, cat.name, "hub");
        grid.append(card);
    }
    const head = el("div", "section-heading");
    head.append(el("h1", "", "Quiz Hub"), el("p", "", `${cats.length} categories. Pick one and play.`));
    view.replaceChildren(head, grid);
}

// Fewer than 200 questions means Coming Soon
const locked = cat => cat.name !== "Anime" && !OWN[cat.name] && !ONLINE[cat.name] && all(cat).length < 200;

function open(view, cat) {
    if (locked(cat)) return renderHub(view);
    const back = () => renderHub(view);
    if (cat.name === "Anime") { location.hash = "quiz"; return; }
    if (ONLINE[cat.name]) return chooseOnline(view, cat.name, "hub", back);
    if (OWN[cat.name]) {
        window.vlyneBackTo(back);
        const loading = document.createElement("p");
        loading.textContent = "Loading the questions...";
        loading.setAttribute("aria-busy", "true");
        view.replaceChildren(loading);
        const screen = view.firstChild;
        return loadBank(OWN[cat.name][0]).then(quiz => {
            if (view.firstChild === screen) choose(view, { ...quiz, title: cat.name }, "hub", back);
        }).catch(error => {
            console.warn(error);
            if (view.firstChild === screen) view.textContent = "Could not load the questions. Go back and try again.";
        });
    }
    const rows = all(cat);
    const quiz = { title: cat.name, photo: cat.pic, back: () => open(view, cat),
        questions: mix(rows).map(([q, right, ...wrong]) => {
            const options = mix([right, ...wrong]);
            return { q, options, answer: options.indexOf(right) };
        }) };
    choose(view, quiz, "hub", () => renderHub(view));
}
import { HUB } from "./hub-bank.js?v=1";
import { el, button, photo, play } from "./sections.js?v=11";

const mine = () => { try { return JSON.parse(localStorage.getItem("vlyne_custom")) || {}; } catch { return {}; } };
const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);
const cats = HUB.trim().slice(1).split("\n#").map(block => {
    const [head, ...rows] = block.split("\n");
    const [name, pic] = head.split("=");
    return { name, pic, rows: rows.map(r => r.split("|")) };
});

export function renderHub(view) {
    const grid = el("div", "tile-grid");
    for (const cat of cats) {
        const card = button("tile", "", () => open(view, cat));
        card.append(el("strong", "", cat.name), el("small", "", `${cat.rows.length + (mine()[cat.name]?.length || 0)} questions`));
        photo(card, cat.pic);
        grid.append(card);
    }
    const head = el("div", "section-heading");
    head.append(el("h1", "", "Quiz Hub"), el("p", "", `${cats.length} categories. Pick one, or add your own questions.`));
    view.replaceChildren(head, grid);
}

function open(view, cat) {
    const rows = [...cat.rows, ...(mine()[cat.name] || [])];
    const quiz = { title: cat.name, photo: cat.pic, back: () => open(view, cat),
        questions: mix(rows).map(([q, right, ...wrong]) => {
            const options = mix([right, ...wrong]);
            return { q, options, answer: options.indexOf(right) };
        }) };
    const form = el("form", "add-question");
    form.innerHTML = `<h3>Add your own question</h3><input required maxlength="140" placeholder="Question">
        <input required maxlength="60" placeholder="Correct answer"><input required maxlength="60" placeholder="Wrong answer">
        <input maxlength="60" placeholder="Another wrong answer (optional)"><button class="btn btn-secondary">Add question</button>
        <small>Saved on this device only.</small>`;
    form.onsubmit = event => {
        event.preventDefault();
        const row = [...form.querySelectorAll("input")].map(i => i.value.trim()).filter(Boolean);
        if (row.length < 3 || new Set(row.slice(1)).size < row.length - 1) return alert("Fill in different answers.");
        const all = mine();
        (all[cat.name] ||= []).push(row);
        localStorage.setItem("vlyne_custom", JSON.stringify(all));
        open(view, cat);
    };
    view.replaceChildren(el("h1", "", cat.name),
        button("btn btn-primary", `Play ${rows.length} questions`, () => play(view, quiz, "hub")),
        button("btn btn-secondary", "All categories", () => renderHub(view)), form);
}

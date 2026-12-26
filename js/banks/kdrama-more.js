<<<<<<< HEAD
import { ROLES as MEN } from "./kdrama-actor.js?v=15";
import { WOMEN } from "./kdrama-people.js?v=8";
import GUESS from "./kdrama-guess.js?v=15";
=======
import { ROLES as MEN } from "./kdrama-actor.js?v=14";
import { WOMEN } from "./kdrama-people.js?v=7";
import GUESS from "./kdrama-guess.js?v=14";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const ALL = [...MEN, ...WOMEN];
const show = t => t === "Goblin" ? ["Guardian: The Lonely and Great God"] : [`${t} (South Korean TV series)`, `${t} (TV series)`, t];
const face = n => [`${n} (actor)`, `${n} (actress)`, n];
const wrong = (list, n, banned) => {
    const pool = [...new Set(list)].filter(x => !banned.includes(x));
    return [0, 1, 2].map(k => pool[(n * 7 + k * 19) % pool.length]);
};
const titles = [...new Set(ALL.map(r => r.drama))];
const cast = d => ALL.filter(r => r.drama === d);

// First two questions of each drama in the guessing bank describe its plot
export const plot = GUESS.filter((_, i) => i % 3 !== 2).map(([q, o, a, why]) => [q, o, a, why, face(why.split(": ").pop().split(" and ")[0])]);

const unique = list => list.filter(r => list.filter(x => x[0] === r[0]).length === 1);
export const mainCast = unique(titles.flatMap((d, n) => {
    const c = cast(d), why = `${d}: ${c.map(r => r.actor).join(", ")}.`;
    const ask = (q, m) => [q, [d, ...wrong(titles, m, [d])], 0, why, face(c[0].actor)];
    const pairs = c.flatMap((x, i) => c.slice(i + 1).map(y => ask(`Which drama's cast includes both ${x.actor} and ${y.actor}?`, n + i)));
    return [...pairs, ...c.map((r, i) => ask(`In which drama is the character ${r.who} played by ${r.actor}?`, n * 3 + i))];
}));

const SKIP = /^(the|and|with|from|for|you|your|his|her)$/i;
const blanks = titles.flatMap(t => {
    const words = t.split(" ");
    if (words.length < 2) return [];
    return words.map((w, i) => ({ t, i, word: w.replace(/[^\p{L}\p{N}'-]/gu, "") }))
        .filter(x => x.word.length > 2 && !SKIP.test(x.word)).sort((a, b) => b.word.length - a.word.length).slice(0, 2);
});
export const complete = unique(blanks.map((b, n) => {
    const words = b.t.split(" ");
    words[b.i] = words[b.i].replace(b.word, "_____");
    return [`Complete the title: ${words.join(" ")}`, [b.word, ...wrong(blanks.map(x => x.word), n, b.t.split(/[^\p{L}\p{N}'-]+/u))], 0, `The drama is ${b.t}.`, face(cast(b.t)[0].actor)];
}));

// Every other statement is made false by swapping in an actor who is not in that drama
export const trueFalse = ALL.map((r, n) => {
    const same = (n < MEN.length ? MEN : WOMEN).map(x => x.actor);
    const truth = n % 2 === 0;
    const actor = truth ? r.actor : wrong(same, n, cast(r.drama).map(x => x.actor))[0];
    return [`True or false: ${actor} played ${r.who} in ${r.drama}.`, ["True", "False"], truth ? 0 : 1, `${r.actor} played ${r.who} in ${r.drama}.`, show(r.drama)];
});

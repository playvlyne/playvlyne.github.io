<<<<<<< HEAD
import { ATLAS } from "./atlas.js?v=6";
import { pick } from "./pick.js?v=6";
=======
import { ATLAS } from "./atlas.js?v=5";
import { pick } from "./pick.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const words = t => t.toLowerCase().split(/[^\p{L}]+/u).filter(w => w.length > 3);
// Pairs where the capital names its own country would answer themselves
const list = ATLAS.filter(([, name, capital]) => capital && !words(name).some(w => capital.toLowerCase().includes(w)));
const names = list.map(r => r[1]), capitals = list.map(r => r[2]);

export default list.flatMap(([, name, capital], n) => {
    const why = `${capital} is the capital of ${name}.`;
    return [
        [`Which country has ${capital} as its capital?`, [name, ...pick(names, n + 3, [name])], 0, why],
        [`What is the capital of ${name}?`, [capital, ...pick(capitals, n + 11, [capital])], 0, why]
    ];
});

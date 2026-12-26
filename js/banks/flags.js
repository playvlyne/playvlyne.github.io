<<<<<<< HEAD
import { ATLAS } from "./atlas.js?v=6";
import { pick } from "./pick.js?v=6";
=======
import { ATLAS } from "./atlas.js?v=5";
import { pick } from "./pick.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

// Flags that look almost the same are never offered against each other
const TWINS = [["Chad", "Romania"], ["Indonesia", "Monaco", "Poland"], ["Ireland", "Ivory Coast"], ["Australia", "New Zealand"], ["Netherlands", "Luxembourg"], ["Guinea", "Mali"], ["Colombia", "Ecuador", "Venezuela"], ["Slovakia", "Slovenia", "Russia"]];
const names = ATLAS.map(r => r[1]);

export default ATLAS.map(([code, name], n) => {
    const banned = [name, ...TWINS.filter(t => t.includes(name)).flat()];
    // Each row has its own note, so a round can ask many flags
    return ["Whose flag is this?", [name, ...pick(names, n, banned)], 0, `This is the flag of ${name}.`, `https://flagcdn.com/w320/${code}.png`];
});

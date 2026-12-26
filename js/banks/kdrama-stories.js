<<<<<<< HEAD
import DATA from "./kdrama-guess.js?v=15";
=======
import DATA from "./kdrama-guess.js?v=14";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const LOVE = new Set("Crash Landing on You|Goblin|My Love from the Star|Descendants of the Sun|The Heirs|The Legend of the Blue Sea|Secret Garden|Queen of Tears|What's Wrong with Secretary Kim|Business Proposal|Her Private Life|Touch Your Heart|Love in the Moonlight|Encounter|Something in the Rain|One Spring Night|Hometown Cha-Cha-Cha|Lovely Runner|My Demon|King the Land|True Beauty|Nevertheless|Romance Is a Bonus Book|Because This Is My First Life|She Was Pretty|Fight for My Way|Coffee Prince|My Girlfriend Is a Gumiho|Oh My Venus|Master's Sun|The Red Sleeve|Our Beloved Summer|Twenty-Five Twenty-One|Start-Up|Love Alarm|Doctor Slump|Love Next Door|Destined with You|Doom at Your Service|Hotel del Luna|Winter Sonata|Stairway to Heaven|Autumn in My Heart|See You in My 19th Life|Welcome to Samdal-ri|Forecasting Love and Weather|Boys Over Flowers|Angel's Last Mission: Love".split("|"));
const face = name => [`${name} (actor)`, `${name} (actress)`, name];

// Every drama in the guessing bank: title, lead pair and story clue
const SHOWS = DATA.flatMap(([q, o, a], i) => i % 3 !== 1 ? [] : [{ title: o[a], story: q.slice(0, -". Which drama?".length), pair: DATA[i + 1][0].slice("Which drama stars ".length, -" together?".length) }]);
const show = t => t === "Goblin" ? ["Guardian: The Lonely and Great God"] : [`${t} (South Korean TV series)`, `${t} (TV series)`, t];
const leads = SHOWS.flatMap(s => s.pair.split(" and "));
const others = (list, n, banned) => {
    const pool = [...new Set(list)].filter(x => !banned.includes(x));
    return [0, 1, 2].map(k => pool[(n * 7 + k * 19) % pool.length]);
};
const titles = SHOWS.map(s => s.title), pairs = SHOWS.map(s => s.pair);

export const love = SHOWS.flatMap((s, n) => {
    if (!LOVE.has(s.title)) return [];
    const [x, y] = s.pair.split(" and "), why = `${s.title}: ${s.pair}.`;
    return [
        [`Which love story is this? ${s.story}.`, [s.title, ...others(titles, n + 3, [s.title])], 0, why, face(x)],
        [`In the romance ${s.title}, who is paired with ${x}?`, [y, ...others(leads, n, [x, y])], 0, why, face(x)],
        [`Whose love interest does ${y} play opposite in ${s.title}?`, [x, ...others(leads, n + 11, [x, y])], 0, why, face(y)],
        [`Which two stars share the romance in ${s.title}?`, [s.pair, ...others(pairs, n + 5, [s.pair])], 0, why, show(s.title)],
        [`${s.story}. Which couple's story is this?`, [s.pair, ...others(pairs, n + 19, [s.pair])], 0, why, show(s.title)],
        [`True or false: ${x}'s on-screen love in ${s.title} is played by ${n % 2 ? others(leads, n + 2, [x, y])[0] : y}.`, ["True", "False"], n % 2, why, face(x)]
    ];
});

export const general = SHOWS.flatMap((s, n) => {
    const [x, y] = s.pair.split(" and "), why = `${s.title}: ${s.pair}.`, truth = n % 2 === 0;
    const named = truth ? s.title : others(titles, n + 13, [s.title])[0];
    return [
        [`Name the series: ${s.story}.`, [s.title, ...others(titles, n + 17, [s.title])], 0, why, face(y)],
        [`${x} and ${y} headline which series?`, [s.title, ...others(titles, n + 23, [s.title])], 0, why, face(x)],
        [`True or false: ${s.pair} are the leads of ${named}.`, ["True", "False"], truth ? 0 : 1, why, face(x)]
    ];
});

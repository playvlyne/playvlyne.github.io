<<<<<<< HEAD
import { ROLES as MEN } from "./kdrama-actor.js?v=15";
import { WOMEN } from "./kdrama-people.js?v=8";
=======
import { ROLES as MEN } from "./kdrama-actor.js?v=14";
import { WOMEN } from "./kdrama-people.js?v=7";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const set = s => new Set(s.split("|"));
const SCHOOL = set("Boys Over Flowers|The Heirs|Dream High|Sungkyunkwan Scandal|Reply 1997|Reply 1988|Reply 1994|Extraordinary You|True Beauty|Love Alarm|My ID is Gangnam Beauty|Weightlifting Fairy Kim Bok-joo|Cheese in the Trap|Playful Kiss|Sky Castle|Nevertheless|Twenty-Five Twenty-One|Lovely Runner|Who Are You: School 2015|School 2013|All of Us Are Dead|Moment at Eighteen");
const ROMANCE = set("Crash Landing on You|Goblin|My Love from the Star|Descendants of the Sun|The Heirs|The Legend of the Blue Sea|Secret Garden|Queen of Tears|What's Wrong with Secretary Kim|Business Proposal|Her Private Life|Touch Your Heart|Love in the Moonlight|Encounter|Something in the Rain|One Spring Night|Hometown Cha-Cha-Cha|Lovely Runner|My Demon|King the Land|True Beauty|Nevertheless|Romance Is a Bonus Book|Because This Is My First Life|She Was Pretty|Fight for My Way|Coffee Prince|My Girlfriend Is a Gumiho|Oh My Venus|Master's Sun|The Red Sleeve|Our Beloved Summer|Twenty-Five Twenty-One|Start-Up|Love Alarm|Doctor Slump|Love Next Door|Destined with You|Doom at Your Service|Hotel del Luna|Winter Sonata|Stairway to Heaven|Autumn in My Heart|See You in My 19th Life|Welcome to Samdal-ri|Forecasting Love and Weather");
const COMEDY = set("What's Wrong with Secretary Kim|Business Proposal|Strong Girl Bong-soon|Weightlifting Fairy Kim Bok-joo|Mr. Queen|My Love from the Star|Coffee Prince|My Girlfriend Is a Gumiho|Oh My Ghost|Oh My Venus|Playful Kiss|You're Beautiful|Full House|My Name Is Kim Sam-soon|Princess Hours|100 Days My Prince|Vincenzo|Good Manager|Welcome to Samdal-ri|Because This Is My First Life|Her Private Life|Fight for My Way|She Was Pretty|Backstreet Rookie|Crash Course in Romance|King the Land|Doctor Slump|The Greatest Love|Master's Sun|My Demon|Suspicious Partner|Hometown Cha-Cha-Cha|Touch Your Heart|The Uncanny Counter|A Korean Odyssey|Reply 1988");
const MYSTERY = set("Signal|Stranger|Flower of Evil|Strangers from Hell|Healer|W|Pinocchio|While You Were Sleeping|I Can Hear Your Voice|Memories of the Alhambra|Sky Castle|Big Mouth|Lawless Lawyer|The Devil Judge|Vagabond|The K2|Suspicious Partner|Taxi Driver|Jirisan|Remember|Eve|Little Women|My Name|The Glory|Mine|Sweet Home|Kingdom|Gyeongseong Creature|Moving|City Hunter|Wonderful World|The Innocent Man|The World of the Married|Vincenzo");

const show = t => t === "Goblin" ? ["Guardian: The Lonely and Great God"] : [`${t} (South Korean TV series)`, `${t} (TV series)`, t];
const face = n => [`${n} (actor)`, `${n} (actress)`, n];
const wrong = (list, n, banned) => {
    const pool = [...new Set(list)].filter(x => !banned.includes(x));
    return [0, 1, 2].map(k => pool[(n * 7 + k * 19) % pool.length]);
};

// Four question styles for every role. They share one explanation, so a round never asks a role twice
const fresh = (base, add) => base.concat(add.filter(a => !base.some(b => b.who === a.who && b.drama === a.drama)));
const MORE_MEN = [{who:"Yoon Ji-hoo",actor:"Kim Hyun-joong",drama:"Boys Over Flowers"},{who:"So Yi-jung",actor:"Kim Bum",drama:"Boys Over Flowers"},{who:"Song Woo-bin",actor:"Kim Joon",drama:"Boys Over Flowers"},{who:"Yoon Chan-young",actor:"Kang Min-hyuk",drama:"The Heirs"},{who:"Lee Hyo-shin",actor:"Kang Ha-neul",drama:"The Heirs"},{who:"Jin-guk",actor:"Ok Taec-yeon",drama:"Dream High"},{who:"Jason",actor:"Jang Wooyoung",drama:"Dream High"},{who:"Baek Kyung",actor:"Lee Jae-wook",drama:"Extraordinary You"},{who:"Kim Jung-hwan",actor:"Ryu Jun-yeol",drama:"Reply 1988"},{who:"Sung Sun-woo",actor:"Ko Kyung-pyo",drama:"Reply 1988"},{who:"Ryu Dong-ryong",actor:"Lee Dong-hwi",drama:"Reply 1988"},{who:"Kang Joon-hee",actor:"Hoya",drama:"Reply 1997"},{who:"Haitai",actor:"Son Ho-jun",drama:"Reply 1994"},{who:"Yeon Woo-young",actor:"Kwak Dong-yeon",drama:"My ID is Gangnam Beauty"},{who:"Yoon Se-won",actor:"Lee Kyu-hyung",drama:"Stranger"},{who:"Seo Dong-jae",actor:"Lee Joon-hyuk",drama:"Stranger"},{who:"Baek Hee-sung",actor:"Kim Ji-hoon",drama:"Flower of Evil"},{who:"Kim Moo-jin",actor:"Seo Hyun-woo",drama:"Flower of Evil"},{who:"Seo Moon-jo",actor:"Lee Dong-wook",drama:"Strangers from Hell"},{who:"Yoon Jong-woo",actor:"Im Si-wan",drama:"Strangers from Hell"},{who:"Kim Beom-joo",actor:"Jang Hyun-sung",drama:"Signal"}];
const MORE_WOMEN = [{who:"Chu Ga-eul",actor:"Kim So-eun",drama:"Boys Over Flowers"},{who:"Ha Jae-kyung",actor:"Lee Min-jung",drama:"Boys Over Flowers"},{who:"Rachel Yoo",actor:"Kim Ji-won",drama:"The Heirs"},{who:"Lee Bo-na",actor:"Krystal Jung",drama:"The Heirs"},{who:"Yoon Baek-hee",actor:"Ham Eun-jung",drama:"Dream High"},{who:"Kim Pil-sook",actor:"IU",drama:"Dream High"},{who:"Kang Soo-jin",actor:"Park Yoo-na",drama:"True Beauty"},{who:"Yeo Ju-da",actor:"Lee Na-eun",drama:"Extraordinary You"},{who:"Sung Bo-ra",actor:"Ryu Hye-young",drama:"Reply 1988"},{who:"Do Hae-soo",actor:"Jang Hee-jin",drama:"Flower of Evil"}];
const build = keep => [fresh(MEN, MORE_MEN), fresh(WOMEN, MORE_WOMEN)].flatMap(list => list.flatMap((r, n) => {
    if (!keep(r.drama)) return [];
    const why = `${r.actor} played ${r.who} in ${r.drama}.`;
    const same = list.filter(x => x.drama === r.drama);
    const own = list.filter(x => x.actor === r.actor).map(x => x.drama);
    const truth = n % 2 === 0;
    const named = truth ? r.actor : wrong(list.map(x => x.actor), n, same.map(x => x.actor))[0];
    return [
        [`Who played ${r.who} in ${r.drama}?`, [r.actor, ...wrong(list.map(x => x.actor), n, same.map(x => x.actor))], 0, why, show(r.drama)],
        [`What character does ${r.actor} play in ${r.drama}?`, [r.who, ...wrong(list.map(x => x.who), n, same.map(x => x.who))], 0, why, face(r.actor)],
        [`In which drama does ${r.actor} play ${r.who}?`, [r.drama, ...wrong(list.map(x => x.drama), n, own)], 0, why, face(r.actor)],
        [`True or false: ${named} played ${r.who} in ${r.drama}.`, ["True", "False"], truth ? 0 : 1, why, show(r.drama)]
    ];
}));

export const romance = build(d => ROMANCE.has(d));
export const comedy = build(d => COMEDY.has(d));
export const mystery = build(d => MYSTERY.has(d));
export const school = build(d => SCHOOL.has(d));
// One question per role, worded differently from the genre quizzes
const single = (keep, asks) => [MEN, WOMEN].flatMap(list => list.map((r, n) => {
    const why = `${r.actor} played ${r.who} in ${r.drama}.`;
    const same = list.filter(x => x.drama === r.drama);
    const k = keep[n % keep.length];
    const answer = k === 0 ? r.actor : r.who;
    const others = k === 0 ? wrong(list.map(x => x.actor), n + 9, same.map(x => x.actor)) : wrong(list.map(x => x.who), n + 9, same.map(x => x.who));
    return [asks[k](r), [answer, ...others], 0, why, k === 0 ? show(r.drama) : face(r.actor)];
}));
export const characters = single([1, 0], [r => `The character ${r.who} in ${r.drama} is brought to life by which star?`, r => `In ${r.drama}, ${r.actor} takes on which role?`]);
export const howWell = single([0, 1], [r => `${r.drama} fans: which actor was cast as ${r.who}?`, r => `Name ${r.actor}'s character in ${r.drama}.`]);
export const everyRole = build(() => true);

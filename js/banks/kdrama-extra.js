<<<<<<< HEAD
import { general as drama } from "./kdrama-stories.js?v=8";
import { everyRole as roles } from "./kdrama-genres.js?v=9";
=======
import { general as drama } from "./kdrama-stories.js?v=7";
import { everyRole as roles } from "./kdrama-genres.js?v=8";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

const face = n => [`${n} (actor)`, `${n} (actress)`, n];
const show = t => [`${t} (South Korean TV series)`, `${t} (TV series)`, t];
const others = (list, n, banned) => {
    const pool = [...new Set(list)].filter(x => !banned.includes(x));
    const picked = new Set();
    for (let i = n * 7; picked.size < 3; i += picked.has(pool[(i + 19) % pool.length]) ? 20 : 19) picked.add(pool[i % pool.length]);
    return [...picked];
};
const rows = text => text.trim().split("\n").map(l => l.split("|"));

/* character|actor|drama */
const V = rows(`
Park Yeon-jin|Lim Ji-yeon|The Glory
Jeon Jae-joon|Park Sung-hoon|The Glory
Jang Han-seok|Ok Taec-yeon|Vincenzo
Mo Tae-gu|Kim Jae-wook|Voice
Park Joong-heon|Kim Byung-chul|Goblin
Lee Lim|Lee Jung-jin|The King: Eternal Monarch
Hyun Soo-a|Jo Woo-ri|My ID is Gangnam Beauty
Kang Su-jin|Park Yoo-na|True Beauty
Jang Dae-hee|Yoo Jae-myung|Itaewon Class
Joo Dan-tae|Uhm Ki-joon|The Penthouse
Cheon Seo-jin|Kim So-yeon|The Penthouse
Lee Jae-kyung|Shin Sung-rok|My Love from the Star
Lee Yoo-beom|Lee Sang-yeob|While You Were Sleeping
Ryu Shi-oh|Byeon Woo-seok|Strong Girl Nam-soon
Kim Joo-young|Kim Seo-hyung|Sky Castle
Seo Moon-jo|Lee Dong-wook|Strangers from Hell
Min Joon-gook|Jung Woong-in|I Can Hear Your Voice
Baek Hee-sung|Kim Ji-hoon|Flower of Evil
Cho Cheol-gang|Oh Man-seok|Crash Landing on You
Yoon Eun-sung|Park Sung-hoon|Queen of Tears
Jung Soo-min|Song Ha-yoon|Marry My Husband
Park Min-hwan|Lee Yi-kyung|Marry My Husband
Nam Gyu-man|Namkoong Min|Remember
Jung Sun-ah|Kim Min-jung|The Devil Judge
Cha Min-ho|Uhm Ki-joon|Defendant
Choi Yoo-jin|Song Yoon-ah|The K2
Jung Hyun-soo|Dong Ha|Suspicious Partner
Argus|David McInnis|Descendants of the Sun
Gwi|Lee Soo-hyuk|The Scholar Who Walks the Night
Lee Joon-young|Do Kyung-soo|Hello Monster
Jang Deok-su|Heo Sung-tae|Squid Game
Kim Jang-hyun|Jang Mi-kwan|Strong Girl Bong-soon
Song Cha-ok|Jin Kyung|Pinocchio
Kim Moon-sik|Park Sang-won|Healer
Kang Hee-soo|Lee Hye-young|Boys Over Flowers
Jang Geun-won|Ahn Bo-hyun|Itaewon Class
Choi Myung-hee|Kim Yeo-jin|Vincenzo
Lee Sa-ra|Kim Hieora|The Glory
Choi Hye-jeong|Cha Joo-young|The Glory
Jin Mu|Jo Jae-yoon|Alchemy of Souls
Yoon Dae-hyung|Kim Eung-soo|Moon Embracing the Sun
Cho Hak-ju|Ryu Seung-ryong|Kingdom
Baek Sung-mi|Cha Ji-yeon|Taxi Driver
Choi Do-ha|Kim Joo-hun|Big Mouth
Yeon Min-jung|Lee Yoo-ri|Jang Bo-ri Is Here!
Lee Jae-joon|Choi Won-young|Doctor Prisoner
Kang Jin-mook|Lee Kyu-hoe|Beyond Evil
Cha Moon-sook|Lee Hye-young|Lawless Lawyer
Ahn Oh-joo|Choi Min-soo|Lawless Lawyer
Imoogi|Lee Tae-ri|Tale of the Nine Tailed
Sung Yo-han|Kwon Hwa-woon|Mouse
Jin Sung-joon|Kim Nam-hee|Reborn Rich
`);

/* friend|friend|drama */
const F = rows(`
Kim Bok-joo|Jung Nan-hee|Weightlifting Fairy Kim Bok-joo
Lee Seon-ok|Kim Bok-joo|Weightlifting Fairy Kim Bok-joo
Kim Jung-hwan|Sung Sun-woo|Reply 1988
Sung Shi-won|Mo Yoo-jung|Reply 1997
Na Hee-do|Ji Seung-wan|Twenty-Five Twenty-One
Ko Dong-man|Choi Ae-ra|Fight for My Way
Park Sae-ro-yi|Choi Seung-kwon|Itaewon Class
Gu Jun-pyo|Yoon Ji-hoo|Boys Over Flowers
So Yi-jung|Song Woo-bin|Boys Over Flowers
Lee Ik-jun|Ahn Jeong-won|Hospital Playlist
Chae Song-hwa|Yang Seok-hyeong|Hospital Playlist
Shin Ha-ri|Jin Young-seo|Business Proposal
Woo Young-woo|Dong Geu-ra-mi|Extraordinary Attorney Woo
Cha Mi-jo|Jeong Chan-young|Thirty-Nine
Jang Joo-hee|Cha Mi-jo|Thirty-Nine
Jung Eun-hee|Go Mi-ran|Our Blues
Gu Yong-ha|Moon Jae-shin|Sungkyunkwan Scandal
Yoon Hye-jin|Pyo Mi-seon|Hometown Cha-Cha-Cha
Im Sol|Lee Hyun-joo|Lovely Runner
Bae Seok-ryu|Jung Mo-eum|Love Next Door
Im Jin-joo|Lee Eun-jung|Be Melodramatic
Ahn So-hee|Han Ji-yeon|Work Later, Drink Now
Kang Ji-goo|Han Ji-yeon|Work Later, Drink Now
Sung Deok-mi|Lee Seon-joo|Her Private Life
Yoon Ji-ho|Yang Ho-rang|Because This Is My First Life
Woo Soo-ji|Yoon Ji-ho|Because This Is My First Life
Kim Hye-jin|Min Ha-ri|She Was Pretty
Yoo Si-jin|Seo Dae-young|Descendants of the Sun
Kang Mi-rae|Oh Hyun-jung|My ID is Gangnam Beauty
Cheon Sa-rang|Oh Pyung-hwa|King the Land
Kang Da-eul|Cheon Sa-rang|King the Land
Ko Dong-man|Kim Joo-man|Fight for My Way
Ryu Dong-ryong|Kim Jung-hwan|Reply 1988
Yoon Yoon-jae|Kang Joon-hee|Reply 1997
Na Hee-do|Ko Yu-rim|Twenty-Five Twenty-One
Lee Ik-jun|Kim Jun-wan|Hospital Playlist
Lee Su-ho|Han Seo-jun|True Beauty
Im Ju-kyung|Choi Su-ah|True Beauty
Do Bong-soon|Na Kyung-shim|Strong Girl Bong-soon
Cha Eun-sang|Yoon Chan-young|The Heirs
Gil Ra-im|Im Ah-young|Secret Garden
Nam Ha-neul|Lee Hong-ran|Doctor Slump
Yoo Na-bi|Oh Bit-na|Nevertheless
Hong Seol|Jang Bo-ra|Cheese in the Trap
Yoon Jin-a|Seo Kyung-sun|Something in the Rain
Yoon Ji-hoo|So Yi-jung|Boys Over Flowers
Sung Deok-sun|Choi Taek|Reply 1988
Chae Song-hwa|Kim Jun-wan|Hospital Playlist
Yang Seok-hyeong|Lee Ik-jun|Hospital Playlist
Im Ju-kyung|Choi Soo-ah|True Beauty
Bae Ta-mi|Cha Hyeon|Search: WWW
Park Sae-ro-yi|Ma Hyun-yi|Itaewon Class
`);

const col = (list, i) => list.map(r => r[i]);
const villainsAll = V.flatMap(([who, actor, d], n) => {
    const why = `${actor} played the villain ${who} in ${d}.`;
    const not = i => V.filter(r => r[2] === d).map(r => r[i]);
    const actors = others(col(V, 1), n, not(1)), names = others(col(V, 0), n + 5, not(0)), dramas = others(col(V, 2), n + 9, [d]);
    return [
        [`Who played the villain ${who} in ${d}?`, [actor, ...actors], 0, why, show(d)],
        [`Which character is a villain of ${d}?`, [who, ...names], 0, why, show(d)],
        [`In which drama is ${who} a villain?`, [d, ...dramas], 0, why, face(actor)],
        [`${actor} turns villain in ${d} as which character?`, [who, ...names], 0, why, face(actor)],
        [`True or false: ${n % 2 ? actors[0] : actor} played the villain ${who}.`, ["True", "False"], n % 2, why, show(d)]
    ];
});
const friendsAll = F.flatMap(([a, b, d], n) => {
    const why = `${a} and ${b} are friends in ${d}.`;
    const circle = F.filter(r => r[2] === d).flatMap(r => [r[0], r[1]]);
    const names = others([...col(F, 0), ...col(F, 1)], n, circle), dramas = others(col(F, 2), n + 9, [d]);
    return [
        [`In ${d}, who is a close friend of ${a}?`, [b, ...names], 0, why, show(d)],
        [`${b} shares a close friendship with whom in ${d}?`, [a, ...names], 0, why, show(d)],
        [`Which drama features the friendship of ${a} and ${b}?`, [d, ...dramas], 0, why, show(d)],
        [`${a} and ${b} are friends from which series?`, [d, ...others(col(F, 2), n + 17, [d])], 0, why, show(d)],
        [`True or false: ${a} and ${n % 2 ? names[1] : b} are friends in ${d}.`, ["True", "False"], n % 2, why, show(d)]
    ];
});

// Broad quiz: every drama statement plus every role in four wordings
export const knowledge = [...new Map([...drama, ...roles].map(r => [r[0], r])).values()];
const once = list => [...new Map(list.map(r => [r[0], r])).values()];
export const villains = once(villainsAll), friends = once(friendsAll);

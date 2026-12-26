/* actor|character,drama;... */
const DATA = `
Lee Min-ho|Gu Jun-pyo,Boys Over Flowers;Kim Tan,The Heirs;Lee Yoon-sung,City Hunter;Heo Joon-jae,The Legend of the Blue Sea;Lee Gon,The King: Eternal Monarch;Jeon Jin-ho,Personal Taste;Choi Young,Faith
Kim Soo-hyun|Do Min-joon,My Love from the Star;Lee Hwon,Moon Embracing the Sun;Song Sam-dong,Dream High;Moon Gang-tae,It's Okay to Not Be Okay;Baek Hyun-woo,Queen of Tears;Baek Seung-chan,The Producers
Song Joong-ki|Yoo Si-jin,Descendants of the Sun;Vincenzo Cassano,Vincenzo;Kang Ma-ru,The Innocent Man;Gu Yong-ha,Sungkyunkwan Scandal;Jin Do-jun,Reborn Rich
Hyun Bin|Ri Jeong-hyeok,Crash Landing on You;Kim Joo-won,Secret Garden;Hyun Jin-heon,My Name Is Kim Sam-soon;Yoo Jin-woo,Memories of the Alhambra
Gong Yoo|Kim Shin,Goblin;Choi Han-kyul,Coffee Prince;Seo Yoon-jae,Big
Lee Dong-wook|Grim Reaper,Goblin;Lee Yeon,Tale of the Nine Tailed;Kwon Jung-rok,Touch Your Heart;Seo Moon-jo,Strangers from Hell
Park Seo-joon|Park Sae-ro-yi,Itaewon Class;Lee Young-joon,What's Wrong with Secretary Kim;Ko Dong-man,Fight for My Way;Ji Sung-joon,She Was Pretty;Jang Tae-sang,Gyeongseong Creature
Ji Chang-wook|Seo Jung-hoo,Healer;Noh Ji-wook,Suspicious Partner;Kim Je-ha,The K2;Choi Dae-hyun,Backstreet Rookie;Cho Yong-pil,Welcome to Samdal-ri
Lee Jong-suk|Park Soo-ha,I Can Hear Your Voice;Choi Dal-po,Pinocchio;Kang Chul,W;Jung Jae-chan,While You Were Sleeping;Cha Eun-ho,Romance Is a Bonus Book;Park Hoon,Doctor Stranger;Park Chang-ho,Big Mouth;Go Nam-soon,School 2013
Park Bo-gum|Lee Yeong,Love in the Moonlight;Choi Taek,Reply 1988;Kim Jin-hyuk,Encounter;Sa Hye-jun,Record of Youth;Yang Gwan-sik,When Life Gives You Tangerines
Nam Joo-hyuk|Jung Joon-hyung,Weightlifting Fairy Kim Bok-joo;Nam Do-san,Start-Up;Baek Yi-jin,Twenty-Five Twenty-One;Habaek,The Bride of Habaek;Han Yi-an,Who Are You: School 2015
Cha Eun-woo|Lee Su-ho,True Beauty;Do Kyung-seok,My ID is Gangnam Beauty;Lee Rim,Rookie Historian Goo Hae-ryung;Kwon Seon-yool,Wonderful World
Song Kang|Hwang Sun-oh,Love Alarm;Cha Hyun-soo,Sweet Home;Park Jae-eon,Nevertheless;Jeong Gu-won,My Demon;Lee Shi-woo,Forecasting Love and Weather;Lee Chae-rok,Navillera
Kim Seon-ho|Han Ji-pyeong,Start-Up;Hong Du-sik,Hometown Cha-Cha-Cha
Byeon Woo-seok|Ryu Sun-jae,Lovely Runner
Ahn Hyo-seop|Kang Tae-moo,Business Proposal;Seo Woo-jin,Dr. Romantic 2
Ji Sung|Cha Do-hyun,Kill Me, Heal Me;Cha Yo-han,Doctor John;Kang Yo-han,The Devil Judge
Jo In-sung|Jang Jae-yeol,It's Okay, That's Love;Oh Soo,That Winter, the Wind Blows;Kim Doo-sik,Moving
So Ji-sub|Cha Moo-hyuk,I'm Sorry, I Love You;Joo Joong-won,Master's Sun;Kim Young-ho,Oh My Venus
Lee Seung-gi|Cha Dae-woong,My Girlfriend Is a Gumiho;Lee Jae-ha,The King 2 Hearts;Cha Dal-geon,Vagabond;Son Oh-gong,A Korean Odyssey
Lee Joon-gi|Wang So,Moon Lovers: Scarlet Heart Ryeo;Baek Hee-sung,Flower of Evil;Bong Sang-pil,Lawless Lawyer
Jung Hae-in|Seo Joon-hee,Something in the Rain;Yoo Ji-ho,One Spring Night;An Jun-ho,D.P.;Choi Seung-hyo,Love Next Door
Lee Do-hyun|Joo Yeo-jeong,The Glory;Hong Dae-young,18 Again;Hwang Hee-tae,Youth of May;Choi Kang-ho,The Good Bad Mother
Rowoon|Ha-ru,Extraordinary You;Jang Shin-yu,Destined with You
Lee Jae-wook|Jang Uk,Alchemy of Souls
Kim Woo-bin|Choi Young-do,The Heirs;Shin Joon-young,Uncontrollably Fond;Park Heung-soo,School 2013
Seo In-guk|Yoon Yoon-jae,Reply 1997;Myul Mang,Doom at Your Service
Park Hyung-sik|Ahn Min-hyuk,Strong Girl Bong-soon;Yeo Jeong-woo,Doctor Slump
Lee Jun-ho|Yi San,The Red Sleeve;Gu Won,King the Land
Yoo Yeon-seok|Ahn Jeong-won,Hospital Playlist;Gu Dong-mae,Mr. Sunshine;Kang Dong-joo,Dr. Romantic
Jo Jung-suk|Lee Ik-jun,Hospital Playlist;Lee Hwa-shin,Don't Dare to Dream
Jung Kyung-ho|Kim Jun-wan,Hospital Playlist;Choi Chi-yeol,Crash Course in Romance
Kim Dae-myung|Yang Seok-hyeong,Hospital Playlist
Yeo Jin-goo|Gu Chan-sung,Hotel del Luna
Lee Byung-hun|Eugene Choi,Mr. Sunshine;Lee Dong-seok,Our Blues
Lee Je-hoon|Park Hae-young,Signal;Kim Do-gi,Taxi Driver
Cho Seung-woo|Hwang Si-mok,Stranger
Ryu Jun-yeol|Kim Jung-hwan,Reply 1988
Go Kyung-pyo|Sung Sun-woo,Reply 1988
Lee Dong-hwi|Ryu Dong-ryong,Reply 1988
Jung Woo|Trash,Reply 1994
Ju Ji-hoon|Lee Chang,Kingdom;Lee Shin,Princess Hours
Do Kyung-soo|Lee Yul,100 Days My Prince
Kim Jung-hyun|King Cheoljong,Mr. Queen
Kim Jae-wook|Ryan Gold,Her Private Life
Ahn Bo-hyun|Jang Geun-won,Itaewon Class;Jeon Pil-do,My Name
Na In-woo|Yu Ji-hyuk,Marry My Husband
Park Hae-jin|Yoo Jung,Cheese in the Trap
Kim Myung-soo|Kim Dan,Angel's Last Mission: Love
Kang Tae-oh|Lee Jun-ho,Extraordinary Attorney Woo
Bae Yong-joon|Kang Joon-sang,Winter Sonata
Jang Keun-suk|Hwang Tae-kyung,You're Beautiful
Jung Il-woo|Prince Yang-myung,Moon Embracing the Sun
Kim Bum|So Yi-jung,Boys Over Flowers
Kim Hyun-joong|Yoon Ji-hoo,Boys Over Flowers;Baek Seung-jo,Playful Kiss
Yoo Ah-in|Moon Jae-shin,Sungkyunkwan Scandal;Lee Sun-jae,Secret Love Affair
Park Yoo-chun|Lee Sun-joon,Sungkyunkwan Scandal
Choi Woo-shik|Choi Ung,Our Beloved Summer
Son Suk-ku|Mr. Gu,My Liberation Notes
Lee Sun-kyun|Park Dong-hoon,My Mister
Namkoong Min|Baek Seung-soo,Hot Stove League;Kim Sung-ryong,Good Manager
Kim Rae-won|Kim Ji-hong,Doctors

Lee Min-ki|Nam Se-hee,Because This Is My First Life
Yoon Shi-yoon|Kim Tak-gu,Baker King Kim Tak-gu
Joo Won|Park Shi-on,Good Doctor
Yoo Seung-ho|Seo Jin-woo,Remember
Kwon Sang-woo|Cha Song-joo,Stairway to Heaven
Song Seung-heon|Yoon Jun-seo,Autumn in My Heart
Jang Hyuk|Lee Dae-gil,The Slave Hunters
Ji Jin-hee|Min Jung-ho,Jewel in the Palace
Song Il-kook|Jumong,Jumong
Kang Ha-neul|Hwang Yong-sik,When the Camellia Blooms
Han Suk-kyu|Kim Sa-bu,Dr. Romantic
Yoon Chan-young|Lee Cheong-san,All of Us Are Dead
Ong Seong-wu|Choi Jun-woo,Moment at Eighteen`.trim().split("\n").filter(line => line.includes("|") && !line.includes(",skip")).map(line => line.split("|"));

// Titles can contain commas, so split each role at the first comma only
export const ROLES = DATA.flatMap(([actor, list]) => list.split(";").map(r => {
    const i = r.indexOf(",");
    return { actor, who: r.slice(0, i), drama: r.slice(i + 1) };
}));
// Wikipedia pages to try for a picture, most specific first
const face = name => [`${name} (actor)`, `${name} (actress)`, name];
const show = title => title === "Goblin" ? ["Guardian: The Lonely and Great God"]
    : [`${title} (South Korean TV series)`, `${title} (TV series)`, title];
const ASK = [r => `Who played ${r.who} in ${r.drama}?`, r => `In ${r.drama}, which actor brought ${r.who} to life?`];
const BY_ROLE = ROLES.map((r, n) => {
    const taken = ROLES.filter(x => x.drama === r.drama).map(x => x.actor);
    const others = DATA.map(d => d[0]).filter(a => !taken.includes(a));
    const wrong = [0, 1, 2].map(k => others[(n * 7 + k * 19) % others.length]);
    return [ASK[n % 2](r), [r.actor, ...wrong], 0, `${r.actor} played ${r.who} in ${r.drama}.`, show(r.drama)];
});
// Two harder styles: which drama stars them, and which one does not
const otherDramas = (actor, n, count) => {
    const mine = ROLES.filter(r => r.actor === actor).map(r => r.drama);
    const pool = [...new Set(ROLES.map(r => r.drama))].filter(d => !mine.includes(d));
    return Array.from({ length: count }, (_, k) => pool[(n * 11 + k * 31) % pool.length]);
};
const names = [...new Set(ROLES.map(r => r.actor))];
const STARS = names.map((actor, n) => {
    const roles = ROLES.filter(r => r.actor === actor), role = roles[roles.length - 1];
    return [`Which of these dramas stars ${actor}?`, [role.drama, ...otherDramas(actor, n, 3)], 0, `${actor} played ${role.who} in ${role.drama}.`, face(actor)];
});
const ODD = names.flatMap((actor, n) => {
    const mine = ROLES.filter(r => r.actor === actor).map(r => r.drama);
    return mine.length < 3 ? [] : [[`${actor}: which of these dramas is the odd one out?`, [otherDramas(actor, n + 5, 1)[0], ...mine.slice(0, 3)], 0,
        `The other three all feature ${actor}.`, face(actor)]];
});
export default [...BY_ROLE, ...STARS, ...ODD];

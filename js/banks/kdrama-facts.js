<<<<<<< HEAD
import { everyRole } from "./kdrama-genres.js?v=9";
import { general } from "./kdrama-stories.js?v=8";
=======
import { everyRole } from "./kdrama-genres.js?v=8";
import { general } from "./kdrama-stories.js?v=7";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

/* year first shown:dramas */
const YEARS = `
2000:Autumn in My Heart
2002:Winter Sonata
2003:Stairway to Heaven|Jewel in the Palace
2004:Full House
2005:My Name Is Kim Sam-soon
2006:Princess Hours|Jumong
2007:Coffee Prince
2009:Boys Over Flowers|You're Beautiful
2010:Sungkyunkwan Scandal|Playful Kiss|Secret Garden|My Girlfriend Is a Gumiho|Dong Yi|Baker King Kim Tak-gu
2011:City Hunter|Dream High|The Greatest Love
2012:Moon Embracing the Sun|Reply 1997|The King 2 Hearts|Big|Faith|The Innocent Man
2013:The Heirs|My Love from the Star|Master's Sun|I Can Hear Your Voice|Empress Ki|Reply 1994|Good Doctor
2014:Doctor Stranger|Pinocchio|Healer|It's Okay, That's Love
2015:Kill Me, Heal Me|She Was Pretty|Reply 1988|Oh My Ghost|Oh My Venus|The Producers
2016:Descendants of the Sun|Goblin|W|Signal|Love in the Moonlight|Doctors|The K2|The Legend of the Blue Sea|Uncontrollably Fond|Cheese in the Trap|Dr. Romantic
2017:Strong Girl Bong-soon|Stranger|While You Were Sleeping|Fight for My Way|Suspicious Partner|Good Manager|Because This Is My First Life
2018:What's Wrong with Secretary Kim|Mr. Sunshine|My Mister|My ID is Gangnam Beauty|Something in the Rain|Encounter|100 Days My Prince|Sky Castle
2019:Crash Landing on You|Hotel del Luna|Extraordinary You|Vagabond|Romance Is a Bonus Book|When the Camellia Blooms|Her Private Life|Love Alarm|One Spring Night|Strangers from Hell|Touch Your Heart|Kingdom
2020:Itaewon Class|The King: Eternal Monarch|It's Okay to Not Be Okay|Start-Up|True Beauty|Mr. Queen|Flower of Evil|Backstreet Rookie|Record of Youth|Sweet Home|The World of the Married|Hospital Playlist
2021:Vincenzo|Hometown Cha-Cha-Cha|Nevertheless|My Name|Our Beloved Summer|The Red Sleeve|D.P.|Navillera|Youth of May
2022:Business Proposal|Extraordinary Attorney Woo|Twenty-Five Twenty-One|Alchemy of Souls|Reborn Rich|Big Mouth|Little Women|The Glory|Our Blues
2023:Moving|King the Land|My Demon
2024:Queen of Tears|Lovely Runner|Doctor Slump|Marry My Husband|Love Next Door`;

const show = t => t === "Goblin" ? ["Guardian: The Lonely and Great God"] : [`${t} (South Korean TV series)`, `${t} (TV series)`, t];
const years = YEARS.trim().split("\n").flatMap(line => {
    const [year, list] = [Number(line.slice(0, 4)), line.slice(5)];
    return list.split("|").map(t => [t, year]);
}).flatMap(([t, year], n) => {
    const why = `${t} first aired in ${year}.`;
    const nearby = [-2, -1, 1, 2].filter((_, i) => i !== n % 4).map(d => String(year + d));
    return [
        [`In which year did ${t} first air?`, [String(year), ...nearby], 0, why, show(t)],
        [`True or false: ${t} premiered in ${n % 2 ? year + 1 : year}.`, ["True", "False"], n % 2, why, show(t)]
    ];
});

export default [...everyRole, ...general, ...years];

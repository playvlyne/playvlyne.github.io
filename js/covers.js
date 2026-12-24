/* Card pictures. Each value is a Wikipedia article name, "@Name" for a character (AniList),
   "?words" to search Wikimedia Commons, or "File:Name" for one Commons file.
   The Vlyne logo shows only while a picture loads. */
const COVERS = {
 "Messi vs Ronaldo: The GOAT Debate": "Lionel Messi+Cristiano Ronaldo",
 "Guess the Footballer": "Lionel Messi",
 "challenge:Guess the Footballer": "Erling Haaland",
 "General Knowledge Challenge": "Isaac Newton",
 "Would You Rather?": "?woman thinking portrait",
 "subjective:Would You Rather?": "?man thinking portrait",
 "Right or Wrong?": "Traffic light",
 "The Ultimate Movie Quiz": "Leonardo DiCaprio",
 "Guess the Anime Character": "@Satoru Gojo",
 "challenge:Guess the Anime Character": "@Tanjirou Kamado",
 "How Well Do You Know Naruto?": "@Naruto Uzumaki",
 "Test Your Logical Thinking": "Chess",
 "How Well Do You Know Your World?": "Earth",
 "Guess the Celebrity": "Beyoncé",
 "challenge:Guess the Celebrity": "Dwayne Johnson",
 "The Human Psychology Quiz": "Sigmund Freud",
 "Can You Solve These Riddles?": "Jigsaw puzzle",
 "Science Knowledge Challenge": "Albert Einstein",
 "Who Said It?": "Nelson Mandela",
 "The History Challenge": "Martin Luther King Jr.",
 "How Well Do You Know Technology?": "Bill Gates",
 "The Ultimate Music Quiz": "Wizkid",
 "Moral Dilemmas: What Would You Do?": "Thought",
 "True or False: General Knowledge": "Reading",
 "Moral Dilemmas": "Decision-making",
 "Love & Relationships": "Couple",
 "Friendship": "Friendship",
 "Money & Wealth": "Banknote",
 "Life Decisions": "Signpost",
 "Hot Takes": "Chili pepper",
 "Unpopular Opinions": "Black sheep",
 "The GOAT Debate": "LeBron James",
 "This or That": "File:Flag_of_Nigeria.svg",
 "Family & Loyalty": "Family",
 "Trust & Betrayal": "?friends arguing angry",
 "Society & Culture": "Festival",
 "Personality & Character": "Mirror",
 "Happiness & Success": "Smile",
 "Power & Influence": "Throne",
 "Technology & The Future": "Humanoid robot",
 "Beauty & Appearance": "Lipstick",
 "Entertainment Debates": "Popcorn",
 "Football Opinions": "Jude Bellingham",
 "Religion & Beliefs": "Candle",
 "Hypothetical Situations": "Cloud",
 "Sacrifice & Selflessness": "Volunteering",
 "Justice & Punishment": "?Nigeria police officers",
 "Personal Preferences": "Coffee",
 "Which Anime Character Are You?": "@Roronoa Zoro",
 "Which Fictional Character Are You?": "@Sherlock Holmes",
 "Which Villain Matches Your Personality?": "@Madara Uchiha",
 "Which Superhero Are You?": "?Spider-Man cosplay",
 "Which TVD Character Are You?": "Nina Dobrev",
 "Which Harry Potter House Do You Belong To?": "Emma Watson",
 "Which Football Legend Are You Most Like?": "Ronaldinho",
 "Which Celebrity Matches Your Personality?": "Selena Gomez",
 "What Is Your Hidden Superpower?": "Lightning",
 "What Kind of Genius Are You?": "Blackboard",
 "What Is Your Biggest Personality Strength?": "Weightlifting",
 "What Is Your Leadership Style?": "Conducting",
 "What Kind of Friend Are You?": "Picnic",
 "What Is Your Love Language?": "Gift",
 "Are You an Introvert, Extrovert or Ambivert?": "?people laughing at party",
 "What Is Your Main Character Energy?": "Stage lighting",
 "Which Fictional World Would You Belong In?": "@Harry Potter",
 "What Would Your Life Be Like in a Movie?": "Keanu Reeves",
 "What Is Your Ideal Lifestyle?": "?woman doing yoga",
 "What Would Your Perfect Future Look Like?": "?graduate celebrating adult",
 "Guess the Movie": "Tom Cruise",
 "Guess the Song": "Tems",
 "Guess the Cartoon": "?cartoon mascot costume",
 "Guess the Logo": "?brand logos neon signs",
 "Guess the Country": "?world flags",
 "Guess the Flag": "?national flags flying",
 "Guess the Football Club": "Mohamed Salah",
 "Guess the Video Game": "Game controller",
 "Guess the Famous Person": "Barack Obama",
 "Complete the Lyrics": "Davido",
 "Finish the Movie Quote": "Samuel L. Jackson",
 "Who Am I?": "Will Smith",
 "True or False": "Coin flipping",
 "Fill in the Missing Word": "?person doing crossword",
 "Guess the Year": "Calendar",
 "Emoji Quiz": "Text messaging",
 "What's in the Picture?": "Camera",
 "Guess the Character by Their Eyes": "@Itachi Uchiha",
 "Match the Character to Their Show": "@Light Yagami",
 "Two Truths and a Lie": "Playing card",
 "Complete the Famous Quote": "Typewriter",
 "Guess the Brand": "Shopping mall",
 "Guess the K-Drama": "Lee Jung-jae",
 "Guess the Korean Actor": "Lee Min-ho",
 "Guess the Korean Actress": "Song Hye-kyo",
 "Guess the Character": "Gong Yoo",
 "How Well Do You Know K-Dramas?": "IU (entertainer)",
 "K-Drama True or False": "Park Seo-joon",
 "Guess the Drama from Its Plot": "Park Min-young",
 "Guess the K-Drama Couple": "Son Ye-jin",
 "Who Played This Character?": "Song Joong-ki",
 "K-Drama Love Stories": "Hyun Bin",
 "Famous K-Drama Villains": "Lee Byung-hun",
 "K-Drama Best Friends": "Park Bo-gum",
 "Guess the Drama by Its Main Cast": "Jun Ji-hyun",
 "Complete the K-Drama Title": "Bae Suzy",
 "K-Drama General Knowledge": "Ji Chang-wook",
 "Famous K-Drama Characters": "Cha Eun-woo",
 "K-Drama School Stories": "Nam Joo-hyuk",
 "K-Drama Romance Quiz": "Shin Min-a",
 "K-Drama Comedy Quiz": "Lee Kwang-soo",
 "K-Drama Mystery Quiz": "Han So-hee",
 "Celebrity Culture": "Kim Kardashian",
 "Celebrity Lifestyle": "Jennifer Lopez",
 "Fame & Popularity": "Taylor Swift",
 "Celebrity Relationships": "Wedding ring",
 "Influencer Culture": "MrBeast",
 "Entertainment & Fan Culture": "Harry Styles",
 "Fashion & Personal Style": "Clothing",
 "Beauty Standards": "Hairdresser",
 "Makeup & Cosmetics": "Cosmetics",
 "Skincare & Beauty Routines": "Moisturizer",
 "Luxury Fashion": "Naomi Campbell",
 "Aesthetics & Trends": "Anna Wintour",
 "Luxury Living": "Cristiano Ronaldo",
 "Wealth & Spending Habits": "Wallet",
 "Shopping Habits": "?woman with shopping bags",
 "Designer Brands": "Handbag",
 "Rich vs Simple Living": "Aliko Dangote",
 "Materialism & Status": "Watch",
 "Social Media & Privacy": "Smartphone",
 "Popularity & Social Status": "Ariana Grande",
 "Dating Culture": "?couple on a date",
 "Social Etiquette": "Table setting",
 "Friend Groups & Social Circles": "Campfire",
 "Modern Lifestyle Trends": "?person using smartphone cafe",
 "Food & Dining": "Jollof rice",
 "Travel & Adventure": "?backpacker hiking person",
 "Home & Interior Design": "?interior designer working",
 "Cars & Luxury Vehicles": "Sports car",
 "Music & Entertainment": "Ayra Starr",
 "Hobbies & Leisure": "Gardening",
 "Dream Lifestyle": "?person relaxing on yacht",
 "Career & Ambition": "Oprah Winfrey",
 "Independence & Freedom": "Paragliding",
 "Modern Living": "?woman working laptop home",
 "Personal Values & Standards": "Compass",
 "Life Priorities": "Hourglass",
 "home:Anime": "@Monkey D. Luffy",
 "home:Football": "Kylian Mbappé",
 "home:General Knowledge": "Stephen Hawking",
 "home:Movies": "Denzel Washington",
 "home:Geography": "?earth from space",
 "home:Celebrities": "Shah Rukh Khan",
 "hub:Football": "Victor Osimhen",
 "hub:Movies": "Zendaya",
 "hub:Geography": "Globe",
 "hub:Anime": "@Son Goku",
 "hub:Music": "Burna Boy",
 "hub:Science": "Marie Curie",
 "hub:History": "Mansa Musa",
 "hub:Food": "Gordon Ramsay",
 "How well do you know your best friend?": "High five",
 "How Nigerian are you?": "?Nigerian traditional attire portrait",
 "Anime Knowledge Challenge": "@Levi",
 "How well do you know football?": "Neymar",
 "Are you a true movie fan?": "Margot Robbie",
 "How well do you know your crush?": "Rose",
 "Are you a real gamer?": "Arcade game",
 "How sharp is your science?": "Neil deGrasse Tyson",
 "Do you know your geography?": "?student with globe adult",
 "Anime Hero": "@Eren Yeager",
 "This or That: Naija edition": "File:Flag_of_Nigeria.svg"
};

const LOGO = "icon-192.png";
const KEY = "vlyne_covers_v1";
let urls = {};
try { urls = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(urls)); } catch {} };

const json = async (url, options) => (await fetch(url, options)).json();
const wiki = (site, params) => json(`https://${site}/w/api.php?action=query&format=json&origin=*&${params}`);

async function search(words) {
    const data = await wiki("commons.wikimedia.org", "generator=search&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=330&gsrsearch="
        + encodeURIComponent(words + " filetype:bitmap"));
    return Object.values(data.query?.pages || {})[0]?.imageinfo?.[0]?.thumburl;
}
// Up to 50 articles in one request
async function articles(names) {
    for (let i = 0; i < names.length; i += 50) {
        const group = names.slice(i, i + 50);
        const data = await wiki("en.wikipedia.org", "prop=pageimages&piprop=thumbnail&pithumbsize=330&pilimit=50&redirects=1&titles="
            + encodeURIComponent(group.join("|")));
        const moved = Object.fromEntries([...(data.query?.normalized || []), ...(data.query?.redirects || [])].map(x => [x.from, x.to]));
        const pages = Object.fromEntries(Object.values(data.query?.pages || {}).map(x => [x.title, x.thumbnail?.source]));
        for (const name of group) {
            let title = moved[name] || name;
            title = moved[title] || title;
            if (pages[title]) urls[name] = pages[title];
        }
        keep();
    }
}
async function characters(values) {
    if (!values.length) return;
    const query = "query {" + values.map((v, i) => `c${i}: Character(search: ${JSON.stringify(v.slice(1))}, sort: FAVOURITES_DESC) { image { large } }`).join(" ") + "}";
    const data = (await json("https://graphql.anilist.co", { method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query }) })).data || {};
    values.forEach((v, i) => { const src = data[`c${i}`]?.image?.large; if (src) urls[v] = src; });
    keep();
}

// Every address is looked up as soon as the app opens, then remembered
const missing = [...new Set(Object.values(COVERS).flatMap(v => v.split("+")))].filter(v => !urls[v]);
for (const v of missing) if (v.startsWith("File:")) urls[v] = `https://commons.wikimedia.org/wiki/Special:FilePath/${v.slice(5)}?width=330`;
const plain = missing.filter(v => !/^[@?]|^File:/.test(v));
const ready = Promise.all([
    articles(plain).catch(console.warn),
    characters(missing.filter(v => v.startsWith("@"))).catch(console.warn)
]);

const waiting = new Map();
function find(value) {
    if (urls[value]) return Promise.resolve(urls[value]);
    if (!waiting.has(value)) waiting.set(value, (value.startsWith("?") ? Promise.resolve() : ready)
        // No picture for that name: search for one instead
        .then(() => urls[value] || search(value.replace(/^[@?]/, "")))
        .then(src => { if (src) { urls[value] = src; keep(); } return src; })
        .catch(error => { console.warn(error); waiting.delete(value); }));
    return waiting.get(value);
}

// Fetch the homepage pictures before they are needed
for (const [key, value] of Object.entries(COVERS)) {
    if (key.startsWith("home:")) find(value).then(src => { if (src) new Image().src = src; });
}

const watch = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        for (const img of target.querySelectorAll(".quiz-photo img")) find(img.dataset.value).then(src => {
            if (!src) return;
            const shot = new Image();
            shot.onload = () => { img.classList.toggle("wide", shot.naturalWidth > shot.naturalHeight * 1.25); img.src = src; img.parentElement.style.setProperty("--shot", `url("${src}")`); };
            shot.onerror = () => { delete urls[img.dataset.value]; keep(); };
            shot.src = src;
        });
    }
}, { rootMargin: "900px" });

export function cover(card, title, place) {
    const frame = document.createElement("span");
    frame.className = "quiz-photo";
    // "A+B" shows two pictures side by side
    const values = (COVERS[`${place}:${title}`] || COVERS[title] || title).split("+");
    if (values.length > 1) frame.classList.add("two");
    frame.append(...values.map(value => {
        const img = document.createElement("img");
        img.alt = "";
        img.src = LOGO;
        img.dataset.value = value;
        return img;
    }));
    card.prepend(frame);
    watch.observe(card);
}

/* Card pictures. Each value is a Wikipedia article name, "@Name" for an anime character (AniList),
   or "logo" for the Vlyne logo, which also shows whenever a picture cannot be loaded. */
const COVERS = {
 "Messi vs Ronaldo: The GOAT Debate": "Cristiano Ronaldo",
 "Guess the Footballer": "Lionel Messi",
 "challenge:Guess the Footballer": "Erling Haaland",
 "General Knowledge Challenge": "logo",
 "Would You Rather?": "logo",
 "subjective:Would You Rather?": "logo",
 "Right or Wrong?": "Traffic light",
 "The Ultimate Movie Quiz": "Leonardo DiCaprio",
 "Guess the Anime Character": "@Satoru Gojo",
 "challenge:Guess the Anime Character": "@Tanjirou Kamado",
 "How Well Do You Know Naruto?": "@Naruto Uzumaki",
 "Test Your Logical Thinking": "Chess",
 "How Well Do You Know Your World?": "logo",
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
 "This or That": "Ice cream",
 "Family & Loyalty": "Family",
 "Trust & Betrayal": "logo",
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
 "Justice & Punishment": "logo",
 "Personal Preferences": "Coffee",
 "Which Anime Character Are You?": "@Roronoa Zoro",
 "Which Fictional Character Are You?": "logo",
 "Which Villain Matches Your Personality?": "logo",
 "Which Superhero Are You?": "Chadwick Boseman",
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
 "Are You an Introvert, Extrovert or Ambivert?": "logo",
 "What Is Your Main Character Energy?": "Stage lighting",
 "Which Fictional World Would You Belong In?": "logo",
 "What Would Your Life Be Like in a Movie?": "Keanu Reeves",
 "What Is Your Ideal Lifestyle?": "logo",
 "What Would Your Perfect Future Look Like?": "logo",
 "Guess the Movie": "Tom Cruise",
 "Guess the Song": "Tems",
 "Guess the Cartoon": "logo",
 "Guess the Logo": "logo",
 "Guess the Country": "logo",
 "Guess the Flag": "logo",
 "Guess the Football Club": "Mohamed Salah",
 "Guess the Video Game": "Game controller",
 "Guess the Famous Person": "Barack Obama",
 "Complete the Lyrics": "Davido",
 "Finish the Movie Quote": "Samuel L. Jackson",
 "Who Am I?": "Will Smith",
 "True or False": "Coin flipping",
 "Fill in the Missing Word": "logo",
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
 "Famous K-Drama Villains": "logo",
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
 "Aesthetics & Trends": "logo",
 "Luxury Living": "logo",
 "Wealth & Spending Habits": "Wallet",
 "Shopping Habits": "logo",
 "Designer Brands": "Handbag",
 "Rich vs Simple Living": "logo",
 "Materialism & Status": "Watch",
 "Social Media & Privacy": "Smartphone",
 "Popularity & Social Status": "logo",
 "Dating Culture": "logo",
 "Social Etiquette": "Table setting",
 "Friend Groups & Social Circles": "Campfire",
 "Modern Lifestyle Trends": "logo",
 "Food & Dining": "Jollof rice",
 "Travel & Adventure": "logo",
 "Home & Interior Design": "logo",
 "Cars & Luxury Vehicles": "Sports car",
 "Music & Entertainment": "Ayra Starr",
 "Hobbies & Leisure": "Gardening",
 "Dream Lifestyle": "logo",
 "Career & Ambition": "Oprah Winfrey",
 "Independence & Freedom": "Paragliding",
 "Modern Living": "logo",
 "Personal Values & Standards": "Compass",
 "Life Priorities": "Hourglass",
 "home:Anime": "@Monkey D. Luffy",
 "home:Football": "Kylian Mbappé",
 "home:General Knowledge": "logo",
 "home:Movies": "Denzel Washington",
 "home:Geography": "logo",
 "home:Celebrities": "Rihanna",
 "hub:Football": "Victor Osimhen",
 "hub:Movies": "Zendaya",
 "hub:Geography": "logo",
 "hub:Anime": "@Son Goku",
 "hub:Music": "Burna Boy",
 "hub:Science": "Marie Curie",
 "hub:History": "Mansa Musa",
 "hub:Food": "Gordon Ramsay",
 "How well do you know your best friend?": "High five",
 "How Nigerian are you?": "logo",
 "Anime Knowledge Challenge": "@Levi",
 "How well do you know football?": "Neymar",
 "Are you a true movie fan?": "Margot Robbie",
 "How well do you know your crush?": "Rose",
 "Are you a real gamer?": "Arcade game",
 "How sharp is your science?": "Neil deGrasse Tyson",
 "Do you know your geography?": "logo",
 "Anime Hero": "@Eren Yeager"
};

const wait = ms => new Promise(done => setTimeout(done, ms));
const LOGO = "icon-192.png";
const seen = new Map();
let running = 0;
const queue = [];

// Only a few requests at a time: Wikipedia refuses large bursts
function next() {
    if (running >= 4 || !queue.length) return;
    running++;
    const [article, done] = queue.shift();
    ask(article).then(done).finally(() => { running--; next(); });
}
const API = "https://en.wikipedia.org/api/rest_v1/page/";
const isPhoto = src => !!src && /\.jpe?g$/i.test(new URL(src, "https://en.wikipedia.org").pathname);

// Used when the article's main picture is missing or is a drawing: the first photo inside the article
async function another(article) {
    const reply = await fetch(API + "media-list/" + encodeURIComponent(article));
    if (!reply.ok) return null;
    const found = (await reply.json()).items?.find(item => item.type === "image" && /\.jpe?g$/i.test(item.title || ""));
    const src = found?.srcset?.[0]?.src;
    return src ? new URL(src, "https://en.wikipedia.org").href : null;
}
async function ask(article) {
    try {
        let reply;
        for (let tries = 0; tries < 3; tries++) {
            reply = await fetch(API + "summary/" + encodeURIComponent(article));
            if (reply.status !== 429) break;
            await wait(2000 * (tries + 1));
        }
        if (!reply.ok) throw new Error(`Wikipedia returned ${reply.status}`);
        const src = (await reply.json()).thumbnail?.source;
        // Photographs only. The address may end in ?something, so check the file name alone
        return isPhoto(src) ? src : await another(article);
    } catch (error) {
        console.warn("No photo for " + article, error);
        seen.delete(article);
        return null;
    }
}
function find(article) {
    if (!seen.has(article)) seen.set(article, new Promise(done => { queue.push([article, done]); next(); }));
    return seen.get(article);
}

// All anime characters are asked for in one request
let characters;
function character(name) {
    characters ||= (async () => {
        const names = [...new Set(Object.values(COVERS).filter(v => v.startsWith("@")))];
        const query = "query {" + names.map((v, i) => `c${i}: Character(search: ${JSON.stringify(v.slice(1))}, sort: FAVOURITES_DESC) { image { large } }`).join(" ") + "}";
        const reply = await fetch("https://graphql.anilist.co", { method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query }) });
        const data = (await reply.json()).data || {};
        return Object.fromEntries(names.map((v, i) => [v, data[`c${i}`]?.image?.large]));
    })().catch(error => { console.warn(error); characters = null; return {}; });
    return characters.then(all => all[name] || null);
}

// Puts a photo at the top of a quiz card once the card is on screen
const waiting = new WeakMap();
const watch = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        const [img, article] = waiting.get(target);
        (article === "logo" ? Promise.resolve(null) : article.startsWith("@") ? character(article) : find(article)).then(src => {
            if (!src) return;
            img.onload = () => img.parentElement.style.setProperty("--shot", `url("${img.src}")`);
            img.onerror = () => {
                if (img.dataset.tried) { img.onerror = null; img.src = LOGO; return; }
                img.dataset.tried = "1";     // the larger size may not exist
                img.src = src;
            };
            img.src = src.replace(/\/\d+px-/, "/500px-");
        });
    }
}, { rootMargin: "200px" });

export function cover(card, title, place) {
    const img = document.createElement("img");
    img.alt = "";
    img.src = LOGO;
    const frame = document.createElement("span");
    frame.className = "quiz-photo";
    frame.append(img);
    card.prepend(frame);
    waiting.set(card, [img, COVERS[`${place}:${title}`] || COVERS[title] || title]);
    watch.observe(card);
}

/* Card photos, taken from the Wikipedia article named for each quiz. To change one, change the name. */
const COVERS = {
 "Messi vs Ronaldo: The GOAT Debate": "Lionel Messi",
 "Guess the Footballer": "Association football",
 "challenge:Guess the Footballer": "Penalty kick (association football)",
 "General Knowledge Challenge": "Encyclopedia",
 "Would You Rather?": "Fork in the road",
 "subjective:Would You Rather?": "Crossroads (junction)",
 "Right or Wrong?": "Traffic light",
 "The Ultimate Movie Quiz": "Movie projector",
 "Guess the Anime Character": "Cosplay",
 "challenge:Guess the Anime Character": "Comiket",
 "How Well Do You Know Naruto?": "Ramen",
 "Test Your Logical Thinking": "Chess",
 "How Well Do You Know Your World?": "Earth",
 "Guess the Celebrity": "Red carpet",
 "challenge:Guess the Celebrity": "Paparazzi",
 "The Human Psychology Quiz": "Human brain",
 "Can You Solve These Riddles?": "Jigsaw puzzle",
 "Science Knowledge Challenge": "Microscope",
 "Who Said It?": "Public speaking",
 "The History Challenge": "Colosseum",
 "How Well Do You Know Technology?": "Circuit board",
 "The Ultimate Music Quiz": "Orchestra",
 "Moral Dilemmas: What Would You Do?": "Thought",
 "True or False: General Knowledge": "Reading",
 "Moral Dilemmas": "Decision-making",
 "Love & Relationships": "Couple",
 "Friendship": "Friendship",
 "Money & Wealth": "Banknote",
 "Life Decisions": "Signpost",
 "Hot Takes": "Chili pepper",
 "Unpopular Opinions": "Black sheep",
 "The GOAT Debate": "Trophy",
 "This or That": "Ice cream",
 "Family & Loyalty": "Family",
 "Trust & Betrayal": "Handshake",
 "Society & Culture": "Festival",
 "Personality & Character": "Mirror",
 "Happiness & Success": "Smile",
 "Power & Influence": "Throne",
 "Technology & The Future": "Humanoid robot",
 "Beauty & Appearance": "Lipstick",
 "Entertainment Debates": "Popcorn",
 "Football Opinions": "Association football culture",
 "Religion & Beliefs": "Candle",
 "Hypothetical Situations": "Cloud",
 "Sacrifice & Selflessness": "Volunteering",
 "Justice & Punishment": "Gavel",
 "Personal Preferences": "Coffee",
 "Which Anime Character Are You?": "Akihabara",
 "Which Fictional Character Are You?": "Bookselling",
 "Which Villain Matches Your Personality?": "Mask",
 "Which Superhero Are You?": "Cape",
 "Which TVD Character Are You?": "Full moon",
 "Which Harry Potter House Do You Belong To?": "Alnwick Castle",
 "Which Football Legend Are You Most Like?": "Pelé",
 "Which Celebrity Matches Your Personality?": "Microphone",
 "What Is Your Hidden Superpower?": "Lightning",
 "What Kind of Genius Are You?": "Blackboard",
 "What Is Your Biggest Personality Strength?": "Weightlifting",
 "What Is Your Leadership Style?": "Conducting",
 "What Kind of Friend Are You?": "Picnic",
 "What Is Your Love Language?": "Gift",
 "Are You an Introvert, Extrovert or Ambivert?": "Party",
 "What Is Your Main Character Energy?": "Stage lighting",
 "Which Fictional World Would You Belong In?": "Forest",
 "What Would Your Life Be Like in a Movie?": "Clapperboard",
 "What Is Your Ideal Lifestyle?": "Beach",
 "What Would Your Perfect Future Look Like?": "Sunrise",
 "Guess the Movie": "Movie theater",
 "Guess the Song": "Headphones",
 "Guess the Cartoon": "Animator",
 "Guess the Logo": "Times Square",
 "Guess the Country": "Passport",
 "Guess the Flag": "Flag",
 "Guess the Football Club": "Stadium",
 "Guess the Video Game": "Game controller",
 "Guess the Famous Person": "Wax museum",
 "Complete the Lyrics": "Singing",
 "Finish the Movie Quote": "Film crew",
 "Who Am I?": "Silhouette",
 "True or False": "Coin flipping",
 "Fill in the Missing Word": "Scrabble",
 "Guess the Year": "Calendar",
 "Emoji Quiz": "Text messaging",
 "What's in the Picture?": "Camera",
 "Guess the Character by Their Eyes": "Human eye",
 "Match the Character to Their Show": "Television set",
 "Two Truths and a Lie": "Playing card",
 "Complete the Famous Quote": "Typewriter",
 "Guess the Brand": "Shopping mall",
 "Guess the K-Drama": "Seoul",
 "Guess the Korean Actor": "Busan International Film Festival",
 "Guess the Korean Actress": "Hanbok",
 "Guess the Character": "Gyeongbokgung",
 "How Well Do You Know K-Dramas?": "Namsan Seoul Tower",
 "K-Drama True or False": "Myeong-dong",
 "Guess the Drama from Its Plot": "Bukchon Hanok Village",
 "Guess the K-Drama Couple": "Nami Island",
 "Who Played This Character?": "Dongdaemun Design Plaza",
 "K-Drama Love Stories": "Cherry blossom",
 "Famous K-Drama Villains": "Gangnam District",
 "K-Drama Best Friends": "Korean cuisine",
 "Guess the Drama by Its Main Cast": "Hongdae, Seoul",
 "Complete the K-Drama Title": "Hangul",
 "K-Drama General Knowledge": "Han River (Korea)",
 "Famous K-Drama Characters": "Jeju Island",
 "K-Drama School Stories": "Classroom",
 "K-Drama Romance Quiz": "Umbrella",
 "K-Drama Comedy Quiz": "Kimchi",
 "K-Drama Mystery Quiz": "Fog",
 "Celebrity Culture": "Autograph",
 "Celebrity Lifestyle": "Yacht",
 "Fame & Popularity": "Hollywood Walk of Fame",
 "Celebrity Relationships": "Wedding ring",
 "Influencer Culture": "Selfie",
 "Entertainment & Fan Culture": "Concert",
 "Fashion & Personal Style": "Clothing",
 "Beauty Standards": "Hairdresser",
 "Makeup & Cosmetics": "Cosmetics",
 "Skincare & Beauty Routines": "Moisturizer",
 "Luxury Fashion": "Fashion show",
 "Aesthetics & Trends": "Interior design",
 "Luxury Living": "Mansion",
 "Wealth & Spending Habits": "Wallet",
 "Shopping Habits": "Shopping cart",
 "Designer Brands": "Handbag",
 "Rich vs Simple Living": "Cottage",
 "Materialism & Status": "Watch",
 "Social Media & Privacy": "Smartphone",
 "Popularity & Social Status": "Crowd",
 "Dating Culture": "Restaurant",
 "Social Etiquette": "Table setting",
 "Friend Groups & Social Circles": "Campfire",
 "Modern Lifestyle Trends": "Coworking",
 "Food & Dining": "Jollof rice",
 "Travel & Adventure": "Hiking",
 "Home & Interior Design": "Living room",
 "Cars & Luxury Vehicles": "Sports car",
 "Music & Entertainment": "Disc jockey",
 "Hobbies & Leisure": "Gardening",
 "Dream Lifestyle": "Infinity pool",
 "Career & Ambition": "Office",
 "Independence & Freedom": "Paragliding",
 "Modern Living": "Apartment",
 "Personal Values & Standards": "Compass",
 "Life Priorities": "Hourglass",
 "home:Anime": "Tokyo",
 "home:Football": "Camp Nou",
 "home:General Knowledge": "Library",
 "home:Movies": "Film stock",
 "home:Geography": "Globe",
 "home:Celebrities": "Cannes Film Festival",
 "hub:Football": "Goal (sports)",
 "hub:Movies": "Cinematography",
 "hub:Geography": "Map",
 "hub:Anime": "Manga café",
 "hub:Music": "Guitar",
 "hub:Science": "Laboratory",
 "hub:History": "Great Pyramid of Giza",
 "hub:Food": "Street food",
 "How well do you know your best friend?": "High five",
 "How Nigerian are you?": "Lagos",
 "Anime Knowledge Challenge": "Anime convention",
 "How well do you know football?": "Football player",
 "Are you a true movie fan?": "Drive-in theater",
 "How well do you know your crush?": "Rose",
 "Are you a real gamer?": "Arcade game",
 "How sharp is your science?": "Chemistry",
 "Do you know your geography?": "Mountain"
};

const wait = ms => new Promise(done => setTimeout(done, ms));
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

// Puts a photo at the top of a quiz card once the card is on screen
const waiting = new WeakMap();
const watch = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        const [img, article] = waiting.get(target);
        find(article).then(src => {
            if (!src) return;
            img.onload = () => img.parentElement.style.setProperty("--shot", `url("${img.src}")`);
            img.onerror = () => { if (img.src !== src) img.src = src; };     // the larger size does not exist
            img.src = src.replace(/\/\d+px-/, "/500px-");
        });
    }
}, { rootMargin: "200px" });

export function cover(card, title, place) {
    const img = document.createElement("img");
    img.alt = "";
    const frame = document.createElement("span");
    frame.className = "quiz-photo";
    frame.append(img);
    card.prepend(frame);
    waiting.set(card, [img, COVERS[`${place}:${title}`] || COVERS[title] || title]);
    watch.observe(card);
}

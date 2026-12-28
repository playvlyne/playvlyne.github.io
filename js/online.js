/* Titles whose questions come from online question banks.
   opentdb: opentdb.com (CC BY-SA 4.0, one request every 5 seconds) */
export const ONLINE = {
    // Quiz Hub categories
    "Music": { opentdb: "&category=12", photo: "Concert" },
    "Science": { opentdb: "&category=17", photo: "Laboratory" },
    "History": { opentdb: "&category=23", photo: "Great Pyramid of Giza" },
    "Gaming": { opentdb: "&category=15", photo: "Video game" },
    "TV Series": { opentdb: "&category=14", photo: "Television set" },
    "Technology": { opentdb: "&category=18", photo: "Computer" },
    // Trending titles that share the Music and History banks
    "The Ultimate Music Quiz": { opentdb: "&category=12", photo: "Concert" },
    "The History Challenge": { opentdb: "&category=23", photo: "Great Pyramid of Giza" },
    "Science Knowledge Challenge": { opentdb: "&category=17", photo: "Laboratory" },
    "How Well Do You Know Technology?": { opentdb: "&category=18", photo: "Computer" },
    // Quiz Hub categories served by Open Trivia DB
    "Cartoons": { opentdb: "&category=32", photo: "Animation" },
    "Animals": { opentdb: "&category=27", photo: "Lion" },
    "Cars": { opentdb: "&category=28", photo: "Sports car" },
    "Mythology": { opentdb: "&category=20", photo: "Zeus" },
    "Art": { opentdb: "&category=25", photo: "Painting" },
    "Literature": { opentdb: "&category=10", photo: "Library" },
    "Politics": { opentdb: "&category=24", photo: "Parliament" },
    "Maths": { opentdb: "&category=19", photo: "Mathematics" },
    "Guess the Movie": { opentdb: "&category=11", photo: "Movie theater" },
    "Guess the Song": { opentdb: "&category=12", photo: "Concert" },
    "Music & Entertainment": { opentdb: "&category=12", photo: "Concert" },
    "Travel & Adventure": { opentdb: "&category=22", photo: "Globe" },
    "Guess the Video Game": { opentdb: "&category=15", photo: "Video game" },
    "True or False": { opentdb: "&type=boolean", photo: "Question mark" },
    "True or False: General Knowledge": { opentdb: "&category=9&type=boolean", photo: "Library" }
};
export const CREDIT = {
    opentdb: ["Open Trivia Database (CC BY-SA 4.0)", "https://opentdb.com"]
};

const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);
const wait = ms => new Promise(done => setTimeout(done, ms));
function question(text, right, wrong) {
    // True/False keeps its usual order; everything else is shuffled
    const options = wrong.length === 1 && ["True", "False"].includes(right) ? ["True", "False"] : mix([right, ...wrong]);
    return { q: text, options, answer: options.indexOf(right) };
}
async function json(url) {
    const reply = await fetch(url, { cache: "no-store" });
    if (!reply.ok && reply.status !== 429) throw new Error(`Question bank returned ${reply.status}`);
    return reply.json();
}

let lastCall = 0;
async function openTdb(path) {
    await wait(Math.max(0, lastCall + 5200 - Date.now()));
    lastCall = Date.now();
    return json("https://opentdb.com/" + path);
}
async function fromOpenTdb(filter, amount, levels, progress) {
    // The token stops the same question coming twice
    const { token } = await openTdb("api_token.php?command=request");
    const found = [];
    const left = [...levels];
    let size = 50, busy = 0, turn = 0;
    while (found.length < amount && left.length) {
        const level = left[turn % left.length];
        const ask = Math.min(size, amount - found.length);
        let reply;
        try { reply = await openTdb(`api.php?amount=${ask}&difficulty=${level}${filter}&encode=url3986&token=${token}`); }
        catch (error) { if (found.length) break; throw error; }
        if (reply.response_code === 0) {
            const text = decodeURIComponent;
            found.push(...reply.results.map(x => question(text(x.question), text(x.correct_answer), x.incorrect_answers.map(text))));
            turn++; busy = 0;
            if (progress(found.length) === false) break;
        } else if (reply.response_code === 1 || reply.response_code === 4) {
            // Fewer left than asked for: ask for less, then drop the level
            if (ask > 1) size = Math.floor(ask / 2);
            else { left.splice(left.indexOf(level), 1); size = 50; }
        } else if (++busy > 3) { if (found.length) break; throw new Error("Question bank is busy"); }
    }
    return found;
}

export async function fetchQuestions(title, amount, levels, progress = () => {}) {
    const source = ONLINE[title];
    const list = await fromOpenTdb(source.opentdb, amount, levels, progress);
    if (!list.length) throw new Error("No questions returned");
    return mix(list).slice(0, amount);
}

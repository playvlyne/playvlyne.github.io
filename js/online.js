/* Titles whose questions come from online question banks.
   trivia: the-trivia-api.com (CC BY-NC 4.0, NON-COMMERCIAL use only)
   opentdb: opentdb.com (CC BY-SA 4.0, one request every 5 seconds) */
export const ONLINE = {
    // Quiz Hub categories
    "Music": { trivia: "music", photo: "Concert" },
    "Science": { trivia: "science", photo: "Laboratory" },
    "History": { trivia: "history", photo: "Great Pyramid of Giza" },
    "Food": { trivia: "food_and_drink", photo: "Jollof rice" },
    "Gaming": { opentdb: "&category=15", photo: "Video game" },
    "TV Series": { opentdb: "&category=14", photo: "Television set" },
    "Technology": { opentdb: "&category=18", photo: "Computer" },
    "Guess the Movie": { trivia: "film_and_tv", photo: "Movie theater" },
    "Guess the Song": { trivia: "music", photo: "Concert" },
    "Music & Entertainment": { trivia: "music,film_and_tv", photo: "Concert" },
    "Food & Dining": { trivia: "food_and_drink", photo: "Jollof rice" },
    "Travel & Adventure": { trivia: "geography", photo: "Globe" },
    "Guess the Video Game": { opentdb: "&category=15", photo: "Video game" },
    "True or False": { opentdb: "&type=boolean", photo: "Question mark" },
    "True or False: General Knowledge": { opentdb: "&category=9&type=boolean", photo: "Library" }
};
export const CREDIT = {
    trivia: ["The Trivia API (CC BY-NC 4.0)", "https://the-trivia-api.com"],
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

async function fromTrivia(categories, amount, levels, progress) {
    const found = new Map();
    let dry = 0;
    for (let calls = 0; found.size < amount && dry < 3 && calls < 40; calls++) {
        const list = await json(`https://the-trivia-api.com/v2/questions?limit=50&categories=${categories}&difficulties=${levels.join(",")}`);
        const before = found.size;
        for (const x of list) found.set(x.id, question(x.question.text, x.correctAnswer, x.incorrectAnswers));
        dry = found.size - before < 3 ? dry + 1 : 0;
        progress(Math.min(found.size, amount));
        await wait(300);
    }
    return [...found.values()];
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
        const reply = await openTdb(`api.php?amount=${ask}&difficulty=${level}${filter}&encode=url3986&token=${token}`);
        if (reply.response_code === 0) {
            const text = decodeURIComponent;
            found.push(...reply.results.map(x => question(text(x.question), text(x.correct_answer), x.incorrect_answers.map(text))));
            progress(found.length);
            turn++;
        } else if (reply.response_code === 1 || reply.response_code === 4) {
            // Fewer left than asked for: ask for less, then drop the level
            if (ask > 1) size = Math.floor(ask / 2);
            else { left.splice(left.indexOf(level), 1); size = 50; }
        } else if (++busy > 3) throw new Error("Question bank is busy");
    }
    return found;
}

export async function fetchQuestions(title, amount, levels, progress = () => {}) {
    const source = ONLINE[title];
    const list = source.trivia
        ? await fromTrivia(source.trivia, amount, levels, progress)
        : await fromOpenTdb(source.opentdb, amount, levels, progress);
    if (!list.length) throw new Error("No questions returned");
    return mix(list).slice(0, amount);
}

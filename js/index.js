/* title: [file, Wikipedia picture]. Each bank loads only when its quiz is opened. */
export const BANKS = {
 "Moral Dilemmas: What Would You Do?": ["moral-dilemmas", "Conversation"],
 "Messi vs Ronaldo: The GOAT Debate": [
  "messi-ronaldo",
  "Association football"
 ],
 "Guess the Footballer": [
  "footballer",
  "Association football"
 ],
 "General Knowledge Challenge": [
  "general-knowledge",
  "Library"
 ],
 "Would You Rather?": [
  "would-you-rather",
  "Conversation"
 ],
 "Right or Wrong?": [
  "right-or-wrong",
  "Question mark"
 ],
 "The Ultimate Movie Quiz": [
  "movies",
  "Movie theater"
 ],
 "Guess the Anime Character": [
  "anime-character",
  "Akihabara"
 ],
 "Test Your Logical Thinking": [
  "logic",
  "Puzzle"
 ],
 "How Well Do You Know Your World?": [
  "world",
  "Globe"
 ],
 "Guess the Celebrity": [
  "celebrity",
  "Red carpet"
 ],
 "The Human Psychology Quiz": [
  "psychology",
  "Human brain"
 ]
};
const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);
// A fresh round of 20, with the answer options shuffled
export const draw = pool => mix(pool).slice(0, 20).map(([q, o, a, why]) => {
    const options = o.length > 2 ? mix(o) : o;
    return { q, options, answer: a === null ? undefined : options.indexOf(o[a]), why };
});
export async function loadBank(title) {
    const [slug, photo] = BANKS[title];
    const pool = (await import(`./${slug}.js?v=3`)).default;
    return { title, photo, pool, questions: draw(pool) };
}

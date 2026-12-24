/* Question bank. Add quizzes here; the sections fill up by themselves.
   section:  subjective | fun (personality and fun) | challenge | hub
   trending: true also lists it under Trending
   answer:   position of the correct option (0 = first). Leave out for opinions.
   results:  personality only, one per option position
   seconds:  time per question, for timed challenges
   photo:    Wikipedia article to take a picture from (quiz or single question)
   checked:  date you verified a fact that can change */
export const BANK = [
    {
        id: "this-or-that-1", trending: true, photo: "Jollof rice", section: "subjective", title: "This or That: Naija edition",
        questions: [
            { q: "Pick one", options: ["Jollof rice", "Fried rice"] },
            { q: "Pick one", options: ["Owambe party", "Quiet night in"] }
        ]
    }
].filter(quiz => quiz.questions.length >= 200);   // smaller quizzes stay Coming Soon
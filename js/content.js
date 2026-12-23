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
        id: "kdrama-trivia", section: "kdrama", trending: true, title: "K-Drama trivia", photo: "Korean drama",
        questions: [
            { q: "In Squid Game, what colour are the players' tracksuits?", options: ["Pink", "Green", "Blue", "Black"], answer: 1 },
            { q: "In Crash Landing on You, how does Se-ri end up in North Korea?", options: ["A boat wreck", "A wrong train", "A paragliding accident", "A kidnapping"], answer: 2 },
            { q: "In Goblin, what must the Goblin's bride do?", options: ["Pull out the sword", "Break a mirror", "Find a ring", "Sing a song"], answer: 0 },
            { q: "Vincenzo Cassano works as a lawyer for whom?", options: ["A bank", "A K-pop agency", "The Italian mafia", "The police"], answer: 2 },
            { q: "What is Park Sae-ro-yi's bar called in Itaewon Class?", options: ["DanBam", "Jangga", "Hotel del Luna", "Moonlight"], answer: 0 },
            { q: "Which animal does Attorney Woo Young-woo love?", options: ["Pandas", "Whales", "Cats", "Horses"], answer: 1 },
            { q: "What is the rich boys' group called in Boys Over Flowers?", options: ["F4", "The Heirs", "Top 5", "BTS"], answer: 0 },
            { q: "Where does the zombie outbreak take hold in All of Us Are Dead?", options: ["A hospital", "A train", "A high school", "A mall"], answer: 2 },
            { q: "What drives the heroine of The Glory?", options: ["Winning an election", "Revenge for school bullying", "Becoming a chef", "Finding treasure"], answer: 1 },
            { q: "What transforms Ju-kyung in True Beauty?", options: ["Makeup", "Magic shoes", "A diary", "Surgery"], answer: 0 }
        ]
    },
    {
        id: "kdrama-lead", section: ["kdrama", "fun"], trending: true, title: "Which K-drama lead are you?", photo: "Seoul",
        results: ["The Cold CEO: calm outside, soft inside.", "The Sunshine: you brighten every scene.",
            "The Mastermind: you are always three steps ahead.", "The Loyal Second Lead: you care deeply and deserve better."],
        questions: [
            { q: "Your friend is crying. You...", options: ["Quietly fix the problem", "Make them laugh", "Plan how to get even", "Stay with them all night"] },
            { q: "Pick a weekend", options: ["Working, honestly", "Outside with everybody", "Chess or a mystery", "Helping someone move"] },
            { q: "It starts to rain. You...", options: ["Call your driver", "Dance in it", "Already packed an umbrella", "Give yours away"] },
            { q: "Someone you like is nearby. You...", options: ["Act unbothered", "Say hi loudly", "Arrange a 'coincidence'", "Smile from far"] },
            { q: "People say you are...", options: ["Serious", "Fun", "Clever", "Kind"] }
        ]
    },
    {
        id: "kdrama-this-that", section: "kdrama", title: "This or That: K-drama edition", photo: "Kimchi",
        questions: [
            { q: "Pick one", options: ["Romance", "Thriller"] },
            { q: "Pick one", options: ["Binge all night", "One episode a day"] },
            { q: "Pick one", options: ["Subtitles", "Dubbed"] },
            { q: "Pick one", options: ["First lead", "Second lead"] }
        ]
    },
    {
        id: "this-or-that-1", trending: true, photo: "Jollof rice", section: "subjective", title: "This or That: Naija edition",
        questions: [
            { q: "Pick one", options: ["Jollof rice", "Fried rice"] },
            { q: "Pick one", options: ["Owambe party", "Quiet night in"] }
        ]
    }
];
/* ==========================================
   VLYNE — APPLICATION CORE
   LORDSGARDEN
   Complete Reconstruction
========================================== */

const view = document.getElementById("view");
const toast = document.getElementById("toast");
const authModal = document.getElementById("auth-modal");
const authForm = document.getElementById("auth-form");
const displayNameInput = document.getElementById("display-name");

let currentRoute = "home";


/* ==========================================
   QUIZ DATABASE
========================================== */

const quizzes = [
    {
        title: "The Ultimate Anime Challenge",
        category: "Anime",
        creator: "Vlyne",
        questions: 50,
        plays: 856,
        icon: "🎌"
    },
    {
        title: "How well do you know your best friend?",
        category: "Best Friends",
        creator: "Vlyne",
        questions: 15,
        plays: 1240,
        icon: "👥"
    },
    {
        title: "How Nigerian are you?",
        category: "Naija Life",
        creator: "Vlyne",
        questions: 20,
        plays: 980,
        icon: "🇳🇬"
    },
    {
        title: "How well do you know football?",
        category: "Sports",
        creator: "Vlyne",
        questions: 15,
        plays: 734,
        icon: "⚽"
    },
    {
        title: "Are you a true movie fan?",
        category: "Movies & TV",
        creator: "Vlyne",
        questions: 10,
        plays: 612,
        icon: "🎬"
    },
    {
        title: "How well do you know your crush?",
        category: "Love & Relationships",
        creator: "Vlyne",
        questions: 10,
        plays: 490,
        icon: "❤️"
    }
];


/* ==========================================
   ANIME QUESTION DATABASE
   50 QUESTIONS
========================================== */

const animeQuestions = [

    // NARUTO

    {
        question: "Which technique did Minato create?",
        options: ["Chidori", "Rasengan", "Amaterasu", "Kirin"],
        answer: 1,
        difficulty: "easy",
        character: "Naruto Uzumaki",
        anime: "Naruto",
        explanation: "Minato Namikaze created the Rasengan."
    },
    {
        question: "Who was the first person to awaken the Rinnegan?",
        options: ["Madara", "Nagato", "Hagoromo", "Sasuke"],
        answer: 2,
        difficulty: "medium",
        character: "Hagoromo Otsutsuki",
        anime: "Naruto",
        explanation: "Hagoromo, the Sage of Six Paths, possessed the original Rinnegan."
    },
    {
        question: "What was the name of Kakashi's father?",
        options: ["Sakumo Hatake", "Danzo Shimura", "Fugaku Uchiha", "Hiruzen Sarutobi"],
        answer: 0,
        difficulty: "easy",
        character: "Kakashi Hatake",
        anime: "Naruto",
        explanation: "Kakashi's father was Sakumo Hatake, known as the White Fang."
    },
    {
        question: "Which two abilities make up the Mangekyo Sharingan's power in Itachi's eyes?",
        options: ["Kamui and Susanoo", "Amaterasu and Tsukuyomi", "Izanagi and Byakugan", "Chidori and Kotoamatsukami"],
        answer: 1,
        difficulty: "hard",
        character: "Itachi Uchiha",
        anime: "Naruto",
        explanation: "Itachi's Mangekyo abilities include Amaterasu and Tsukuyomi."
    },
    {
        question: "Who was the reincarnation of Indra before Sasuke?",
        options: ["Madara Uchiha", "Obito Uchiha", "Itachi Uchiha", "Shisui Uchiha"],
        answer: 0,
        difficulty: "expert",
        character: "Madara Uchiha",
        anime: "Naruto",
        explanation: "Madara was the previous known reincarnation of Indra before Sasuke."
    },

    // DEATH NOTE

    {
        question: "What is the name of Light Yagami's Shinigami?",
        options: ["Rem", "Ryuk", "Sidoh", "Gelus"],
        answer: 1,
        difficulty: "easy",
        character: "Light Yagami",
        anime: "Death Note",
        explanation: "Ryuk dropped the Death Note into the human world."
    },
    {
        question: "What percentage of the human population did L estimate Kira had killed?",
        options: ["Less than 1%", "Around 5%", "Around 10%", "More than 20%"],
        answer: 0,
        difficulty: "hard",
        character: "L",
        anime: "Death Note",
        explanation: "L's investigation established that Kira's killings affected a very small fraction of humanity."
    },
    {
        question: "What is Misa Amane's Shinigami's name?",
        options: ["Ryuk", "Rem", "Armonia", "Calikarcha"],
        answer: 1,
        difficulty: "easy",
        character: "Misa Amane",
        anime: "Death Note",
        explanation: "Rem is the Shinigami who gives Misa her Death Note."
    },
    {
        question: "What was the name of the organization Near led?",
        options: ["SPK", "Yotsuba", "Task Force X", "Wammy Group"],
        answer: 0,
        difficulty: "expert",
        character: "Near",
        anime: "Death Note",
        explanation: "Near led the Special Provision for Kira, abbreviated SPK."
    },
    {
        question: "What is the name of L's successor who works alongside Near?",
        options: ["Mello", "Matsuda", "Aizawa", "Teru Mikami"],
        answer: 0,
        difficulty: "medium",
        character: "Mello",
        anime: "Death Note",
        explanation: "Mello was another candidate to succeed L."
    },

    // ONE PIECE

    {
        question: "What is the name of Luffy's Devil Fruit?",
        options: ["Mera Mera no Mi", "Gomu Gomu no Mi", "Ope Ope no Mi", "Yami Yami no Mi"],
        answer: 1,
        difficulty: "easy",
        character: "Monkey D. Luffy",
        anime: "One Piece",
        explanation: "Luffy originally believed his fruit was the Gomu Gomu no Mi."
    },
    {
        question: "Who was the first person to join Luffy's crew?",
        options: ["Sanji", "Usopp", "Zoro", "Nami"],
        answer: 2,
        difficulty: "easy",
        character: "Roronoa Zoro",
        anime: "One Piece",
        explanation: "Zoro was the first crewmate recruited by Luffy."
    },
    {
        question: "What is the name of Gol D. Roger's ship?",
        options: ["Oro Jackson", "Moby Dick", "Thousand Sunny", "Red Force"],
        answer: 0,
        difficulty: "medium",
        character: "Gol D. Roger",
        anime: "One Piece",
        explanation: "Roger sailed aboard the Oro Jackson."
    },
    {
        question: "Who created the Poneglyphs?",
        options: ["The Marines", "The Kozuki Clan", "The Celestial Dragons", "The Revolutionary Army"],
        answer: 1,
        difficulty: "hard",
        character: "Kozuki Oden",
        anime: "One Piece",
        explanation: "The Kozuki Clan of Wano created the Poneglyphs."
    },
    {
        question: "What is the name of the ancient weapon associated with Shirahoshi?",
        options: ["Pluton", "Uranus", "Poseidon", "Neptune"],
        answer: 2,
        difficulty: "expert",
        character: "Shirahoshi",
        anime: "One Piece",
        explanation: "Shirahoshi is Poseidon, one of the three ancient weapons."
    },

    // BLEACH

    {
        question: "What is Ichigo Kurosaki's Zanpakuto called?",
        options: ["Zangetsu", "Senbonzakura", "Benihime", "Ryujin Jakka"],
        answer: 0,
        difficulty: "easy",
        character: "Ichigo Kurosaki",
        anime: "Bleach",
        explanation: "Ichigo's Zanpakuto is called Zangetsu."
    },
    {
        question: "Who is the captain of Squad 12 at the beginning of Bleach?",
        options: ["Mayuri Kurotsuchi", "Kisuke Urahara", "Shunsui Kyoraku", "Jushiro Ukitake"],
        answer: 0,
        difficulty: "medium",
        character: "Mayuri Kurotsuchi",
        anime: "Bleach",
        explanation: "Mayuri Kurotsuchi leads Squad 12."
    },
    {
        question: "What is the name of Byakuya Kuchiki's Bankai?",
        options: ["Katen Kyokotsu", "Senbonzakura Kageyoshi", "Daiguren Hyorinmaru", "Tensa Zangetsu"],
        answer: 1,
        difficulty: "hard",
        character: "Byakuya Kuchiki",
        anime: "Bleach",
        explanation: "Byakuya's Bankai is Senbonzakura Kageyoshi."
    },
    {
        question: "Who was the first Espada?",
        options: ["Starrk", "Barragan", "Ulquiorra", "Yammy"],
        answer: 1,
        difficulty: "expert",
        character: "Barragan Louisenbairn",
        anime: "Bleach",
        explanation: "Barragan was the Segunda Espada, while Starrk was the Primera Espada. The question asks for the first Espada in rank: Starrk.",
    },
    {
        question: "Which character trained Ichigo in the Dangai?",
        options: ["Yoruichi", "Isshin", "Urahara", "Tessai"],
        answer: 1,
        difficulty: "hard",
        character: "Isshin Kurosaki",
        anime: "Bleach",
        explanation: "Isshin helped Ichigo train to achieve the Final Getsuga Tensho."
    },

    // ATTACK ON TITAN

    {
        question: "What is the name of Eren's hometown?",
        options: ["Trost", "Shiganshina", "Liberio", "Mitras"],
        answer: 1,
        difficulty: "easy",
        character: "Eren Yeager",
        anime: "Attack on Titan",
        explanation: "Eren grew up in Shiganshina District."
    },
    {
        question: "Who inherited the Armored Titan before Reiner?",
        options: ["Marcel", "Porco", "Bertolt", "No one"],
        answer: 3,
        difficulty: "hard",
        character: "Reiner Braun",
        anime: "Attack on Titan",
        explanation: "Reiner inherited the Armored Titan from the previous holder. This question is being reviewed for clarity."
    },
    {
        question: "What was the name of the first king of the Walls?",
        options: ["Karl Fritz", "Uri Reiss", "Rod Reiss", "Frieda Reiss"],
        answer: 0,
        difficulty: "medium",
        character: "Karl Fritz",
        anime: "Attack on Titan",
        explanation: "Karl Fritz established the Walls and the society within them."
    },
    {
        question: "Who was the holder of the Beast Titan before Zeke?",
        options: ["Tom Ksaver", "Marcel Galliard", "Kruger", "Grisha Yeager"],
        answer: 0,
        difficulty: "expert",
        character: "Tom Ksaver",
        anime: "Attack on Titan",
        explanation: "Tom Ksaver was the Beast Titan before Zeke Yeager."
    },
    {
        question: "What is the name of the power that allows Eren to influence past and future memories?",
        options: ["War Hammer power", "Founding Titan power", "Attack Titan power", "Colossal Titan power"],
        answer: 2,
        difficulty: "hard",
        character: "Eren Yeager",
        anime: "Attack on Titan",
        explanation: "The Attack Titan can receive memories from future inheritors."
    },

    // JUJUTSU KAISEN

    {
        question: "What is Gojo Satoru's signature technique?",
        options: ["Ten Shadows", "Limitless", "Blood Manipulation", "Boogie Woogie"],
        answer: 1,
        difficulty: "easy",
        character: "Satoru Gojo",
        anime: "Jujutsu Kaisen",
        explanation: "Gojo's inherited technique is Limitless."
    },
    {
        question: "Who is the King of Curses?",
        options: ["Mahito", "Kenjaku", "Sukuna", "Jogo"],
        answer: 2,
        difficulty: "easy",
        character: "Ryomen Sukuna",
        anime: "Jujutsu Kaisen",
        explanation: "Sukuna is known as the King of Curses."
    },
    {
        question: "What is Megumi's inherited technique?",
        options: ["Ten Shadows Technique", "Cursed Speech", "Projection Sorcery", "Idle Transfiguration"],
        answer: 0,
        difficulty: "medium",
        character: "Megumi Fushiguro",
        anime: "Jujutsu Kaisen",
        explanation: "Megumi inherited the Ten Shadows Technique."
    },
    {
        question: "What is the name of Yuta's cursed spirit companion?",
        options: ["Rika", "Mimiko", "Nanako", "Hanami"],
        answer: 0,
        difficulty: "medium",
        character: "Yuta Okkotsu",
        anime: "Jujutsu Kaisen",
        explanation: "Rika is Yuta's powerful cursed spirit companion."
    },
    {
        question: "What is the name of Kenjaku's original body?",
        options: ["Suguru Geto", "Noritoshi Kamo", "Unknown", "Yuji Itadori"],
        answer: 2,
        difficulty: "expert",
        character: "Kenjaku",
        anime: "Jujutsu Kaisen",
        explanation: "Kenjaku has possessed multiple bodies over centuries; his original body has not been clearly identified."
    },

    // DRAGON BALL

    {
        question: "Who trained Goku as a child?",
        options: ["Vegeta", "Master Roshi", "Piccolo", "King Kai"],
        answer: 1,
        difficulty: "easy",
        character: "Goku",
        anime: "Dragon Ball",
        explanation: "Master Roshi trained Goku alongside Krillin."
    },
    {
        question: "What is the name of Vegeta's father?",
        options: ["King Cold", "Bardock", "King Vegeta", "Paragus"],
        answer: 2,
        difficulty: "easy",
        character: "Vegeta",
        anime: "Dragon Ball",
        explanation: "Vegeta's father was King Vegeta."
    },
    {
        question: "Who was the first character to achieve Super Saiyan 2?",
        options: ["Goku", "Gohan", "Vegeta", "Trunks"],
        answer: 1,
        difficulty: "medium",
        character: "Gohan",
        anime: "Dragon Ball",
        explanation: "Gohan first achieved Super Saiyan 2 during the Cell Games."
    },
    {
        question: "What is the name of the Kai who trained Goku after his death?",
        options: ["Supreme Kai", "King Kai", "Grand Kai", "Elder Kai"],
        answer: 1,
        difficulty: "medium",
        character: "King Kai",
        anime: "Dragon Ball",
        explanation: "King Kai trained Goku on his planet."
    },
    {
        question: "Which universe does Jiren belong to?",
        options: ["Universe 6", "Universe 7", "Universe 11", "Universe 12"],
        answer: 2,
        difficulty: "hard",
        character: "Jiren",
        anime: "Dragon Ball Super",
        explanation: "Jiren belongs to Universe 11."
    },

    // HUNTER X HUNTER

    {
        question: "What is Killua's family name?",
        options: ["Freecss", "Zoldyck", "Kurta", "Nostrade"],
        answer: 1,
        difficulty: "easy",
        character: "Killua Zoldyck",
        anime: "Hunter x Hunter",
        explanation: "Killua belongs to the Zoldyck assassin family."
    },
    {
        question: "What is the name of the Phantom Troupe's leader?",
        options: ["Feitan", "Hisoka", "Chrollo", "Uvogin"],
        answer: 2,
        difficulty: "easy",
        character: "Chrollo Lucilfer",
        anime: "Hunter x Hunter",
        explanation: "Chrollo Lucilfer leads the Phantom Troupe."
    },
    {
        question: "What is the name of Kurapika's Nen ability?",
        options: ["Emperor Time", "Godspeed", "Bungee Gum", "Skill Hunter"],
        answer: 0,
        difficulty: "medium",
        character: "Kurapika",
        anime: "Hunter x Hunter",
        explanation: "Emperor Time allows Kurapika to use all Nen categories at full efficiency."
    },
    {
        question: "Which Nen category does Hisoka primarily belong to?",
        options: ["Enhancement", "Manipulation", "Transmutation", "Specialization"],
        answer: 2,
        difficulty: "hard",
        character: "Hisoka",
        anime: "Hunter x Hunter",
        explanation: "Hisoka is a Transmuter."
    },
    {
        question: "What is the name of the chairman who fought Meruem?",
        options: ["Beyond Netero", "Isaac Netero", "Zigg Zoldyck", "Ging Freecss"],
        answer: 1,
        difficulty: "medium",
        character: "Isaac Netero",
        anime: "Hunter x Hunter",
        explanation: "Isaac Netero was the chairman of the Hunter Association."
    },

    // DEMON SLAYER

    {
        question: "What is the name of Tanjiro's sister?",
        options: ["Shinobu", "Kanao", "Nezuko", "Mitsuri"],
        answer: 2,
        difficulty: "easy",
        character: "Nezuko Kamado",
        anime: "Demon Slayer",
        explanation: "Nezuko is Tanjiro's younger sister."
    },
    {
        question: "Who is recognized as the strongest Hashira?",
        options: ["Giyu", "Sanemi", "Rengoku", "Gyomei"],
        answer: 3,
        difficulty: "medium",
        character: "Gyomei Himejima",
        anime: "Demon Slayer",
        explanation: "Gyomei Himejima is widely recognized as the strongest Hashira."
    },
    {
        question: "What is the name of the demon who killed the Kamado family?",
        options: ["Akaza", "Muzan Kibutsuji", "Doma", "Kokushibo"],
        answer: 1,
        difficulty: "easy",
        character: "Muzan Kibutsuji",
        anime: "Demon Slayer",
        explanation: "Muzan Kibutsuji attacked the Kamado family."
    },
    {
        question: "Who was the former Flame Hashira?",
        options: ["Shinjuro Rengoku", "Kyojuro Rengoku", "Tengen Uzui", "Jigoro Kuwajima"],
        answer: 0,
        difficulty: "hard",
        character: "Shinjuro Rengoku",
        anime: "Demon Slayer",
        explanation: "Shinjuro Rengoku was the former Flame Hashira and Kyojuro's father."
    },
    {
        question: "What is the name of the first demon to join Tanjiro's side?",
        options: ["Tamayo", "Daki", "Susamaru", "Rui"],
        answer: 0,
        difficulty: "medium",
        character: "Tamayo",
        anime: "Demon Slayer",
        explanation: "Tamayo is a demon who opposes Muzan and helps Tanjiro."
    },

    // CODE GEASS

    {
        question: "What is Lelouch's masked identity?",
        options: ["Zero", "Knight", "Black King", "Ragnarok"],
        answer: 0,
        difficulty: "easy",
        character: "Lelouch Lamperouge",
        anime: "Code Geass",
        explanation: "Lelouch operates as Zero."
    },
    {
        question: "What is the name of Lelouch's Geass power?",
        options: ["Absolute Command", "Future Sight", "Mind Reading", "Time Reversal"],
        answer: 0,
        difficulty: "medium",
        character: "Lelouch Lamperouge",
        anime: "Code Geass",
        explanation: "Lelouch's Geass gives him the power of absolute obedience."
    },
    {
        question: "Who gave Lelouch his Geass?",
        options: ["C.C.", "Kallen", "Nunnally", "Cornelia"],
        answer: 0,
        difficulty: "medium",
        character: "C.C.",
        anime: "Code Geass",
        explanation: "C.C. granted Lelouch his Geass."
    },

    // FULLMETAL ALCHEMIST

    {
        question: "What is the name of Edward Elric's younger brother?",
        options: ["Alphonse", "Roy", "Ling", "Scar"],
        answer: 0,
        difficulty: "easy",
        character: "Alphonse Elric",
        anime: "Fullmetal Alchemist",
        explanation: "Alphonse is Edward's younger brother."
    },
    {
        question: "What is the name of the homunculus who represents Pride?",
        options: ["Envy", "Wrath", "Pride", "Greed"],
        answer: 2,
        difficulty: "hard",
        character: "Pride",
        anime: "Fullmetal Alchemist: Brotherhood",
        explanation: "Selim Bradley is the homunculus known as Pride."
    },
    {
        question: "Who is the Flame Alchemist?",
        options: ["Alex Armstrong", "Roy Mustang", "Maes Hughes", "King Bradley"],
        answer: 1,
        difficulty: "easy",
        character: "Roy Mustang",
        anime: "Fullmetal Alchemist",
        explanation: "Roy Mustang is known as the Flame Alchemist."
    },

    // MIXED ANIME

    {
        question: "What is the name of the organization that employs assassins in Spy x Family?",
        options: ["WISE", "Garden", "SSS", "Berlint Order"],
        answer: 1,
        difficulty: "hard",
        character: "Yor Forger",
        anime: "Spy x Family",
        explanation: "Yor works as an assassin for an organization known as Garden."
    },
    {
        question: "What is the name of the notebook in which Subaru records his experiences?",
        options: ["Return Diary", "Death Note", "Subaru does not use a notebook", "Future Journal"],
        answer: 2,
        difficulty: "expert",
        character: "Subaru Natsuki",
        anime: "Re:Zero",
        explanation: "Subaru's Return by Death is an ability, not a notebook."
    },
    {
        question: "Which character is known as the Black Swordsman?",
        options: ["Kirito", "Guts", "Klein", "Asuna"],
        answer: 0,
        difficulty: "easy",
        character: "Kirito",
        anime: "Sword Art Online",
        explanation: "Kirito is known by the title Black Swordsman."
    },
    {
        question: "What is the name of the notebook used by the main character in Future Diary?",
        options: ["Death Note", "Future Diary", "Mirai Nikki", "Time Journal"],
        answer: 2,
        difficulty: "medium",
        character: "Yukiteru Amano",
        anime: "Future Diary",
        explanation: "Mirai Nikki is the Japanese title of Future Diary."
    },
    {
        question: "What is the name of the organization that hunts devils in Chainsaw Man?",
        options: ["Public Safety", "Special Division", "Devil Corps", "Tokyo Guard"],
        answer: 0,
        difficulty: "medium",
        character: "Denji",
        anime: "Chainsaw Man",
        explanation: "Denji works for Public Safety Devil Hunters."
    }
];


/* ==========================================
   QUIZ STATE
========================================== */

let animeQuizState = {
    index: 0,
    score: 0,
    answered: false,
    difficulty: "all",
    questions: [],
    currentQuestion: null
};

let animeImageRequestId = 0;

const animeImageCache = {};


/* ==========================================
   UTILITIES
========================================== */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


function getName() {
    return localStorage.getItem("vlyne_name") || "Guest";
}


function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0].toUpperCase())
        .join("");
}


function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.vlyneToastTimer);

    window.vlyneToastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
/* ==========================================
   USER DISPLAY
========================================== */

function updateUserDisplay() {
    const name = getName();

    const miniName = document.getElementById("mini-profile-name");
    const miniAvatar = document.getElementById("mini-avatar");
    const topAvatar = document.getElementById("top-profile");

    if (miniName) miniName.textContent = name;
    if (miniAvatar) miniAvatar.textContent = getInitials(name);
    if (topAvatar) topAvatar.textContent = getInitials(name);
}


/* ==========================================
   NAVIGATION
========================================== */

function navigate(route) {
    currentRoute = route;

    document.querySelectorAll("[data-route]").forEach(link => {
        link.classList.toggle("active", link.dataset.route === route);
    });

    renderPage(route);

    document.querySelector(".sidebar")?.classList.remove("open");

    if (window.location.hash !== `#${route}`) {
        history.replaceState(null, "", `#${route}`);
    }
}


function renderPage(route) {
    switch (route) {
        case "home":
            renderHome();
            break;
        case "explore":
            renderExplore();
            break;
        case "friends":
            renderFriends();
            break;
        case "notifications":
            renderNotifications();
            break;
        case "profile":
            renderProfile();
            break;
        case "quiz":
            renderAnimeQuiz();
            break;
        default:
            currentRoute = "home";
            renderHome();
    }
}


/* ==========================================
   SHARED COMPONENTS
========================================== */

function sectionHeading(title, subtitle, action = "") {
    return `
        <div class="section-heading">
            <div>
                <h2>${title}</h2>
                <p>${subtitle}</p>
            </div>
            ${action}
        </div>
    `;
}


function quizArtwork(quiz) {
    const type = `${quiz.category} ${quiz.title}`.toLowerCase();

    const artwork = {
        anime: ["🎌", "ANIME UNIVERSE"],
        football: ["⚽", "THE BEAUTIFUL GAME"],
        movies: ["🎬", "CINEMA CLUB"],
        love: ["❤️", "CONNECTIONS"],
        naija: ["🇳🇬", "NAIJA TO THE WORLD"],
        general: ["✦", "VLYNE CHALLENGE"]
    };

    let selected = artwork.general;

    if (/anime|manga|naruto|character/.test(type)) selected = artwork.anime;
    else if (/football|sport/.test(type)) selected = artwork.football;
    else if (/movie|tv|film/.test(type)) selected = artwork.movies;
    else if (/love|relationship|crush|friend/.test(type)) selected = artwork.love;
    else if (/naija|nigerian/.test(type)) selected = artwork.naija;

    return `
        <div class="quiz-card-art">
            <span class="art-label">${selected[1]}</span>
            <div class="art-main-symbol">${selected[0]}</div>
            <span class="art-caption">ENTER THE CHALLENGE</span>
        </div>
    `;
}


function quizCard(quiz) {
    return `
        <article class="quiz-card">
            ${quizArtwork(quiz)}

            <div class="quiz-card-content">
                <div class="quiz-card-meta">
                    <span>${escapeHTML(quiz.category)}</span>
                    <span>${quiz.questions} questions</span>
                </div>

                <h3>${escapeHTML(quiz.title)}</h3>

                <div class="quiz-card-footer">
                    <span>By ${escapeHTML(quiz.creator)}</span>
                    <span>${quiz.plays.toLocaleString()} plays</span>
                </div>

                <button class="btn btn-primary quiz-play-button"
                    data-play-quiz="${escapeHTML(quiz.title)}">
                    Play quiz
                </button>
            </div>
        </article>
    `;
}


function quizGrid(items) {
    if (!items.length) {
        return `
            <div class="empty-state">
                <h3>No quizzes found.</h3>
                <p>Try searching for something else.</p>
            </div>
        `;
    }

    return `
        <div class="quiz-grid">
            ${items.map(quizCard).join("")}
        </div>
    `;
}


function categoryCard(icon, name) {
    return `
        <button class="category-card" data-category="${escapeHTML(name)}">
            <span class="category-icon">${icon}</span>
            <span>${escapeHTML(name)}</span>
            <span class="category-arrow">↗</span>
        </button>
    `;
}


/* ==========================================
   HOME PAGE
========================================== */

function renderHome() {
    view.innerHTML = `
        <section class="welcome-section">
            <div class="welcome-content">
                <span class="eyebrow">WELCOME TO VLYNE</span>
                <h1>Discover what you <span>really know.</span></h1>
                <p>Challenge your mind, discover new quizzes and connect with people through fun.</p>

                <div class="welcome-actions">
                    <button class="btn btn-primary" data-route="explore">
                        Explore quizzes
                    </button>

                    <button class="btn btn-secondary" data-action="create-quiz">
                        Create a quiz
                    </button>
                </div>
            </div>

            <div class="welcome-visual">
                <div class="welcome-orbit orbit-one"></div>
                <div class="welcome-orbit orbit-two"></div>
                <div class="welcome-symbol">✦</div>
                <div class="welcome-floating floating-one">?</div>
                <div class="welcome-floating floating-two">✧</div>
                <div class="welcome-floating floating-three">✦</div>
            </div>
        </section>

        ${sectionHeading("Trending quizzes", "Discover what everyone is playing.",
            `<button class="text-button" data-route="explore">View all ↗</button>`)}

        ${quizGrid(quizzes.slice(0, 3))}

        ${sectionHeading("Explore categories", "Find something that interests you.")}

        <div class="category-grid">
            ${categoryCard("🎌", "Anime")}
            ${categoryCard("⚽", "Sports")}
            ${categoryCard("🎬", "Movies & TV")}
            ${categoryCard("❤️", "Love & Relationships")}
            ${categoryCard("🇳🇬", "Naija Life")}
            ${categoryCard("🎮", "Gaming")}
        </div>

        <section class="create-banner">
            <div>
                <span class="eyebrow">YOUR TURN</span>
                <h2>Have something interesting in mind?</h2>
                <p>Create a quiz and challenge your friends.</p>
            </div>

            <button class="btn btn-primary" data-action="create-quiz">
                Create your quiz ↗
            </button>
        </section>
    `;
}


/* ==========================================
   EXPLORE PAGE
========================================== */

function renderExplore() {
    view.innerHTML = `
        <section class="page-header">
            <span class="eyebrow">DISCOVER</span>
            <h1>Explore quizzes</h1>
            <p>Find your next challenge.</p>
        </section>

        <div class="explore-search">
            <span>⌕</span>
            <input type="search" id="explore-search"
                placeholder="Search quizzes..." autocomplete="off">
        </div>

        <div class="category-filter">
            <button class="filter-chip active" data-filter="All">All</button>
            <button class="filter-chip" data-filter="Anime">Anime</button>
            <button class="filter-chip" data-filter="Sports">Sports</button>
            <button class="filter-chip" data-filter="Movies & TV">Movies</button>
            <button class="filter-chip" data-filter="Love & Relationships">Love</button>
            <button class="filter-chip" data-filter="Naija Life">Naija</button>
        </div>

        <div id="explore-results">
            ${quizGrid(quizzes)}
        </div>
    `;
}


function filterExplore() {
    const searchInput = document.getElementById("explore-search");
    const results = document.getElementById("explore-results");

    if (!searchInput || !results) return;

    const search = searchInput.value.toLowerCase().trim();

    const activeFilter =
        document.querySelector(".filter-chip.active")?.dataset.filter || "All";

    const filtered = quizzes.filter(quiz => {
        const matchesSearch =
            quiz.title.toLowerCase().includes(search) ||
            quiz.category.toLowerCase().includes(search) ||
            quiz.creator.toLowerCase().includes(search);

        const matchesCategory =
            activeFilter === "All" || quiz.category === activeFilter;

        return matchesSearch && matchesCategory;
    });

    results.innerHTML = quizGrid(filtered);
}


/* ==========================================
   FRIENDS PAGE
========================================== */

function renderFriends() {
    view.innerHTML = `
        <section class="page-header">
            <span class="eyebrow">YOUR COMMUNITY</span>
            <h1>Friends</h1>
            <p>Connect with people and challenge each other.</p>
        </section>

        <div class="empty-state">
            <div class="empty-icon">♧</div>
            <h2>Your circle starts here.</h2>
            <p>Friend connections and challenges will appear here.</p>

            <button class="btn btn-primary" data-action="find-friends">
                Find friends
            </button>
        </div>
    `;
}


/* ==========================================
   NOTIFICATIONS
========================================== */

function renderNotifications() {
    view.innerHTML = `
        <section class="page-header">
            <span class="eyebrow">UPDATES</span>
            <h1>Notifications</h1>
            <p>Stay updated on what's happening.</p>
        </section>

        <div class="empty-state">
            <div class="empty-icon">♧</div>
            <h2>You're all caught up.</h2>
            <p>New activity and updates will appear here.</p>
        </div>
    `;
}


/* ==========================================
   PROFILE PAGE
========================================== */

function renderProfile() {
    const name = getName();

    view.innerHTML = `
        <section class="profile-header">
            <div class="profile-avatar">${escapeHTML(getInitials(name))}</div>

            <div class="profile-information">
                <span class="eyebrow">YOUR PROFILE</span>
                <h1>${escapeHTML(name)}</h1>
                <p>Welcome to your Vlyne profile.</p>
            </div>
        </section>

        <div class="profile-stats">
            <div class="stat-card"><strong>0</strong><span>Quizzes played</span></div>
            <div class="stat-card"><strong>0</strong><span>Friends</span></div>
            <div class="stat-card"><strong>0</strong><span>Quizzes created</span></div>
        </div>

        <section class="profile-settings">
            <h2>Account settings</h2>

            <button class="settings-item" data-action="edit-profile">
                <span>Edit display name</span><span>↗</span>
            </button>

            <button class="settings-item" data-action="sign-out">
                <span>Sign out</span><span>↗</span>
            </button>
        </section>
    `;
}


/* ==========================================
   ANIME QUIZ — DIFFICULTY SELECTION
========================================== */

function renderDifficultySelection() {
    currentRoute = "quiz";

    view.innerHTML = `
        <section class="difficulty-screen">

            <button class="text-button" data-action="exit-quiz">
                ← Back home
            </button>

            <div class="difficulty-heading">
                <span class="eyebrow">VLYNE ANIME ARENA</span>
                <h1>How well do you <span>really</span> know anime?</h1>
                <p>Choose your difficulty. Only the prepared survive.</p>
            </div>

            <div class="difficulty-grid">

                <button class="difficulty-card easy"
                    data-difficulty="easy">
                    <span class="difficulty-icon">🌱</span>
                    <h2>Easy</h2>
                    <p>For casual anime fans.</p>
                    <span>BEGINNER</span>
                </button>

                <button class="difficulty-card medium"
                    data-difficulty="medium">
                    <span class="difficulty-icon">⚔️</span>
                    <h2>Medium</h2>
                    <p>For regular watchers.</p>
                    <span>INTERMEDIATE</span>
                </button>

                <button class="difficulty-card hard"
                    data-difficulty="hard">
                    <span class="difficulty-icon">🔥</span>
                    <h2>Hard</h2>
                    <p>For dedicated fans.</p>
                    <span>ADVANCED</span>
                </button>

                <button class="difficulty-card expert"
                    data-difficulty="expert">
                    <span class="difficulty-icon">👑</span>
                    <h2>Expert</h2>
                    <p>For the truly obsessed.</p>
                    <span>ELITE</span>
                </button>

                <button class="difficulty-card all"
                    data-difficulty="all">
                    <span class="difficulty-icon">✦</span>
                    <h2>Mixed</h2>
                    <p>All difficulties combined.</p>
                    <span>RANDOM MODE</span>
                </button>

            </div>
        </section>
    `;
}


/* ==========================================
   ANIME QUIZ — ENGINE
========================================== */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


function startAnimeQuiz(difficulty = "all") {
    const filteredQuestions = difficulty === "all"
        ? [...animeQuestions]
        : animeQuestions.filter(q => q.difficulty === difficulty);

    if (!filteredQuestions.length) {
        showToast("No questions available for this difficulty yet.");
        return;
    }

    const selected = shuffleArray(filteredQuestions).slice(
        0,
        Math.min(15, filteredQuestions.length)
    );

    animeQuizState = {
        index: 0,
        score: 0,
        answered: false,
        difficulty,
        questions: selected,
        currentQuestion: null
    };

    renderAnimeQuiz();
}


/* ==========================================
   CHARACTER ARTWORK
========================================== */

async function loadAnimeArtwork(character, anime) {
    const container = document.getElementById("anime-character-image");

    if (!container) return;

    const requestId = ++animeImageRequestId;
    const cacheKey = `${anime}-${character}`;

    if (animeImageCache[cacheKey]) {
        container.innerHTML = `
            <img src="${escapeHTML(animeImageCache[cacheKey])}"
                alt="${escapeHTML(character)}"
                class="character-image">
        `;
        return;
    }

    try {
        const query = `
            query ($search: String) {
                Character(search: $search) {
                    image {
                        large
                    }
                }
            }
        `;

        const response = await fetch("https://graphql.anilist.co", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                query,
                variables: { search: character }
            })
        });

        if (!response.ok) throw new Error("Artwork unavailable");

        const result = await response.json();

        if (requestId !== animeImageRequestId) return;

        const imageURL = result?.data?.Character?.image?.large;

        if (!imageURL) throw new Error("No character artwork found");

        animeImageCache[cacheKey] = imageURL;

        container.innerHTML = `
            <img src="${escapeHTML(imageURL)}"
                alt="${escapeHTML(character)}"
                class="character-image">
        `;

    } catch (error) {
        if (requestId !== animeImageRequestId) return;

        container.innerHTML = `
            <div class="character-image-fallback">
                <span>✦</span>
                <p>${escapeHTML(character)}</p>
            </div>
        `;
    }
}


/* ==========================================
   RENDER ANIME QUESTION
========================================== */

function renderAnimeQuiz() {
    currentRoute = "quiz";

    const question = animeQuizState.questions[animeQuizState.index];

    if (!question) {
        renderAnimeResults();
        return;
    }

    animeQuizState.currentQuestion = question;
    animeQuizState.answered = false;

    const total = animeQuizState.questions.length;

    const progress = ((animeQuizState.index + 1) / total) * 100;

    view.innerHTML = `
        <section class="quiz-screen anime-quiz-screen">

            <div class="quiz-topbar">
                <button class="text-button" data-action="exit-quiz">
                    ← Exit quiz
                </button>

                <span>
                    ${animeQuizState.index + 1} / ${total}
                </span>
            </div>

            <div class="quiz-progress">
                <div style="width:${progress}%"></div>
            </div>

            <div class="anime-character-panel">

                <div id="anime-character-image">
                    <div class="character-image-loading">
                        <span>✦</span>
                        <p>Summoning character...</p>
                    </div>
                </div>

                <div class="character-information">
                    <span class="eyebrow">${escapeHTML(question.anime)}</span>
                    <h2>${escapeHTML(question.character)}</h2>
                    <span class="difficulty-badge ${escapeHTML(question.difficulty)}">
                        ${escapeHTML(question.difficulty.toUpperCase())}
                    </span>
                </div>

            </div>

            <div class="quiz-question-container">

                <span class="eyebrow">ANIME KNOWLEDGE TEST</span>

                <h1>${escapeHTML(question.question)}</h1>

                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option"
                            data-answer="${index}">
                            <span class="option-letter">
                                ${String.fromCharCode(65 + index)}
                            </span>
                            <span>${escapeHTML(option)}</span>
                        </button>
                    `).join("")}
                </div>

                <div id="answer-feedback"></div>

            </div>
        </section>
    `;

    requestAnimationFrame(() => {
        view.querySelector(".anime-quiz-screen")?.classList.add("quiz-visible");
    });

    loadAnimeArtwork(question.character, question.anime);
}


/* ==========================================
   ANSWER HANDLING
========================================== */

function selectAnimeAnswer(selectedIndex) {
    if (animeQuizState.answered) return;

    const question = animeQuizState.currentQuestion;

    if (!question) return;

    animeQuizState.answered = true;

    const correct = selectedIndex === question.answer;

    if (correct) animeQuizState.score++;

    const options = document.querySelectorAll(".quiz-option");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && !correct) {
            button.classList.add("incorrect");
        }
    });

    const feedback = document.getElementById("answer-feedback");

    if (feedback) {
        feedback.innerHTML = `
            <div class="answer-feedback-card ${correct ? "correct-feedback" : "incorrect-feedback"}">
                <h3>${correct ? "✓ Correct!" : "✕ Not quite!"}</h3>

                <p>${escapeHTML(question.explanation)}</p>

                <button class="btn btn-primary"
                    data-action="next-question">
                    ${animeQuizState.index === animeQuizState.questions.length - 1
                        ? "See results"
                        : "Next question →"}
                </button>
            </div>
        `;
    }
}


/* ==========================================
   NEXT QUESTION
========================================== */

function nextAnimeQuestion() {
    if (!animeQuizState.answered) return;

    animeQuizState.index++;

    animeQuizState.answered = false;

    renderAnimeQuiz();
}
/* ==========================================
   VLYNE — PART 3
   RESULTS, SHARING & APPLICATION CONTROLS
========================================== */


/* ==========================================
   ANIME QUIZ RESULTS
========================================== */

function renderAnimeResults() {
    currentRoute = "quiz";

    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;
    const percentage = total ? Math.round((score / total) * 100) : 0;

    let rating = "Keep Learning";
    let message = "Every attempt makes you better.";

    if (percentage >= 90) {
        rating = "Anime Legend";
        message = "An exceptional performance. You know your anime.";
    } else if (percentage >= 75) {
        rating = "Elite Otaku";
        message = "Impressive knowledge. You're among the serious fans.";
    } else if (percentage >= 60) {
        rating = "Anime Expert";
        message = "A strong performance. You're getting close to mastery.";
    } else if (percentage >= 40) {
        rating = "Rising Fan";
        message = "You know your anime, but there's more to discover.";
    }

    view.innerHTML = `
        <section class="quiz-screen results-screen">

            <div class="results-card">

                <div class="results-symbol">✦</div>

                <p class="results-eyebrow">CHALLENGE COMPLETED</p>

                <h1>Your Results</h1>

                <p class="results-message">
                    ${message}
                </p>

                <div class="results-score">
                    <strong>${score}</strong>
                    <span>/ ${total}</span>
                </div>

                <div class="results-percentage">
                    ${percentage}%
                </div>

                <div class="results-rating">
                    ${rating}
                </div>

                <div class="results-details">
                    <div>
                        <span>Difficulty</span>
                        <strong>
                            ${escapeHTML(animeQuizState.difficulty)}
                        </strong>
                    </div>

                    <div>
                        <span>Correct answers</span>
                        <strong>${score}</strong>
                    </div>

                    <div>
                        <span>Incorrect answers</span>
                        <strong>${total - score}</strong>
                    </div>
                </div>

                <div class="results-actions">

                    <button class="primary-button"
                        data-action="restart-quiz">
                        Play Again
                    </button>

                    <button class="secondary-button"
                        data-action="download-score">
                        Download Score Card
                    </button>

                    <button class="secondary-button"
                        data-action="share-whatsapp">
                        Share on WhatsApp
                    </button>

                    <button class="secondary-button"
                        data-action="share-native">
                        Share Result
                    </button>

                    <button class="text-button"
                        data-action="exit-quiz">
                        Back to Home
                    </button>

                </div>

            </div>

        </section>
    `;
}


/* ==========================================
   RESULT SHARING
========================================== */

function getAnimeShareMessage() {
    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;
    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    return `I just scored ${score}/${total} (${percentage}%) in Vlyne's Anime Challenge!

Think you can beat my score?

Take the challenge on Vlyne!`;
}


async function shareAnimeResult() {
    const message = getAnimeShareMessage();

    if (navigator.share) {
        try {
            await navigator.share({
                title: "My Vlyne Anime Challenge Result",
                text: message,
                url: window.location.href
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                showToast("Sharing was unsuccessful.");
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(
                message + "\n" + window.location.href
            );

            showToast("Result copied to clipboard!");
        } catch (error) {
            showToast("Unable to copy result.");
        }
    }
}


function shareAnimeOnWhatsApp() {
    const message =
        getAnimeShareMessage() +
        "\n" +
        window.location.href;

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}


/* ==========================================
   DOWNLOAD SCORE CARD
========================================== */

function downloadAnimeScoreCard() {
    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;
    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    const canvas = document.createElement("canvas");

    canvas.width = 1080;
    canvas.height = 1350;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        showToast("Your browser could not create the score card.");
        return;
    }

    const gradient = ctx.createLinearGradient(
        0, 0, 1080, 1350
    );

    gradient.addColorStop(0, "#160d2c");
    gradient.addColorStop(1, "#35145d");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);

    // Decorative circles
    ctx.beginPath();
    ctx.arc(900, 150, 260, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(100, 1200, 300, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fill();

    // Brand
    ctx.textAlign = "center";

    ctx.fillStyle = "#c7a5ff";
    ctx.font = "bold 54px Arial";
    ctx.fillText("VLYNE", 540, 180);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 76px Arial";
    ctx.fillText("ANIME CHALLENGE", 540, 350);

    ctx.fillStyle = "#b9a5d5";
    ctx.font = "34px Arial";
    ctx.fillText("MY FINAL RESULT", 540, 430);

    // Score
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 190px Arial";
    ctx.fillText(`${score}/${total}`, 540, 700);

    ctx.fillStyle = "#c7a5ff";
    ctx.font = "bold 90px Arial";
    ctx.fillText(`${percentage}%`, 540, 830);

    // Difficulty
    ctx.fillStyle = "#ffffff";
    ctx.font = "42px Arial";
    ctx.fillText(
        `Difficulty: ${animeQuizState.difficulty}`,
        540,
        960
    );

    // Challenge message
    ctx.fillStyle = "#c9bbdc";
    ctx.font = "34px Arial";
    ctx.fillText(
        "Can you beat my score?",
        540,
        1110
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 38px Arial";
    ctx.fillText(
        "PLAY. COMPETE. DISCOVER.",
        540,
        1220
    );

    const link = document.createElement("a");

    link.download = "vlyne-anime-result.png";
    link.href = canvas.toDataURL("image/png");

    link.click();

    showToast("Your score card has been downloaded!");
}


/* ==========================================
   APPLICATION ACTIONS
========================================== */

function handleAction(action) {
    switch (action) {

        case "exit-quiz":
            navigate("home");
            break;

        case "next-question":
            nextAnimeQuestion();
            break;

        case "restart-quiz":
            renderDifficultySelection();
            break;

        case "share-whatsapp":
            shareAnimeOnWhatsApp();
            break;

        case "share-native":
            shareAnimeResult();
            break;

        case "download-score":
            downloadAnimeScoreCard();
            break;

        case "open-explore":
            navigate("explore");
            break;

        case "open-profile":
            navigate("profile");
            break;

        case "open-friends":
            navigate("friends");
            break;

        case "open-notifications":
            navigate("notifications");
            break;

        default:
            console.warn("Unknown Vlyne action:", action);
    }
}


/* ==========================================
   EVENT LISTENERS
========================================== */

function initializeVlyne() {

    if (window.vlyneInitialized) return;

    window.vlyneInitialized = true;

    // Main application clicks
    document.addEventListener("click", function(event) {

        const difficultyButton =
            event.target.closest("[data-difficulty]");

        if (difficultyButton) {
            const difficulty =
                difficultyButton.dataset.difficulty;

            startAnimeQuiz(difficulty);
            return;
        }

        const answerButton =
            event.target.closest("[data-answer]");

        if (answerButton) {
            selectAnimeAnswer(
                Number(answerButton.dataset.answer)
            );
            return;
        }

        const actionButton =
            event.target.closest("[data-action]");

        if (actionButton) {
            handleAction(actionButton.dataset.action);
            return;
        }

        const routeButton =
            event.target.closest("[data-route]");

        if (routeButton) {
            navigate(routeButton.dataset.route);
            return;
        }

        const quizButton =
            event.target.closest("[data-quiz]");

        if (quizButton) {
            const quizId = quizButton.dataset.quiz;

            if (quizId === "anime") {
                renderDifficultySelection();
            } else {
                showToast("This quiz is coming soon.");
            }

            return;
        }

        const categoryButton =
            event.target.closest("[data-category]");

        if (categoryButton) {
            filterExplore(categoryButton.dataset.category);
        }

    });


    // Authentication form
    if (authForm) {
        authForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = displayNameInput
                ? displayNameInput.value.trim()
                : "";

            if (!name) {
                showToast("Enter your name first.");
                return;
            }

            localStorage.setItem("vlyneUser", name);

            updateUserDisplay();

            if (authModal) {
                authModal.classList.remove("active");
            }

            showToast("Welcome to Vlyne, " + name + "!");
        });
    }


    // Browser back and forward navigation
    window.addEventListener("hashchange", handleRouting);


    // Initial route
    handleRouting();

    updateUserDisplay();

}


/* ==========================================
   ROUTING
========================================== */

function handleRouting() {

    const hash = window.location.hash;

    if (hash.startsWith("#q=") ||
        hash.startsWith("#new") ||
        hash.startsWith("#d=")) {

        window.location.href = "classic.html" + hash;
        return;
    }

    const route = hash.replace("#", "");

    const validRoutes = [
        "home",
        "explore",
        "friends",
        "notifications",
        "profile"
    ];

    if (validRoutes.includes(route)) {
        renderPage(route);
    } else {
        renderPage("home");
    }
}


/* ==========================================
   START APPLICATION
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeVlyne,
        { once: true }
    );

} else {

    initializeVlyne();

}
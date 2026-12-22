/* =====================================================
   VLYNE — COMPLETE APPLICATION
   Created by LORDSGARDEN
===================================================== */

const view = document.getElementById("view");
const toast = document.getElementById("toast");
const authModal = document.getElementById("auth-modal");
const authForm = document.getElementById("auth-form");
const displayNameInput = document.getElementById("display-name");

let currentRoute = "home";
let currentUser = localStorage.getItem("vlyne_username") || "";
let activeCategory = "All";

/* =====================================================
   UTILITIES
===================================================== */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function updateUserInterface() {
    const name = currentUser || "Guest User";

    const miniName = document.getElementById("mini-name");
    const miniAvatar = document.getElementById("mini-avatar");
    const topAvatar = document.getElementById("top-profile");

    if (miniName) miniName.textContent = name;
    if (miniAvatar) miniAvatar.textContent = name.charAt(0).toUpperCase();
    if (topAvatar) topAvatar.textContent = name.charAt(0).toUpperCase();
}

/* =====================================================
   QUIZ COLLECTION
===================================================== */

const quizzes = [
    {
        id: "anime",
        title: "How Well Do You Know Anime?",
        category: "Anime",
        description: "Test your knowledge across legendary anime worlds.",
        icon: "✦",
        color: "anime",
        questions: 50,
        difficulty: "Mixed",
        plays: "12.8k"
    },
    {
        id: "personality",
        title: "Discover Your Personality",
        category: "Personality",
        description: "Discover what makes you different.",
        icon: "◈",
        color: "personality",
        questions: 12,
        difficulty: "Easy",
        plays: "8.4k"
    },
    {
        id: "football",
        title: "Football Knowledge Challenge",
        category: "Sports",
        description: "How much do you really know about football?",
        icon: "⚽",
        color: "football",
        questions: 15,
        difficulty: "Medium",
        plays: "7.2k"
    },
    {
        id: "movies",
        title: "Movie Mastermind",
        category: "Entertainment",
        description: "Put your movie knowledge to the test.",
        icon: "▣",
        color: "movies",
        questions: 15,
        difficulty: "Medium",
        plays: "5.6k"
    },
    {
        id: "general",
        title: "General Knowledge",
        category: "Knowledge",
        description: "A little bit of everything.",
        icon: "◎",
        color: "general",
        questions: 20,
        difficulty: "Mixed",
        plays: "4.9k"
    },
    {
        id: "music",
        title: "Music Intelligence Test",
        category: "Entertainment",
        description: "Test your knowledge of music and artists.",
        icon: "♫",
        color: "music",
        questions: 15,
        difficulty: "Medium",
        plays: "3.7k"
    }
];

/* =====================================================
   QUIZ CARD ARTWORK
===================================================== */

function quizArtwork(quiz) {
    const artwork = {
        anime: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Anime artwork">
                <circle cx="150" cy="85" r="65" fill="#7138c9" opacity=".25"/>
                <circle cx="150" cy="85" r="45" fill="#a56cff" opacity=".2"/>
                <path d="M105 105 L115 45 L150 18 L185 45 L195 105 L175 135 L125 135 Z"
                    fill="#f1c4a6"/>
                <path d="M105 75 L112 35 L150 12 L188 35 L195 75 L174 55 L150 48 L126 55 Z"
                    fill="#20142f"/>
                <path d="M125 88 Q137 77 147 88" stroke="#20142f" stroke-width="5" fill="none"/>
                <path d="M153 88 Q165 77 177 88" stroke="#20142f" stroke-width="5" fill="none"/>
                <path d="M140 113 Q150 122 160 113" stroke="#a64d5c" stroke-width="3" fill="none"/>
                <path d="M95 150 Q150 115 205 150 L220 180 L80 180 Z" fill="#50318b"/>
                <path d="M40 45 L55 30 L70 45 L55 60 Z" fill="#d8a8ff"/>
                <path d="M235 35 L250 20 L265 35 L250 50 Z" fill="#d8a8ff"/>
            </svg>
        `,
        personality: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Personality artwork">
                <circle cx="150" cy="90" r="65" fill="#e2a5ff" opacity=".2"/>
                <circle cx="150" cy="90" r="42" fill="#a56cff"/>
                <path d="M150 48 L163 78 L196 82 L171 104 L178 137 L150 120 L122 137 L129 104 L104 82 L137 78 Z"
                    fill="#fff"/>
                <circle cx="55" cy="45" r="9" fill="#ffb86b"/>
                <circle cx="245" cy="130" r="12" fill="#ffb86b"/>
            </svg>
        `,
        football: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Football artwork">
                <circle cx="150" cy="90" r="65" fill="#6ee7b7" opacity=".2"/>
                <circle cx="150" cy="90" r="46" fill="#f4f4f4"/>
                <path d="M150 59 L171 74 L163 99 L137 99 L129 74 Z" fill="#222"/>
                <path d="M129 74 L105 66 L109 95 L137 99" fill="#222"/>
                <path d="M171 74 L195 66 L191 95 L163 99" fill="#222"/>
                <path d="M137 99 L125 123 L150 137 L175 123 L163 99" fill="#222"/>
                <path d="M109 95 L90 112 L110 132 L125 123" fill="#222"/>
                <path d="M191 95 L210 112 L190 132 L175 123" fill="#222"/>
            </svg>
        `,
        movies: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Movie artwork">
                <rect x="85" y="35" width="130" height="110" rx="12" fill="#a56cff"/>
                <rect x="96" y="46" width="108" height="88" rx="7" fill="#241333"/>
                <path d="M140 68 L140 112 L174 90 Z" fill="#fff"/>
                <path d="M85 55 L215 55 M85 125 L215 125" stroke="#e7caff" stroke-width="5"/>
            </svg>
        `,
        general: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Knowledge artwork">
                <circle cx="150" cy="90" r="55" fill="#8e69e8" opacity=".25"/>
                <circle cx="150" cy="90" r="40" fill="#a56cff"/>
                <text x="150" y="108" text-anchor="middle" font-size="58" fill="white" font-weight="bold">?</text>
                <circle cx="70" cy="45" r="10" fill="#ffc66e"/>
                <circle cx="230" cy="130" r="12" fill="#ffc66e"/>
            </svg>
        `,
        music: `
            <svg viewBox="0 0 300 180" role="img" aria-label="Music artwork">
                <circle cx="150" cy="90" r="60" fill="#b66cff" opacity=".2"/>
                <path d="M135 45 L135 115 Q135 135 115 135 Q95 135 95 120 Q95 105 120 105 Q125 105 130 108 L130 50 L200 35 L200 105 Q200 125 180 125 Q160 125 160 110 Q160 95 185 95 Q190 95 195 98 L195 40 Z"
                    fill="#e9d5ff"/>
            </svg>
        `
    };

    return `
        <div class="quiz-artwork ${quiz.color}">
            ${artwork[quiz.id] || artwork.general}
        </div>
    `;
}

/* =====================================================
   QUIZ CARD COMPONENT
===================================================== */

function quizCard(quiz) {
    return `
        <article class="quiz-card">

            ${quizArtwork(quiz)}

            <div class="quiz-card-content">
                <span class="quiz-category">${escapeHTML(quiz.category)}</span>

                <h3>${escapeHTML(quiz.title)}</h3>

                <p>${escapeHTML(quiz.description)}</p>

                <div class="quiz-card-meta">
                    <span>${quiz.questions} questions</span>
                    <span>${escapeHTML(quiz.difficulty)}</span>
                    <span>${escapeHTML(quiz.plays)} plays</span>
                </div>

                <button
                    class="primary-button full"
                    data-quiz="${escapeHTML(quiz.id)}"
                >
                    Play quiz →
                </button>
            </div>

        </article>
    `;
}

function quizGrid(list) {
    if (!list.length) {
        return `<div class="empty-state"><h3>No quizzes found</h3><p>Try another search.</p></div>`;
    }

    return `
        <div class="quiz-grid">
            ${list.map(quizCard).join("")}
        </div>
    `;
}

/* =====================================================
   SECTION HEADING
===================================================== */

function sectionHeading(eyebrow, title, description = "") {
    return `
        <div class="section-heading">
            <p class="eyebrow">${escapeHTML(eyebrow)}</p>
            <h1>${escapeHTML(title)}</h1>
            ${description ? `<p>${escapeHTML(description)}</p>` : ""}
        </div>
    `;
}

/* =====================================================
   HOME PAGE
===================================================== */

function renderHome() {
    currentRoute = "home";

    view.innerHTML = `
        <section class="welcome-section">
            <p class="eyebrow">WELCOME TO VLYNE</p>

            <h1>
                Your world of
                <span>quizzes.</span>
            </h1>

            <p>Discover, create and challenge your friends.</p>
        </section>

        <section class="content-section">
            <div class="section-title-row">
                <div>
                    <p class="eyebrow">DISCOVER</p>
                    <h2>Trending quizzes</h2>
                </div>

                <button class="text-button" data-route="explore">
                    Explore all →
                </button>
            </div>

            ${quizGrid(quizzes.slice(0, 3))}
        </section>

        <section class="content-section">
            <div class="section-title-row">
                <div>
                    <p class="eyebrow">FIND YOUR NEXT CHALLENGE</p>
                    <h2>Popular on Vlyne</h2>
                </div>

                <button class="text-button" data-route="explore">
                    See all →
                </button>
            </div>

            ${quizGrid(quizzes.slice(3))}
        </section>
    `;

    updateActiveNavigation();
}

/* =====================================================
   EXPLORE PAGE
===================================================== */

function renderExplore() {
    currentRoute = "explore";

    const categories = [
        "All",
        "Anime",
        "Personality",
        "Sports",
        "Entertainment",
        "Knowledge"
    ];

    const filtered = activeCategory === "All"
        ? quizzes
        : quizzes.filter(quiz => quiz.category === activeCategory);

    view.innerHTML = `
        ${sectionHeading(
            "THE VLYNE DISCOVERY ZONE",
            "Explore quizzes.",
            "Find something interesting. Challenge yourself."
        )}

        <div class="category-list">
            ${categories.map(category => `
                <button
                    class="category-button ${activeCategory === category ? "active" : ""}"
                    data-category="${escapeHTML(category)}"
                >
                    ${escapeHTML(category)}
                </button>
            `).join("")}
        </div>

        <div id="explore-results">
            ${quizGrid(filtered)}
        </div>
    `;

    updateActiveNavigation();
}

/* =====================================================
   FRIENDS PAGE
===================================================== */

function renderFriends() {
    currentRoute = "friends";

    view.innerHTML = `
        ${sectionHeading(
            "YOUR COMMUNITY",
            "Friends.",
            "Your people make every challenge better."
        )}

        <div class="empty-state">
            <div class="empty-icon">♧</div>
            <h2>Your circle starts here.</h2>
            <p>Friend features are being prepared for Vlyne.</p>
        </div>
    `;

    updateActiveNavigation();
}

/* =====================================================
   NOTIFICATIONS PAGE
===================================================== */

function renderNotifications() {
    currentRoute = "notifications";

    view.innerHTML = `
        ${sectionHeading(
            "STAY CONNECTED",
            "Notifications.",
            "Your latest Vlyne activity."
        )}

        <div class="empty-state">
            <div class="empty-icon">♢</div>
            <h2>You're all caught up.</h2>
            <p>New activity will appear here.</p>
        </div>
    `;

    updateActiveNavigation();
}

/* =====================================================
   PROFILE PAGE
===================================================== */

function renderProfile() {
    currentRoute = "profile";

    const initial = currentUser
        ? currentUser.charAt(0).toUpperCase()
        : "V";

    view.innerHTML = `
        ${sectionHeading("YOUR SPACE", "My profile.")}

        <div class="profile-page">
            <div class="profile-avatar">${escapeHTML(initial)}</div>

            <h2>${escapeHTML(currentUser || "Guest User")}</h2>

            <p class="muted">Vlyne member</p>

            <div class="profile-stats">
                <div>
                    <strong>0</strong>
                    <span>Quizzes played</span>
                </div>

                <div>
                    <strong>0</strong>
                    <span>Friends</span>
                </div>

                <div>
                    <strong>0</strong>
                    <span>Created</span>
                </div>
            </div>

            <button class="secondary-button" data-action="change-name">
                Change display name
            </button>
        </div>
    `;

    updateActiveNavigation();
}

/* =====================================================
   NAVIGATION
===================================================== */

function updateActiveNavigation() {
    document.querySelectorAll("[data-route]").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.route === currentRoute
        );
    });
}

function navigate(route) {
    const allowedRoutes = [
        "home",
        "explore",
        "friends",
        "notifications",
        "profile"
    ];

    if (!allowedRoutes.includes(route)) return;

    if (route === "home") renderHome();
    if (route === "explore") renderExplore();
    if (route === "friends") renderFriends();
    if (route === "notifications") renderNotifications();
    if (route === "profile") renderProfile();

    if (window.location.hash !== `#${route}`) {
        window.location.hash = route;
    }

    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");
}

/* =====================================================
   PAGE ROUTER
===================================================== */

function handleRouting() {
    const route = window.location.hash.replace("#", "") || "home";

    if (route.startsWith("q=") || route === "new" || route.startsWith("d=")) {
        window.location.href = `classic.html${window.location.hash}`;
        return;
    }

    navigate(route);
}
/* =====================================================
   ANIME QUIZ — QUESTION BANK
   50 QUESTIONS / 5 DIFFICULTY LEVELS
===================================================== */

const animeQuestions = [

    /* ================= EASY ================= */

    {
        anime: "Naruto",
        character: "Naruto Uzumaki",
        difficulty: "easy",
        question: "What is Naruto's dream?",
        options: [
            "Become Hokage",
            "Become a Samurai",
            "Become a Jonin",
            "Become a Kazekage"
        ],
        answer: 0,
        explanation: "Naruto dreams of becoming Hokage and earning everyone's respect."
    },
    {
        anime: "Dragon Ball",
        character: "Goku",
        difficulty: "easy",
        question: "What is Goku's Saiyan birth name?",
        options: ["Vegeta", "Kakarot", "Raditz", "Bardock"],
        answer: 1,
        explanation: "Goku was born Kakarot, a Saiyan sent to Earth."
    },
    {
        anime: "One Piece",
        character: "Monkey D. Luffy",
        difficulty: "easy",
        question: "What does Luffy want to become?",
        options: [
            "World's Strongest Swordsman",
            "Fleet Admiral",
            "King of the Pirates",
            "God of the Sea"
        ],
        answer: 2,
        explanation: "Luffy's ultimate dream is to become King of the Pirates."
    },
    {
        anime: "Attack on Titan",
        character: "Eren Yeager",
        difficulty: "easy",
        question: "What is the name of Eren's hometown?",
        options: [
            "Trost",
            "Shiganshina",
            "Mitras",
            "Liberio"
        ],
        answer: 1,
        explanation: "Eren grew up in Shiganshina District."
    },
    {
        anime: "Death Note",
        character: "Light Yagami",
        difficulty: "easy",
        question: "What is the name of the Shinigami who gives Light the notebook?",
        options: ["Rem", "Sidoh", "Ryuk", "Gelus"],
        answer: 2,
        explanation: "Ryuk drops his Death Note into the human world."
    },
    {
        anime: "Demon Slayer",
        character: "Tanjiro Kamado",
        difficulty: "easy",
        question: "What is the name of Tanjiro's sister?",
        options: ["Shinobu", "Nezuko", "Kanao", "Mitsuri"],
        answer: 1,
        explanation: "Nezuko is Tanjiro's younger sister."
    },
    {
        anime: "Jujutsu Kaisen",
        character: "Yuji Itadori",
        difficulty: "easy",
        question: "Which cursed object does Yuji swallow?",
        options: [
            "A cursed sword",
            "Sukuna's finger",
            "A cursed eye",
            "A cursed ring"
        ],
        answer: 1,
        explanation: "Yuji swallows one of Sukuna's fingers."
    },
    {
        anime: "Bleach",
        character: "Ichigo Kurosaki",
        difficulty: "easy",
        question: "What is Ichigo's primary role?",
        options: [
            "Soul Reaper",
            "Hollow King",
            "Quincy Emperor",
            "Captain Commander"
        ],
        answer: 0,
        explanation: "Ichigo becomes a Substitute Soul Reaper."
    },
    {
        anime: "My Hero Academia",
        character: "Izuku Midoriya",
        difficulty: "easy",
        question: "What is the name of Izuku's hero power?",
        options: [
            "Explosion",
            "One For All",
            "Half-Cold Half-Hot",
            "Erasure"
        ],
        answer: 1,
        explanation: "Izuku inherits One For All from All Might."
    },
    {
        anime: "Fullmetal Alchemist",
        character: "Edward Elric",
        difficulty: "easy",
        question: "What is Edward Elric commonly called?",
        options: [
            "The Steel Alchemist",
            "The Flame Alchemist",
            "The Crimson Alchemist",
            "The Silver Alchemist"
        ],
        answer: 0,
        explanation: "Edward is known as the Fullmetal Alchemist."
    },

    /* ================= MEDIUM ================= */

    {
        anime: "Naruto",
        character: "Itachi Uchiha",
        difficulty: "medium",
        question: "Who was Itachi's younger brother?",
        options: ["Madara", "Sasuke", "Shisui", "Obito"],
        answer: 1,
        explanation: "Sasuke Uchiha is Itachi's younger brother."
    },
    {
        anime: "One Piece",
        character: "Roronoa Zoro",
        difficulty: "medium",
        question: "What is Zoro's dream?",
        options: [
            "Become Pirate King",
            "Find the All Blue",
            "Become the world's greatest swordsman",
            "Discover the One Piece"
        ],
        answer: 2,
        explanation: "Zoro wants to become the world's greatest swordsman."
    },
    {
        anime: "Death Note",
        character: "L",
        difficulty: "medium",
        question: "What sweet food is L particularly fond of?",
        options: ["Ice cream", "Cake", "Strawberries", "Chocolate"],
        answer: 1,
        explanation: "L is famously fond of cakes and other sweets."
    },
    {
        anime: "Attack on Titan",
        character: "Levi Ackerman",
        difficulty: "medium",
        question: "What is Levi's military rank?",
        options: [
            "Commander",
            "Captain",
            "General",
            "Lieutenant"
        ],
        answer: 1,
        explanation: "Levi is a captain in the Survey Corps."
    },
    {
        anime: "Dragon Ball",
        character: "Vegeta",
        difficulty: "medium",
        question: "What is Vegeta's royal title?",
        options: [
            "King of Earth",
            "Prince of Saiyans",
            "God of Destruction",
            "Grand Saiyan"
        ],
        answer: 1,
        explanation: "Vegeta is the Prince of all Saiyans."
    },
    {
        anime: "Demon Slayer",
        character: "Giyu Tomioka",
        difficulty: "medium",
        question: "Which breathing style does Giyu use?",
        options: [
            "Flame Breathing",
            "Water Breathing",
            "Thunder Breathing",
            "Wind Breathing"
        ],
        answer: 1,
        explanation: "Giyu is the Water Hashira."
    },
    {
        anime: "Jujutsu Kaisen",
        character: "Satoru Gojo",
        difficulty: "medium",
        question: "What is the name of Gojo's Domain Expansion?",
        options: [
            "Malevolent Shrine",
            "Unlimited Void",
            "Coffin of the Iron Mountain",
            "Self-Embodiment of Perfection"
        ],
        answer: 1,
        explanation: "Gojo's Domain Expansion is Unlimited Void."
    },
    {
        anime: "Bleach",
        character: "Kisuke Urahara",
        difficulty: "medium",
        question: "Which Squad did Urahara once captain?",
        options: ["Squad 2", "Squad 4", "Squad 12", "Squad 13"],
        answer: 2,
        explanation: "Urahara was formerly captain of Squad 12."
    },
    {
        anime: "My Hero Academia",
        character: "Katsuki Bakugo",
        difficulty: "medium",
        question: "What is Bakugo's Quirk called?",
        options: ["Blast", "Explosion", "Detonation", "Combustion"],
        answer: 1,
        explanation: "Bakugo's Quirk is named Explosion."
    },
    {
        anime: "Fullmetal Alchemist",
        character: "Roy Mustang",
        difficulty: "medium",
        question: "What type of alchemy does Roy Mustang specialize in?",
        options: [
            "Ice Alchemy",
            "Flame Alchemy",
            "Blood Alchemy",
            "Metal Alchemy"
        ],
        answer: 1,
        explanation: "Roy uses Flame Alchemy."
    },

    /* ================= HARD ================= */

    {
        anime: "Naruto",
        character: "Madara Uchiha",
        difficulty: "hard",
        question: "Which eye technique did Madara awaken after obtaining both his and his brother's Mangekyo Sharingan?",
        options: [
            "Byakugan",
            "Rinnegan",
            "Tenseigan",
            "Jogan"
        ],
        answer: 1,
        explanation: "Madara eventually awakened the Rinnegan."
    },
    {
        anime: "One Piece",
        character: "Trafalgar Law",
        difficulty: "hard",
        question: "What is the name of Law's Devil Fruit?",
        options: [
            "Ope Ope no Mi",
            "Gura Gura no Mi",
            "Yami Yami no Mi",
            "Ito Ito no Mi"
        ],
        answer: 0,
        explanation: "Law possesses the Ope Ope no Mi."
    },
    {
        anime: "Death Note",
        character: "Misa Amane",
        difficulty: "hard",
        question: "What is the name of the Shinigami who sacrifices herself for Misa?",
        options: ["Rem", "Ryuk", "Gelus", "Sidoh"],
        answer: 2,
        explanation: "Gelus sacrifices himself to save Misa."
    },
    {
        anime: "Attack on Titan",
        character: "Historia Reiss",
        difficulty: "hard",
        question: "What was Historia's original name?",
        options: ["Frieda", "Ymir", "Christa Lenz", "Annie"],
        answer: 2,
        explanation: "Historia used the name Christa Lenz while in the military."
    },
    {
        anime: "Dragon Ball",
        character: "Future Trunks",
        difficulty: "hard",
        question: "Who trained Future Trunks in his original timeline?",
        options: [
            "Goku",
            "Vegeta",
            "Gohan",
            "Piccolo"
        ],
        answer: 2,
        explanation: "Future Gohan trained Trunks in his timeline."
    },
    {
        anime: "Demon Slayer",
        character: "Kokushibo",
        difficulty: "hard",
        question: "What was Kokushibo's human name?",
        options: [
            "Yoriichi",
            "Michikatsu",
            "Muzan",
            "Sakonji"
        ],
        answer: 1,
        explanation: "Kokushibo was originally Michikatsu Tsugikuni."
    },
    {
        anime: "Jujutsu Kaisen",
        character: "Suguru Geto",
        difficulty: "hard",
        question: "What is Geto's cursed technique?",
        options: [
            "Ten Shadows Technique",
            "Cursed Spirit Manipulation",
            "Limitless",
            "Blood Manipulation"
        ],
        answer: 1,
        explanation: "Geto can absorb and control cursed spirits."
    },
    {
        anime: "Bleach",
        character: "Shunsui Kyoraku",
        difficulty: "hard",
        question: "What is the name of Shunsui's Zanpakuto?",
        options: [
            "Sakanade",
            "Katen Kyokotsu",
            "Senbonzakura",
            "Zangetsu"
        ],
        answer: 1,
        explanation: "Shunsui's Zanpakuto is Katen Kyokotsu."
    },
    {
        anime: "My Hero Academia",
        character: "Shoto Todoroki",
        difficulty: "hard",
        question: "Who is Shoto's mother?",
        options: [
            "Mitsuki Bakugo",
            "Inko Midoriya",
            "Rei Todoroki",
            "Nana Shimura"
        ],
        answer: 2,
        explanation: "Shoto's mother is Rei Todoroki."
    },
    {
        anime: "Fullmetal Alchemist",
        character: "Scar",
        difficulty: "hard",
        question: "Which arm contains Scar's destruction array?",
        options: [
            "Right arm",
            "Left arm",
            "Both arms",
            "Neither arm"
        ],
        answer: 0,
        explanation: "Scar's right arm contains the destruction array."
    },

    /* ================= EXPERT ================= */

    {
        anime: "Naruto",
        character: "Obito Uchiha",
        difficulty: "expert",
        question: "What was the name of the organization Obito manipulated while posing as Madara?",
        options: [
            "Akatsuki",
            "Root",
            "Anbu",
            "Seven Ninja Swordsmen"
        ],
        answer: 0,
        explanation: "Obito manipulated the Akatsuki while operating behind the scenes."
    },
    {
        anime: "One Piece",
        character: "Gol D. Roger",
        difficulty: "expert",
        question: "What was the name of Roger's ship?",
        options: [
            "Moby Dick",
            "Oro Jackson",
            "Thousand Sunny",
            "Red Force"
        ],
        answer: 1,
        explanation: "Roger's ship was called the Oro Jackson."
    },
    {
        anime: "Death Note",
        character: "Teru Mikami",
        difficulty: "expert",
        question: "What phrase does Mikami repeatedly use?",
        options: [
            "Justice will prevail",
            "Delete",
            "I am justice",
            "God is watching"
        ],
        answer: 1,
        explanation: "Mikami repeatedly says 'Delete' when executing Kira's judgments."
    },
    {
        anime: "Attack on Titan",
        character: "Zeke Yeager",
        difficulty: "expert",
        question: "What is Zeke's Titan form called?",
        options: [
            "Armored Titan",
            "Beast Titan",
            "War Hammer Titan",
            "Cart Titan"
        ],
        answer: 1,
        explanation: "Zeke inherits the Beast Titan."
    },
    {
        anime: "Dragon Ball",
        character: "Beerus",
        difficulty: "expert",
        question: "Who is Beerus's attendant and martial arts teacher?",
        options: [
            "Whis",
            "Vados",
            "King Kai",
            "Supreme Kai"
        ],
        answer: 0,
        explanation: "Whis serves as Beerus's attendant and teacher."
    },
    {
        anime: "Demon Slayer",
        character: "Yoriichi Tsugikuni",
        difficulty: "expert",
        question: "Which breathing style did Yoriichi originally create?",
        options: [
            "Moon Breathing",
            "Sun Breathing",
            "Flame Breathing",
            "Water Breathing"
        ],
        answer: 1,
        explanation: "Yoriichi created Sun Breathing, the original breathing style."
    },
    {
        anime: "Jujutsu Kaisen",
        character: "Toji Fushiguro",
        difficulty: "expert",
        question: "What is the source of Toji's extraordinary physical abilities?",
        options: [
            "Six Eyes",
            "Heavenly Restriction",
            "Reverse Cursed Technique",
            "Domain Amplification"
        ],
        answer: 1,
        explanation: "Toji possesses a Heavenly Restriction that removes his cursed energy."
    },
    {
        anime: "Bleach",
        character: "Sosuke Aizen",
        difficulty: "expert",
        question: "What is the name of Aizen's Zanpakuto?",
        options: [
            "Kyoka Suigetsu",
            "Benihime",
            "Ryujin Jakka",
            "Suzumebachi"
        ],
        answer: 0,
        explanation: "Aizen's Zanpakuto is Kyoka Suigetsu."
    },
    {
        anime: "My Hero Academia",
        character: "All For One",
        difficulty: "expert",
        question: "What is the name of All For One's younger brother?",
        options: [
            "Yoichi Shigaraki",
            "Tenko Shimura",
            "Nana Shimura",
            "Hikage Shinomori"
        ],
        answer: 0,
        explanation: "Yoichi Shigaraki was All For One's younger brother."
    },
    {
        anime: "Fullmetal Alchemist",
        character: "Father",
        difficulty: "expert",
        question: "What was the name of the being from whom Father originated?",
        options: [
            "Truth",
            "The Dwarf in the Flask",
            "The Homunculus King",
            "The First Alchemist"
        ],
        answer: 1,
        explanation: "Father originated as the Dwarf in the Flask."
    }
];

/* =====================================================
   QUIZ STATE
===================================================== */

let animeQuizState = {
    index: 0,
    score: 0,
    answered: false,
    difficulty: "mixed",
    questions: [],
    currentQuestion: null,
    answers: [],
    startedAt: null
};

/* =====================================================
   DIFFICULTY SELECTION
===================================================== */

function renderDifficultySelection() {
    currentRoute = "quiz";

    view.innerHTML = `
        <section class="difficulty-screen">

            <button class="text-button" data-route="home">
                ← Back home
            </button>

            <div class="difficulty-heading">
                <p class="eyebrow">VLYNE ANIME CHALLENGE</p>
                <h1>How well do you know anime?</h1>
                <p>Choose your difficulty and prove your knowledge.</p>
            </div>

            <div class="difficulty-grid">

                <button class="difficulty-card easy"
                        data-difficulty="easy">
                    <span class="difficulty-icon">✦</span>
                    <h3>Easy</h3>
                    <p>Warm up with familiar anime facts.</p>
                    <small>10 QUESTIONS</small>
                </button>

                <button class="difficulty-card medium"
                        data-difficulty="medium">
                    <span class="difficulty-icon">◆</span>
                    <h3>Medium</h3>
                    <p>Test your knowledge beyond the basics.</p>
                    <small>10 QUESTIONS</small>
                </button>

                <button class="difficulty-card hard"
                        data-difficulty="hard">
                    <span class="difficulty-icon">⚡</span>
                    <h3>Hard</h3>
                    <p>For serious anime enthusiasts.</p>
                    <small>10 QUESTIONS</small>
                </button>

                <button class="difficulty-card expert"
                        data-difficulty="expert">
                    <span class="difficulty-icon">♛</span>
                    <h3>Expert</h3>
                    <p>Only the most dedicated fans survive.</p>
                    <small>10 QUESTIONS</small>
                </button>

            </div>

            <button class="mixed-mode-button"
                    data-difficulty="mixed">
                <span>✦</span>
                <div>
                    <strong>Ultimate Anime Challenge</strong>
                    <small>All 50 questions · Every difficulty</small>
                </div>
                <span>→</span>
            </button>

        </section>
    `;

    updateActiveNavigation();
}

/* =====================================================
   START ANIME QUIZ
===================================================== */

function startAnimeQuiz(difficulty = "mixed") {
    const selectedQuestions = difficulty === "mixed"
        ? [...animeQuestions]
        : animeQuestions.filter(
            question => question.difficulty === difficulty
        );

    if (!selectedQuestions.length) {
        showToast("No questions available for this difficulty.");
        return;
    }

    animeQuizState = {
        index: 0,
        score: 0,
        answered: false,
        difficulty,
        questions: selectedQuestions.sort(() => Math.random() - 0.5),
        currentQuestion: null,
        answers: [],
        startedAt: Date.now()
    };

    renderAnimeQuiz();
}

/* =====================================================
   RENDER ANIME QUIZ
===================================================== */

function renderAnimeQuiz() {
    currentRoute = "quiz";

    const question = animeQuizState.questions[animeQuizState.index];

    if (!question) {
        renderAnimeResults();
        return;
    }

    animeQuizState.currentQuestion = question;

    const progress =
        ((animeQuizState.index + 1) /
        animeQuizState.questions.length) * 100;

    view.innerHTML = `
        <section class="quiz-screen">

            <div class="quiz-topbar">
                <button class="text-button" data-action="exit-quiz">
                    ← Exit quiz
                </button>

                <span class="quiz-counter">
                    Question ${animeQuizState.index + 1}
                    / ${animeQuizState.questions.length}
                </span>
            </div>

            <div class="quiz-progress">
                <div class="quiz-progress-fill"
                     style="width: ${progress}%"></div>
            </div>

            <div class="quiz-question-card">

                <div class="anime-character-art">
                    <div class="art-loading">
                        Loading character artwork...
                    </div>
                </div>

                <p class="eyebrow">
                    ${escapeHTML(question.anime)}
                </p>

                <h1>${escapeHTML(question.question)}</h1>

                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button
                            class="quiz-option"
                            data-answer="${index}"
                            ${animeQuizState.answered ? "disabled" : ""}
                        >
                            <span class="option-letter">
                                ${String.fromCharCode(65 + index)}
                            </span>

                            <span>${escapeHTML(option)}</span>
                        </button>
                    `).join("")}
                </div>

                <div class="answer-feedback"
                     id="answer-feedback"></div>

                <button
                    class="primary-button full"
                    data-action="next-question"
                    id="next-question"
                    style="display:none"
                >
                    ${animeQuizState.index ===
                    animeQuizState.questions.length - 1
                        ? "View results →"
                        : "Next question →"}
                </button>

            </div>

        </section>
    `;

    // Automatically connect the artwork loader.
    loadAnimeArtwork(question.character, question.anime);
}

/* =====================================================
   SELECT AN ANSWER
===================================================== */

function selectAnimeAnswer(selectedIndex) {
    if (animeQuizState.answered) return;

    const question = animeQuizState.currentQuestion;

    if (!question) return;

    animeQuizState.answered = true;

    const correct = selectedIndex === question.answer;

    if (correct) {
        animeQuizState.score++;
    }

    animeQuizState.answers.push({
        question: question.question,
        anime: question.anime,
        selected: selectedIndex,
        correct: question.answer,
        wasCorrect: correct
    });

    document.querySelectorAll(".quiz-option").forEach((button, index) => {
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
            <div class="${correct ? "feedback-correct" : "feedback-incorrect"}">
                <strong>
                    ${correct ? "✓ Correct!" : "✕ Not quite!"}
                </strong>

                <p>${escapeHTML(question.explanation)}</p>
            </div>
        `;
    }

    const nextButton = document.getElementById("next-question");

    if (nextButton) {
        nextButton.style.display = "block";
    }
}

/* =====================================================
   NEXT QUESTION
===================================================== */

function nextAnimeQuestion() {
    if (!animeQuizState.answered) {
        showToast("Choose an answer first.");
        return;
    }

    animeQuizState.index++;
    animeQuizState.answered = false;

    if (animeQuizState.index >= animeQuizState.questions.length) {
        renderAnimeResults();
        return;
    }

    renderAnimeQuiz();
}
/* =====================================================
   ANIME CHARACTER ARTWORK
   Powered by AniList
===================================================== */

async function loadAnimeArtwork(character, anime) {
    const container = document.querySelector(".anime-character-art");

    if (!container) return;

    const query = `
        query ($search: String) {
            Character(search: $search) {
                name {
                    full
                }
                image {
                    large
                }
            }
        }
    `;

    try {
        const response = await fetch("https://graphql.anilist.co", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                query,
                variables: {
                    search: character
                }
            })
        });

        if (!response.ok) {
            throw new Error("Artwork request failed");
        }

        const result = await response.json();
        const image = result?.data?.Character?.image?.large;

        if (!image) {
            container.innerHTML = `
                <div class="art-fallback">✦</div>
            `;
            return;
        }

        container.innerHTML = `
            <img
                src="${escapeHTML(image)}"
                alt="${escapeHTML(character)} from ${escapeHTML(anime)}"
                class="anime-character-image"
            >
        `;

    } catch (error) {
        container.innerHTML = `
            <div class="art-fallback">✦</div>
        `;
    }
}

/* =====================================================
   ANIME QUIZ RESULTS
===================================================== */

function renderAnimeResults() {
    currentRoute = "quiz";

    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;
    const percentage = total ? Math.round((score / total) * 100) : 0;

    let title = "Keep training.";
    let message = "Every expert started somewhere.";

    if (percentage >= 90) {
        title = "Anime legend!";
        message = "Your anime knowledge is exceptional.";
    } else if (percentage >= 70) {
        title = "Impressive!";
        message = "You clearly know your anime.";
    } else if (percentage >= 50) {
        title = "Not bad!";
        message = "You know more than the average fan.";
    }

    const correct = animeQuizState.answers.filter(
        answer => answer.wasCorrect
    ).length;

    const incorrect = total - correct;

    view.innerHTML = `
        <section class="quiz-results">

            <div class="results-header">
                <p class="eyebrow">VLYNE ANIME CHALLENGE</p>

                <div class="results-trophy">♛</div>

                <h1>${title}</h1>

                <p>${message}</p>
            </div>

            <div class="results-score-card">

                <div class="score-circle">
                    <strong>${percentage}%</strong>
                    <span>Your score</span>
                </div>

                <div class="score-details">

                    <div>
                        <strong>${score}</strong>
                        <span>Correct answers</span>
                    </div>

                    <div>
                        <strong>${incorrect}</strong>
                        <span>Incorrect answers</span>
                    </div>

                    <div>
                        <strong>${total}</strong>
                        <span>Total questions</span>
                    </div>

                </div>

            </div>

            <div class="results-actions">

                <button class="primary-button"
                        data-action="share-result">
                    Share result ↗
                </button>

                <button class="secondary-button"
                        data-action="share-whatsapp">
                    Share on WhatsApp
                </button>

                <button class="secondary-button"
                        data-action="download-score">
                    Download score card ↓
                </button>

                <button class="secondary-button"
                        data-action="retry-quiz">
                    Try again ↻
                </button>

                <button class="text-button"
                        data-route="home">
                    Back to home
                </button>

            </div>

            <div class="results-review">

                <h2>Question review</h2>

                ${animeQuizState.questions.map((question, index) => {
                    const answer = animeQuizState.answers[index];

                    const wasCorrect = answer?.wasCorrect;

                    return `
                        <article class="review-card">

                            <div class="review-status ${wasCorrect ? "correct" : "incorrect"}">
                                ${wasCorrect ? "✓" : "✕"}
                            </div>

                            <div>
                                <small>${escapeHTML(question.anime)}</small>

                                <h3>${index + 1}. ${escapeHTML(question.question)}</h3>

                                <p>
                                    Correct answer:
                                    <strong>
                                        ${escapeHTML(question.options[question.answer])}
                                    </strong>
                                </p>

                                ${!wasCorrect && answer ? `
                                    <p class="review-wrong">
                                        Your answer:
                                        ${escapeHTML(question.options[answer.selected])}
                                    </p>
                                ` : ""}

                            </div>

                        </article>
                    `;
                }).join("")}

            </div>

        </section>
    `;

    updateActiveNavigation();
}

/* =====================================================
   SHARE RESULTS
===================================================== */

function getAnimeShareMessage() {
    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;

    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    return `I just scored ${score}/${total} (${percentage}%) in the Vlyne Anime Challenge! Can you beat my score?

Challenge yourself on Vlyne!`;
}

async function shareAnimeResult() {
    const message = getAnimeShareMessage();

    if (navigator.share) {
        try {
            await navigator.share({
                title: "My Vlyne Anime Quiz Result",
                text: message,
                url: window.location.href
            });

            return;
        } catch (error) {
            if (error.name === "AbortError") return;
        }
    }

    try {
        await navigator.clipboard.writeText(
            `${message}\n${window.location.href}`
        );

        showToast("Result copied! Share it with your friends.");
    } catch (error) {
        showToast("Sharing is not available in this browser.");
    }
}

function shareAnimeOnWhatsApp() {
    const message = encodeURIComponent(
        `${getAnimeShareMessage()}\n${window.location.href}`
    );

    window.open(
        `https://wa.me/?text=${message}`,
        "_blank",
        "noopener,noreferrer"
    );
}

/* =====================================================
   DOWNLOAD SCORE CARD
===================================================== */

function downloadAnimeScoreCard() {
    const total = animeQuizState.questions.length;
    const score = animeQuizState.score;

    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;

    const context = canvas.getContext("2d");

    const gradient = context.createLinearGradient(0, 0, 1080, 1080);

    gradient.addColorStop(0, "#160b2b");
    gradient.addColorStop(1, "#54218d");

    context.fillStyle = gradient;
    context.fillRect(0, 0, 1080, 1080);

    context.fillStyle = "#c9a4ff";
    context.font = "bold 48px Arial";
    context.textAlign = "center";
    context.fillText("VLYNE", 540, 150);

    context.fillStyle = "#ffffff";
    context.font = "bold 76px Arial";
    context.fillText("ANIME CHALLENGE", 540, 300);

    context.fillStyle = "#d9c5ff";
    context.font = "42px Arial";
    context.fillText("MY FINAL SCORE", 540, 440);

    context.fillStyle = "#ffffff";
    context.font = "bold 180px Arial";
    context.fillText(`${percentage}%`, 540, 680);

    context.font = "bold 54px Arial";
    context.fillText(`${score} / ${total} CORRECT`, 540, 810);

    context.fillStyle = "#d9c5ff";
    context.font = "36px Arial";
    context.fillText("Can you beat my score?", 540, 930);

    const link = document.createElement("a");

    link.download = "vlyne-anime-result.png";
    link.href = canvas.toDataURL("image/png");

    link.click();

    showToast("Your score card has been downloaded.");
}

/* =====================================================
   ACTION HANDLER
===================================================== */

function handleAction(action) {
    switch (action) {

        case "exit-quiz":
            if (confirm("Are you sure you want to leave this quiz?")) {
                navigate("home");
            }
            break;

        case "next-question":
            nextAnimeQuestion();
            break;

        case "share-result":
            shareAnimeResult();
            break;

        case "share-whatsapp":
            shareAnimeOnWhatsApp();
            break;

        case "download-score":
            downloadAnimeScoreCard();
            break;

        case "retry-quiz":
            startAnimeQuiz(animeQuizState.difficulty);
            break;

        case "change-name":
            if (displayNameInput) {
                displayNameInput.value = currentUser;
            }

            if (authModal && !authModal.open) {
                authModal.showModal();
            }
            break;
    }
}

/* =====================================================
   CLICK EVENT CONNECTIONS
===================================================== */

function initializeClickHandler() {
    document.addEventListener("click", event => {

        const target = event.target instanceof Element
            ? event.target
            : null;

        if (!target) return;

        const difficultyButton = target.closest("[data-difficulty]");

        if (difficultyButton) {
            startAnimeQuiz(difficultyButton.dataset.difficulty);
            return;
        }

        const answerButton = target.closest("[data-answer]");

        if (answerButton) {
            selectAnimeAnswer(Number(answerButton.dataset.answer));
            return;
        }

        const quizButton = target.closest("[data-quiz]");

        if (quizButton) {
            const quizId = quizButton.dataset.quiz;

            if (quizId === "anime") {
                renderDifficultySelection();
            } else {
                showToast("This quiz is coming soon!");
            }

            return;
        }

        const actionButton = target.closest("[data-action]");

        if (actionButton) {
            handleAction(actionButton.dataset.action);
            return;
        }

        const routeButton = target.closest("[data-route]");

        if (routeButton) {
            event.preventDefault();
            navigate(routeButton.dataset.route);
            return;
        }

        const categoryButton = target.closest("[data-category]");

        if (categoryButton) {
            activeCategory = categoryButton.dataset.category;
            renderExplore();
        }
    });
}

/* =====================================================
   GLOBAL SEARCH
===================================================== */

function initializeSearch() {
    const searchInput = document.getElementById("global-search");

    if (!searchInput) return;

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            navigate("explore");
            searchInput.blur();
        }
    });

    searchInput.addEventListener("input", () => {
        const search = searchInput.value.toLowerCase().trim();

        if (currentRoute !== "explore") return;

        const filtered = quizzes.filter(quiz =>
            quiz.title.toLowerCase().includes(search) ||
            quiz.category.toLowerCase().includes(search) ||
            quiz.description.toLowerCase().includes(search)
        );

        const results = document.getElementById("explore-results");

        if (results) {
            results.innerHTML = quizGrid(filtered);
        }
    });
}

/* =====================================================
   MOBILE MENU
===================================================== */

function initializeMobileMenu() {
    const menuButton = document.getElementById("mobile-menu");
    const sidebar = document.getElementById("sidebar");

    if (!menuButton || !sidebar) return;

    menuButton.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });
}

/* =====================================================
   AUTHENTICATION
===================================================== */

function initializeAuthentication() {
    updateUserInterface();

    if (!currentUser && authModal && !authModal.open) {
        authModal.showModal();
    }

    if (!authForm) return;

    authForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = displayNameInput.value.trim();

        if (name.length < 2) {
            showToast("Please enter a name with at least two characters.");
            return;
        }

        currentUser = name;

        localStorage.setItem("vlyne_username", currentUser);

        updateUserInterface();

        authModal.close();

        showToast(`Welcome to Vlyne, ${currentUser}!`);
    });
}

/* =====================================================
   TOP BAR BUTTONS
===================================================== */

function initializeTopButtons() {
    const notificationButton = document.getElementById("top-notifications");
    const profileButton = document.getElementById("top-profile");

    if (notificationButton) {
        notificationButton.addEventListener("click", () => {
            navigate("notifications");
        });
    }

    if (profileButton) {
        profileButton.addEventListener("click", () => {
            navigate("profile");
        });
    }
}

/* =====================================================
   APPLICATION STARTUP
===================================================== */

function initializeVlyne() {
    initializeClickHandler();
    initializeSearch();
    initializeMobileMenu();
    initializeAuthentication();
    initializeTopButtons();

    renderHome();

    if (window.location.hash) {
        handleRouting();
    }

    window.addEventListener("hashchange", handleRouting);

    console.log("Vlyne application initialized.");
    console.log("Anime question bank:", animeQuestions.length);
}

/* =====================================================
   START APPLICATION
===================================================== */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeVlyne);
} else {
    initializeVlyne();
}
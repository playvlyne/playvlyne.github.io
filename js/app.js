/* ==========================================
   VLYNE — APPLICATION CORE
   Reconstructed clean version
========================================== */

const view = document.getElementById("view");
const toast = document.getElementById("toast");
const authModal = document.getElementById("auth-modal");
const authForm = document.getElementById("auth-form");
const displayNameInput = document.getElementById("display-name");

let currentRoute = "home";


/* ==========================================
   SAMPLE QUIZ DATA
========================================== */

const quizzes = [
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
        title: "Which anime character are you?",
        category: "Anime",
        creator: "Vlyne",
        questions: 12,
        plays: 856,
        icon: "⚡"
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
   ANIME QUIZ DATABASE
========================================== */

const animeQuestions = [
    {
        question: "What is the name of Naruto's signature technique?",
        options: ["Chidori", "Rasengan", "Amaterasu", "Shadow Clone"],
        answer: 1,
        explanation: "The Rasengan was developed by Minato Namikaze."
    },
    {
        question: "Who is known as the world's greatest detective in Death Note?",
        options: ["Light", "Near", "L", "Mello"],
        answer: 2,
        explanation: "L is the mysterious detective investigating Kira."
    },
    {
        question: "What is the name of Ichigo's Zanpakuto?",
        options: ["Zangetsu", "Senbonzakura", "Ryujin Jakka", "Benihime"],
        answer: 0,
        explanation: "Ichigo's Zanpakuto is called Zangetsu."
    },
    {
        question: "Who was the first person to inherit One For All?",
        options: ["All Might", "Deku", "Yoichi Shigaraki", "Bakugo"],
        answer: 2,
        explanation: "Yoichi Shigaraki was the original holder of One For All."
    },
    {
        question: "What is Eren Yeager's hometown?",
        options: ["Trost", "Shiganshina", "Liberio", "Mitras"],
        answer: 1,
        explanation: "Eren grew up in Shiganshina District."
    },
    {
        question: "Who is the captain of the Straw Hat Pirates?",
        options: ["Zoro", "Sanji", "Shanks", "Monkey D. Luffy"],
        answer: 3,
        explanation: "Monkey D. Luffy is the captain of the Straw Hat Pirates."
    },
    {
        question: "What is the name of Light Yagami's Shinigami?",
        options: ["Ryuk", "Rem", "Sidoh", "Gelus"],
        answer: 0,
        explanation: "Ryuk drops the Death Note into the human world."
    },
    {
        question: "Who trained Goku as a child?",
        options: ["Vegeta", "Master Roshi", "Piccolo", "King Kai"],
        answer: 1,
        explanation: "Master Roshi trained Goku alongside Krillin."
    },
    {
        question: "What is the name of Tanjiro's sister?",
        options: ["Shinobu", "Kanao", "Nezuko", "Mitsuri"],
        answer: 2,
        explanation: "Nezuko Kamado is Tanjiro's younger sister."
    },
    {
        question: "Which anime features the Phantom Troupe?",
        options: ["Bleach", "Hunter x Hunter", "Naruto", "One Piece"],
        answer: 1,
        explanation: "The Phantom Troupe is a notorious group in Hunter x Hunter."
    },
    {
        question: "What is Lelouch's alter ego?",
        options: ["Zero", "Knightmare", "Violet", "Black King"],
        answer: 0,
        explanation: "Lelouch uses the identity Zero to lead the rebellion."
    },
    {
        question: "Who is the strongest Hashira in Demon Slayer?",
        options: ["Giyu", "Sanemi", "Rengoku", "Gyomei"],
        answer: 3,
        explanation: "Gyomei Himejima is widely recognized as the strongest Hashira."
    }
];

let animeQuizState = {
    index: 0,
    score: 0,
    answered: false
};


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

    if (miniName) {
        miniName.textContent = name;
    }

    if (miniAvatar) {
        miniAvatar.textContent = getInitials(name);
    }

    if (topAvatar) {
        topAvatar.textContent = getInitials(name);
    }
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

    if (/anime|manga|naruto|character/.test(type)) {
        return `
        <div class="quiz-card-art art-anime">
            <span class="art-label">ANIME UNIVERSE</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="460" cy="90" r="66" fill="#e6a7ff" opacity=".85"/>
                <circle cx="460" cy="90" r="49" fill="#21143f"/>
                <path d="M0 230 L120 105 L205 220 L310 65 L450 230 L520 145 L600 230Z" fill="#32215f"/>
                <path d="M0 250 L170 175 L260 250 L390 155 L510 250Z" fill="#17102e"/>
                <path d="M245 270 L275 145 L310 115 L345 145 L375 270Z" fill="#0b0918"/>
                <path d="M270 153 L290 100 L320 100 L350 153 L329 177 L290 177Z" fill="#f3c5ad"/>
                <path d="M260 145 L285 88 L335 95 L357 155 L326 128 L298 132 L273 165Z" fill="#171020"/>
                <path d="M285 145 L300 139 M326 145 L340 139" stroke="#1a102b" stroke-width="5" stroke-linecap="round"/>
                <path d="M304 166 L322 166" stroke="#a34c77" stroke-width="3"/>
                <path d="M290 185 L325 185 L350 270 L260 270Z" fill="#8b4dce"/>
                <path d="M310 185 L310 265" stroke="#e5b8ff" stroke-width="4"/>
                <path d="M80 50 L88 70 L108 78 L88 86 L80 106 L72 86 L52 78 L72 70Z" fill="#fff" opacity=".8"/>
            </svg>
            <span class="art-caption">ENTER ANOTHER WORLD</span>
        </div>`;
    }

    if (/football|sport/.test(type)) {
        return `
        <div class="quiz-card-art art-football">
            <span class="art-label">THE BEAUTIFUL GAME</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="470" cy="55" r="90" fill="#b8ff75" opacity=".12"/>
                <path d="M0 160 Q150 100 300 155 T600 140 V270 H0Z" fill="#123b36"/>
                <path d="M0 195 Q150 145 300 195 T600 180 V270 H0Z" fill="#1a6249"/>
                <path d="M0 225 Q150 175 300 225 T600 210" fill="none" stroke="#62d69b" stroke-width="2" opacity=".5"/>
                <path d="M300 160 V270 M210 215 H390" stroke="#b8ff75" stroke-width="2" opacity=".55"/>
                <circle cx="300" cy="215" r="35" fill="none" stroke="#b8ff75" stroke-width="2" opacity=".55"/>
                <path d="M65 270 L170 120 L235 270Z" fill="#0d2926"/>
                <path d="M400 270 L485 105 L570 270Z" fill="#0d2926"/>
                <circle cx="300" cy="120" r="38" fill="#f4f1e8"/>
                <path d="M300 96 L320 110 L312 134 L288 134 L280 110Z" fill="#17221f"/>
                <path d="M300 82 L300 96 M320 110 L342 105 M312 134 L325 153 M288 134 L275 153 M280 110 L258 105" stroke="#17221f" stroke-width="7"/>
            </svg>
            <span class="art-caption">PROVE YOUR KNOWLEDGE</span>
        </div>`;
    }

    if (/movie|tv|film/.test(type)) {
        return `
        <div class="quiz-card-art art-movies">
            <span class="art-label">CINEMA CLUB</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="460" cy="80" r="100" fill="#ffbd75" opacity=".15"/>
                <path d="M0 0 H600 V270 H0Z" fill="#301b40"/>
                <path d="M0 200 L140 90 L260 210 L370 70 L600 215 V270 H0Z" fill="#5c2e64"/>
                <path d="M0 240 L160 155 L280 250 L420 135 L600 240 V270 H0Z" fill="#20142f"/>
                <rect x="245" y="65" width="110" height="145" rx="10" fill="#f8d69a" opacity=".9"/>
                <rect x="257" y="77" width="86" height="121" rx="5" fill="#4b285b"/>
                <path d="M300 93 L330 145 L300 180 L270 145Z" fill="#ffbd75"/>
                <path d="M300 93 V180 M270 145 H330" stroke="#fff0ce" stroke-width="3"/>
            </svg>
            <span class="art-caption">EVERY STORY MATTERS</span>
        </div>`;
    }

    if (/love|relationship|crush|friend/.test(type)) {
        return `
        <div class="quiz-card-art art-love">
            <span class="art-label">CONNECTIONS</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="300" cy="130" r="105" fill="#ff8bb8" opacity=".12"/>
                <path d="M300 220 C250 175 145 120 190 65 C225 25 275 55 300 95 C325 55 375 25 410 65 C455 120 350 175 300 220Z" fill="#ff79ad"/>
                <path d="M300 200 C260 165 190 125 220 85 C245 55 280 75 300 110 C320 75 355 55 380 85 C410 125 340 165 300 200Z" fill="#ffc0d8"/>
                <circle cx="120" cy="65" r="7" fill="#fff" opacity=".7"/>
                <circle cx="480" cy="180" r="9" fill="#fff" opacity=".7"/>
                <path d="M95 155 L105 175 L125 185 L105 195 L95 215 L85 195 L65 185 L85 175Z" fill="#fff" opacity=".6"/>
            </svg>
            <span class="art-caption">HOW WELL DO YOU KNOW THEM?</span>
        </div>`;
    }

    if (/naija|nigerian/.test(type)) {
        return `
        <div class="quiz-card-art art-naija">
            <span class="art-label">NAIJA TO THE WORLD</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="300" cy="135" r="105" fill="#a7ffbd" opacity=".12"/>
                <path d="M0 190 L100 120 L180 180 L270 75 L360 180 L455 105 L600 190 V270 H0Z" fill="#125b43"/>
                <path d="M0 220 L150 155 L260 220 L390 145 L510 220 L600 185 V270 H0Z" fill="#0d392c"/>
                <path d="M255 70 H345 V205 H255Z" fill="#fff"/>
                <path d="M255 70 H285 V205 H255Z M315 70 H345 V205 H315Z" fill="#22b66c"/>
                <path d="M300 40 L310 65 H290Z" fill="#fff"/>
                <circle cx="110" cy="70" r="25" fill="#fff" opacity=".8"/>
                <circle cx="490" cy="60" r="18" fill="#fff" opacity=".65"/>
            </svg>
            <span class="art-caption">HOW MUCH DO YOU KNOW?</span>
        </div>`;
    }

    return `
    <div class="quiz-card-art art-general">
        <span class="art-label">VLYNE CHALLENGE</span>
        <svg viewBox="0 0 600 270" aria-hidden="true">
            <circle cx="300" cy="130" r="110" fill="#bba0ff" opacity=".12"/>
            <path d="M300 40 L330 105 L400 115 L350 165 L362 235 L300 200 L238 235 L250 165 L200 115 L270 105Z" fill="#a78bfa"/>
            <path d="M300 75 L318 115 L360 120 L330 150 L338 195 L300 174 L262 195 L270 150 L240 120 L282 115Z" fill="#e2d7ff"/>
            <circle cx="300" cy="137" r="24" fill="#4b2c83"/>
            <path d="M292 137 L300 145 L314 127" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        </svg>
        <span class="art-caption">READY FOR A CHALLENGE?</span>
    </div>`;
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

                <button
                    class="btn btn-primary quiz-play-button"
                    data-play-quiz="${escapeHTML(quiz.title)}"
                >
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

        ${sectionHeading(
            "Trending quizzes",
            "Discover what everyone is playing.",
            `<button class="text-button" data-route="explore">View all ↗</button>`
        )}

        ${quizGrid(quizzes.slice(0, 3))}

        ${sectionHeading(
            "Explore categories",
            "Find something that interests you."
        )}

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
            <input
                type="search"
                id="explore-search"
                placeholder="Search quizzes..."
                autocomplete="off"
            >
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
   NOTIFICATIONS PAGE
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
            <div class="profile-avatar">
                ${escapeHTML(getInitials(name))}
            </div>

            <div class="profile-information">
                <span class="eyebrow">YOUR PROFILE</span>
                <h1>${escapeHTML(name)}</h1>
                <p>Welcome to your Vlyne profile.</p>
            </div>
        </section>

        <div class="profile-stats">
            <div class="stat-card">
                <strong>0</strong>
                <span>Quizzes played</span>
            </div>

            <div class="stat-card">
                <strong>0</strong>
                <span>Friends</span>
            </div>

            <div class="stat-card">
                <strong>0</strong>
                <span>Quizzes created</span>
            </div>
        </div>

        <section class="profile-settings">
            <h2>Account settings</h2>

            <button class="settings-item" data-action="edit-profile">
                <span>Edit display name</span>
                <span>↗</span>
            </button>

            <button class="settings-item" data-action="sign-out">
                <span>Sign out</span>
                <span>↗</span>
            </button>
        </section>
    `;
}


/* ==========================================
   ANIME QUIZ ENGINE
========================================== */

function startAnimeQuiz() {
    animeQuizState = {
        index: 0,
        score: 0,
        answered: false
    };

    renderAnimeQuiz();
}


function renderAnimeQuiz() {
    currentRoute = "quiz";

    const question = animeQuestions[animeQuizState.index];

    if (!question) {
        renderAnimeResults();
        return;
    }

    const progress =
        ((animeQuizState.index + 1) / animeQuestions.length) * 100;

    view.innerHTML = `
        <section class="quiz-screen">

            <div class="quiz-topbar">
                <button class="text-button" data-action="exit-quiz">
                    ← Exit quiz
                </button>

                <span>
                    ${animeQuizState.index + 1} / ${animeQuestions.length}
                </span>
            </div>

            <div class="quiz-progress">
                <div style="width: ${progress}%"></div>
            </div>

            <div class="quiz-question-container">
                <span class="eyebrow">ANIME CHALLENGE</span>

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

                <div id="answer-feedback"></div>
            </div>
        </section>
    `;
}


function selectAnimeAnswer(selectedIndex) {
    if (animeQuizState.answered) return;

    const question = animeQuestions[animeQuizState.index];

    animeQuizState.answered = true;

    const correct = selectedIndex === question.answer;

    if (correct) {
        animeQuizState.score++;
    }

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
            <div class="answer-explanation">
                <strong>${correct ? "Correct!" : "Not quite."}</strong>

                <p>${escapeHTML(question.explanation)}</p>

                <button class="btn btn-primary" data-action="next-question">
                    ${animeQuizState.index === animeQuestions.length - 1
                        ? "See results"
                        : "Next question"}
                    →
                </button>
            </div>
        `;
    }
}


function nextAnimeQuestion() {
    animeQuizState.index++;
    animeQuizState.answered = false;

    if (animeQuizState.index >= animeQuestions.length) {
        renderAnimeResults();
        return;
    }

    renderAnimeQuiz();
}


function renderAnimeResults() {
    const percentage = Math.round(
        (animeQuizState.score / animeQuestions.length) * 100
    );

    let message = "Keep practising. You'll get better.";

    if (percentage >= 80) {
        message = "Outstanding. You're an anime expert.";
    } else if (percentage >= 60) {
        message = "Impressive. You know your anime.";
    } else if (percentage >= 40) {
        message = "Not bad. There's more to discover.";
    }

    view.innerHTML = `
        <section class="quiz-results">

            <span class="eyebrow">CHALLENGE COMPLETE</span>

            <div class="result-icon">✦</div>

            <h1>You've finished!</h1>

            <div class="result-score">
                <strong>${animeQuizState.score}</strong>
                <span>/ ${animeQuestions.length}</span>
            </div>

            <div class="result-percentage">
                ${percentage}%
            </div>

            <p>${message}</p>

            <div class="result-actions">
                <button class="btn btn-primary" data-action="restart-quiz">
                    Play again
                </button>

                <button class="btn btn-secondary" data-action="exit-quiz">
                    Back home
                </button>
            </div>

        </section>
    `;
}
/* ==========================================
   GLOBAL SEARCH
========================================== */

function handleGlobalSearch(value) {
    if (!value.trim()) return;

    navigate("explore");

    const searchInput = document.getElementById("explore-search");

    if (searchInput) {
        searchInput.value = value;
        filterExplore();
    }
}


/* ==========================================
   AUTHENTICATION
========================================== */

function openAuthModal() {
    if (!authModal) {
        showToast("Sign-in is currently unavailable.");
        return;
    }

    authModal.classList.add("open");
}


function closeAuthModal() {
    authModal?.classList.remove("open");
}


function signIn(name) {
    const cleanName = name.trim();

    if (!cleanName) {
        showToast("Please enter your name.");
        return;
    }

    localStorage.setItem("vlyne_name", cleanName);

    updateUserDisplay();
    closeAuthModal();
    navigate("home");

    showToast(`Welcome to Vlyne, ${cleanName}!`);
}


/* ==========================================
   ACTION HANDLER
========================================== */

function handleAction(action) {
    switch (action) {
        case "create-quiz":
            window.location.href = "classic.html#new";
            break;

        case "exit-quiz":
            navigate("home");
            break;

        case "next-question":
            nextAnimeQuestion();
            break;

        case "restart-quiz":
            startAnimeQuiz();
            break;

        case "find-friends":
            showToast("Friend discovery is coming soon.");
            break;

        case "edit-profile":
            openAuthModal();
            break;

        case "sign-out":
            localStorage.removeItem("vlyne_name");
            updateUserDisplay();
            navigate("home");
            showToast("You have signed out.");
            break;

        default:
            showToast("This feature is coming soon.");
    }
}


/* ==========================================
   EVENT LISTENERS
========================================== */

document.addEventListener("click", event => {

    // Navigation
    const routeButton = event.target.closest("[data-route]");

    if (routeButton) {
        event.preventDefault();
        navigate(routeButton.dataset.route);
        return;
    }


    // Actions
    const actionButton = event.target.closest("[data-action]");

    if (actionButton) {
        event.preventDefault();
        handleAction(actionButton.dataset.action);
        return;
    }


    // Quiz categories
    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {
        const category = categoryButton.dataset.category;

        navigate("explore");

        const searchInput = document.getElementById("explore-search");

        if (searchInput) {
            searchInput.value = category;
            filterExplore();
        }

        return;
    }


    // Play quiz
    const playButton = event.target.closest("[data-play-quiz]");

    if (playButton) {
        const title = playButton.dataset.playQuiz;

        if (title.toLowerCase().includes("anime")) {
            startAnimeQuiz();
        } else {
            showToast("This quiz is coming soon.");
        }

        return;
    }


    // Anime answer
    const answerButton = event.target.closest("[data-answer]");

    if (answerButton) {
        selectAnimeAnswer(Number(answerButton.dataset.answer));
        return;
    }


    // Explore filter
    const filterButton = event.target.closest("[data-filter]");

    if (filterButton) {
        document.querySelectorAll(".filter-chip").forEach(button => {
            button.classList.remove("active");
        });

        filterButton.classList.add("active");
        filterExplore();

        return;
    }


    // Close authentication modal
    if (event.target === authModal) {
        closeAuthModal();
    }

});


/* ==========================================
   INPUT EVENT LISTENERS
========================================== */

document.addEventListener("input", event => {

    if (event.target.id === "explore-search") {
        filterExplore();
    }

    if (event.target.id === "global-search") {
        // Search is submitted with Enter.
    }

});


/* ==========================================
   FORM EVENT LISTENERS
========================================== */

if (authForm) {
    authForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = displayNameInput?.value || "";

        signIn(name);
    });
}


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeAuthModal();
    }

    if (
        event.key === "Enter" &&
        event.target.id === "global-search"
    ) {
        handleGlobalSearch(event.target.value);
    }

});


/* ==========================================
   MOBILE MENU
========================================== */

function initializeMobileMenu() {
    const mobileMenu = document.querySelector(".mobile-menu");
    const sidebar = document.querySelector(".sidebar");

    if (!mobileMenu || !sidebar) return;

    mobileMenu.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });
}


/* ==========================================
   ROUTING
========================================== */

function handleRouting() {
    const hash = window.location.hash.replace("#", "");

    if (hash === "new" || hash.startsWith("q=") || hash.startsWith("d=")) {
        window.location.href = "classic.html" + window.location.hash;
        return;
    }

    const validRoutes = [
        "home",
        "explore",
        "friends",
        "notifications",
        "profile"
    ];

    if (validRoutes.includes(hash)) {
        navigate(hash);
    } else {
        navigate("home");
    }
}


window.addEventListener("hashchange", () => {
    handleRouting();
});


/* ==========================================
   APPLICATION INITIALIZATION
========================================== */

function initializeVlyne() {
    updateUserDisplay();

    initializeMobileMenu();

    handleRouting();

    console.log("Vlyne initialized successfully.");
}


document.addEventListener("DOMContentLoaded", initializeVlyne);


// Handle cases where this script loads after DOMContentLoaded.
if (document.readyState !== "loading") {
    initializeVlyne();
}

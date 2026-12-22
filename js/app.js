/* ==========================================
   VLYNE — APPLICATION CORE
   LORDSGARDEN
   Rebuilt Application
========================================== */

import { animeQuestions } from "./anime-questions.js";


/* ==========================================
   DOM ELEMENTS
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
        title: "How well do you know your best friend?",
        category: "Best Friends",
        creator: "Vlyne",
        questions: 15,
        plays: 1240
    },
    {
        title: "How Nigerian are you?",
        category: "Naija Life",
        creator: "Vlyne",
        questions: 20,
        plays: 980
    },
    {
        title: "Anime Knowledge Challenge",
        category: "Anime",
        creator: "Vlyne",
        questions: 1000,
        plays: 856
    },
    {
        title: "How well do you know football?",
        category: "Sports",
        creator: "Vlyne",
        questions: 15,
        plays: 734
    },
    {
        title: "Are you a true movie fan?",
        category: "Movies & TV",
        creator: "Vlyne",
        questions: 10,
        plays: 612
    },
    {
        title: "How well do you know your crush?",
        category: "Love & Relationships",
        creator: "Vlyne",
        questions: 10,
        plays: 490
    }
];


/* ==========================================
   ANIME QUIZ CONFIGURATION
========================================== */

const difficulties = [
    "easy",
    "medium",
    "hard",
    "expert",
    "legendary"
];

const difficultyLabels = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    expert: "Expert",
    legendary: "Legendary"
};

const attemptOptions = [
    50,
    100,
    150,
    200,
    300,
    400,
    500,
    750,
    1000
];

let animeQuizState = {
    mode: "setup",
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    selected: null,
    answers: [],
    timerEnabled: false,
    timerSeconds: 20,
    timeLeft: 20,
    timerInterval: null,
    startedAt: null,
    settings: {
        difficulties: [],
        sections: {},
        amount: 0
    }
};

let animeImageCache = {};
try {
    animeImageCache = JSON.parse(localStorage.getItem("vlyne_art_v2")) || {};
} catch { animeImageCache = {}; }

// Same words in any order: "Uzumaki, Naruto" matches "Naruto Uzumaki"
function nameKey(name) {
    return String(name || "").toLowerCase()
        .replace(/\(.*?\)/g, "")
        .split(/[^a-z0-9]+/).filter(Boolean).sort().join(" ");
}
let animeImageRequestId = 0;


/* ==========================================
   VALIDATE QUESTION BANK
========================================== */

function validateAnimeBank() {
    if (!Array.isArray(animeQuestions)) {
        console.error("Vlyne: Anime question bank is not an array.");
        return false;
    }

    const validQuestions = animeQuestions.filter(question =>
        question &&
        typeof question.question === "string" &&
        Array.isArray(question.options) &&
        question.options.length === 4 &&
        Number.isInteger(question.answer) &&
        question.answer >= 0 &&
        question.answer <= 3 &&
        difficulties.includes(question.difficulty)
    );

    if (validQuestions.length !== animeQuestions.length) {
        console.warn(
            `Vlyne: ${animeQuestions.length - validQuestions.length} questions have invalid data.`
        );
    }

    console.log(
        `Vlyne Anime Bank: ${validQuestions.length} valid questions loaded.`
    );

    return validQuestions;
}

const validAnimeQuestions = validateAnimeBank();


/* ==========================================
   UTILITIES
========================================== */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [
            result[j],
            result[i]
        ];
    }

    return result;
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
        link.classList.toggle(
            "active",
            link.dataset.route === route
        );
    });

    renderPage(route);

    document.querySelector(".sidebar")?.classList.remove("open");

    if (window.location.hash !== `#${route}`) {
        history.replaceState(null, "", `#${route}`);
    }
}


function renderPage(route) {
    queueMicrotask(loadCardArt);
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
            renderAnimeSetup();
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
                <h2>${escapeHTML(title)}</h2>
                <p>${escapeHTML(subtitle)}</p>
            </div>
            ${action}
        </div>
    `;
}


const cardPhotos = {
    "Sports": "Lionel Messi",
    "Love & Relationships": "The Kiss (Klimt)",
    "Movies & TV": "Clapperboard",
    "Naija Life": "Lagos",
    "Best Friends": "High five"
};

function quizArtwork(quiz) {
    const title = cardPhotos[quiz.category];
    const html = drawnArtwork(quiz);
    return title
        ? html.replace('<span class="art-label">', `<div class="card-photo" data-wiki="${escapeHTML(title)}"></div><span class="art-label">`)
        : html;
}

function drawnArtwork(quiz) {
    const type = `${quiz.category} ${quiz.title}`.toLowerCase();

    if (/anime|manga|naruto|character/.test(type)) {
        return `
            <div class="quiz-card-art art-anime">
                <span class="art-label">ANIME UNIVERSE</span>
                <div class="card-photo" data-art="Naruto Uzumaki|Naruto"></div>

                <svg viewBox="0 0 600 270" aria-hidden="true">
                    <circle cx="460" cy="90" r="66"
                        fill="#e6a7ff" opacity=".85"/>

                    <circle cx="460" cy="90" r="49"
                        fill="#21143f"/>

                    <path d="M0 230 L120 105 L205 220
                    L310 65 L450 230 L520 145 L600 230Z"
                    fill="#32215f"/>

                    <path d="M0 250 L170 175 L260 250
                    L390 155 L510 250Z"
                    fill="#17102e"/>

                    <path d="M245 270 L275 145 L310 115
                    L345 145 L375 270Z"
                    fill="#0b0918"/>

                    <path d="M270 153 L290 100 L320 100
                    L350 153 L329 177 L290 177Z"
                    fill="#f3c5ad"/>

                    <path d="M260 145 L285 88 L335 95
                    L357 155 L326 128 L298 132 L273 165Z"
                    fill="#171020"/>

                    <path d="M290 185 L325 185 L350 270
                    L260 270Z"
                    fill="#8b4dce"/>
                </svg>

                <span class="art-caption">ENTER ANOTHER WORLD</span>
            </div>
        `;
    }

    if (/football|sport/.test(type)) {
        return `
            <div class="quiz-card-art art-football">
                <span class="art-label">THE BEAUTIFUL GAME</span>
                <svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#123d2a"/><path d="M0 130h320v50H0z" fill="#1f7a43"/><circle cx="160" cy="130" r="45" fill="none" stroke="#fff" opacity=".4"/><g stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none"><path d="M140 65l-5 45M135 110l-25 45M135 110l35 15 5 30M140 72l-30 20M140 72l35 12"/></g><circle cx="145" cy="42" r="15" fill="#fff"/><circle cx="220" cy="148" r="17" fill="#fff"/><path d="M220 139l9 7-4 11h-10l-4-11z" fill="#111"/></svg>
                <span class="art-caption">PROVE YOUR KNOWLEDGE</span>
            </div>
        `;
    }

    if (/movie|film|tv|series/.test(type)) {
        return `
            <div class="quiz-card-art art-movies">
                <span class="art-label">CINEMA COLLECTION</span>
                <div class="art-symbol">🎬</div>
                <span class="art-caption">HOW MUCH DO YOU KNOW?</span>
            </div>
        `;
    }

    if (/love|relationship|crush|friend/.test(type)) {
        return `
            <div class="quiz-card-art art-love">
                <span class="art-label">LOVE & CONNECTION</span>
                <svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#5a1d63"/><circle cx="160" cy="115" r="75" fill="#ff8f7a" opacity=".75"/><g fill="#170a26" stroke="#170a26" stroke-linecap="round"><circle cx="115" cy="62" r="17"/><circle cx="205" cy="68" r="16"/><path d="M98 85h34l-4 55h-26zM205 86l26 62h-52z" stroke-width="6"/><path d="M108 140l-6 35M122 140l8 35M196 148v27M214 148v27M130 92l30 28M195 94l-35 26" stroke-width="9" fill="none"/></g><path d="M160 52c-30-18-14-40 0-24 14-16 30 6 0 24z" fill="#ff5c9a"/></svg>
                <span class="art-caption">KNOW EACH OTHER BETTER</span>
            </div>
        `;
    }

    if (/naija|nigeria/.test(type)) {
        return `
            <div class="quiz-card-art art-naija">
                <span class="art-label">NAIJA CULTURE</span>
                <div class="art-symbol">🇳🇬</div>
                <span class="art-caption">HOW WELL DO YOU KNOW NAIJA?</span>
            </div>
        `;
    }

    return `
        <div class="quiz-card-art art-general">
            <span class="art-label">TEST YOUR MIND</span>
            <div class="art-symbol">✦</div>
            <span class="art-caption">LET'S SEE WHAT YOU KNOW</span>
        </div>
    `;
}


function quizCard(quiz) {
    return `
        <article class="quiz-card">

            ${quizArtwork(quiz)}

            <div class="quiz-card-content">

                <span class="quiz-category">
                    ${escapeHTML(quiz.category)}
                </span>

                <h3>${escapeHTML(quiz.title)}</h3>

                <div class="quiz-card-meta">
                    <span>By ${escapeHTML(quiz.creator)}</span>
                    <span>${quiz.questions.toLocaleString()} questions</span>
                </div>

                <div class="quiz-card-footer">
                    <span>▶ ${quiz.plays.toLocaleString()} plays</span>

                    ${quiz.category === "Anime"
                        ? `<button class="btn btn-small btn-primary" data-play-quiz="anime">Play</button>`
                        : `<button class="btn btn-small btn-secondary" disabled>Coming soon</button>`}
                </div>

            </div>
        </article>
    `;
}


function quizGrid(list) {
    if (!list.length) {
        return `
            <div class="empty-state">
                <div class="empty-icon">🔎</div>
                <h3>No quizzes found</h3>
                <p>Try another search.</p>
            </div>
        `;
    }

    return `
        <div class="quiz-grid">
            ${list.map(quizCard).join("")}
        </div>
    `;
}


function categoryCard(icon, name) {
    return `
        <button class="category-card"
            data-category="${escapeHTML(name)}">

            <span>${icon}</span>
            <strong>${escapeHTML(name)}</strong>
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

            <div>
                <span class="eyebrow">YOUR WORLD. YOUR QUIZZES.</span>

                <h1>
                    Welcome to Vlyne<span class="accent">.</span>
                </h1>

                <p>
                    Discover quizzes, challenge your friends
                    and see how well you really know each other.
                </p>

                <div class="welcome-actions">

                    <a href="classic.html#new"
                        class="btn btn-primary">
                        + Create a quiz
                    </a>

                    <button class="btn btn-secondary"
                        data-navigate="explore">
                        Explore quizzes
                    </button>

                </div>
            </div>

            <div class="hero-stack">
                <figure><div data-wiki="Lionel Messi">⚽</div><figcaption><a href="https://en.wikipedia.org/wiki/Lionel_Messi" target="_blank" rel="noopener">Messi</a></figcaption></figure>
                <figure><div data-art="Satoru Gojo|Jujutsu Kaisen">✦</div><figcaption>Gojo</figcaption></figure>
                <figure><div data-wiki="Zendaya">🎬</div><figcaption><a href="https://en.wikipedia.org/wiki/Zendaya" target="_blank" rel="noopener">Zendaya</a></figcaption></figure>
            </div>

        </section>


        <section class="stats-grid">

            <div class="stat-card">
                <span class="stat-icon">📝</span>
                <span class="stat-number">0</span>
                <span class="stat-label">Quizzes created</span>
            </div>

            <div class="stat-card">
                <span class="stat-icon">🎮</span>
                <span class="stat-number">0</span>
                <span class="stat-label">Quizzes played</span>
            </div>

            <div class="stat-card">
                <span class="stat-icon">👥</span>
                <span class="stat-number">0</span>
                <span class="stat-label">Friends</span>
            </div>

            <div class="stat-card">
                <span class="stat-icon">🏆</span>
                <span class="stat-number">0</span>
                <span class="stat-label">Achievements</span>
            </div>

        </section>


        <section class="content-section">

            ${sectionHeading(
                "Trending quizzes",
                "See what people are playing right now.",
                `<button class="text-button"
                    data-navigate="explore">Explore all →</button>`
            )}

            ${quizGrid([quizzes[2], quizzes[3], quizzes[5]])}

        </section>


        <section class="content-section">

            ${sectionHeading(
                "Discover something new",
                "Find quizzes that match your interests."
            )}

            <div class="category-grid">
                ${categoryCard("🎌", "Anime")}
                ${categoryCard("🎬", "Movies & TV")}
                ${categoryCard("⚽", "Sports")}
                ${categoryCard("🎮", "Gaming")}
                ${categoryCard("❤️", "Love")}
                ${categoryCard("🇳🇬", "Naija Life")}
            </div>

        </section>

    `;
}
/* ==========================================
   EXPLORE PAGE
========================================== */

function renderExplore() {
    view.innerHTML = `
        <div class="page-header">
            <span class="eyebrow">DISCOVER</span>
            <h1>Explore<span class="accent">.</span></h1>
            <p>Find quizzes, test your knowledge and challenge yourself.</p>
        </div>

        <div class="explore-search">
            <span>⌕</span>
            <input
                type="search"
                id="explore-search-input"
                placeholder="Search quizzes or categories..."
            >
        </div>

        <section class="content-section">
            ${sectionHeading(
                "Popular categories",
                "Choose a category and start exploring."
            )}

            <div class="category-grid">
                ${categoryCard("🎌", "Anime")}
                ${categoryCard("🎬", "Movies & TV")}
                ${categoryCard("⚽", "Sports")}
                ${categoryCard("🎮", "Gaming")}
                ${categoryCard("🧠", "Science")}
                ${categoryCard("🌍", "General Knowledge")}
                ${categoryCard("❤️", "Love")}
                ${categoryCard("🇳🇬", "Naija Life")}
            </div>
        </section>

        <section class="content-section">
            <div id="explore-results">
                ${sectionHeading(
                    "All quizzes",
                    "Popular quizzes from the Vlyne community."
                )}
                ${quizGrid(quizzes)}
            </div>
        </section>
    `;

    document.getElementById("explore-search-input")
        ?.addEventListener("input", event => {
            filterExplore(event.target.value);
        });
}


function filterExplore(query) {
    const search = query.toLowerCase().trim();

    const results = quizzes.filter(quiz =>
        quiz.title.toLowerCase().includes(search) ||
        quiz.category.toLowerCase().includes(search)
    );

    const container = document.getElementById("explore-results");

    if (!container) return;

    container.innerHTML = `
        ${sectionHeading(
            "Search results",
            `${results.length} quizzes found.`
        )}
        ${quizGrid(results)}
    `;
    loadCardArt();
}


/* ==========================================
   FRIENDS PAGE
========================================== */

function renderFriends() {
    view.innerHTML = `
        <div class="page-header">
            <span class="eyebrow">YOUR COMMUNITY</span>
            <h1>Friends<span class="accent">.</span></h1>
            <p>Connect with people and challenge them on Vlyne.</p>
        </div>

        <div class="feature-banner">
            <div>
                <h2>Your people make the game better.</h2>
                <p>
                    Find friends, send requests and compete
                    with people you know.
                </p>
            </div>
            <div class="feature-banner-icon">👥</div>
        </div>

        <section class="content-section">
            ${sectionHeading(
                "Find people",
                "Search for people by their username."
            )}

            <div class="explore-search">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search usernames..."
                    id="friend-search"
                >
            </div>
        </section>

        <div class="empty-state">
            <div class="empty-icon">🤝</div>
            <h3>Your friends list is waiting.</h3>
            <p>
                Friend discovery and friend requests
                will be connected when accounts are implemented.
            </p>
        </div>
    `;
}


/* ==========================================
   NOTIFICATIONS PAGE
========================================== */

function renderNotifications() {
    view.innerHTML = `
        <div class="page-header">
            <span class="eyebrow">STAY UPDATED</span>
            <h1>Notifications<span class="accent">.</span></h1>
            <p>Everything happening around your Vlyne account.</p>
        </div>

        <div class="empty-state">
            <div class="empty-icon">🔔</div>
            <h3>You're all caught up.</h3>
            <p>
                Friend requests, quiz challenges and activity
                notifications will appear here.
            </p>
        </div>
    `;
}


/* ==========================================
   PROFILE PAGE
========================================== */

function renderProfile() {
    const name = getName();
    const username = name.toLowerCase().replace(/\s+/g, "");

    view.innerHTML = `
        <div class="page-header">
            <span class="eyebrow">YOUR SPACE</span>
            <h1>My Profile<span class="accent">.</span></h1>
            <p>Your identity and activity on Vlyne.</p>
        </div>

        <div class="profile-card">
            <div class="profile-avatar-large">
                ${escapeHTML(getInitials(name))}
            </div>

            <div class="profile-details">
                <h2>${escapeHTML(name)}</h2>
                <p>@${escapeHTML(username)}</p>
                <span class="profile-status">New to Vlyne</span>
            </div>

            <button class="btn btn-secondary"
                data-toast="Profile editing is coming soon.">
                Edit profile
            </button>
        </div>

        <section class="content-section">
            ${sectionHeading(
                "Your activity",
                "Your quizzes and achievements will appear here."
            )}

            <div class="stats-grid">
                <div class="stat-card">
                    <span class="stat-number">0</span>
                    <span class="stat-label">Created</span>
                </div>

                <div class="stat-card">
                    <span class="stat-number">0</span>
                    <span class="stat-label">Played</span>
                </div>

                <div class="stat-card">
                    <span class="stat-number">0</span>
                    <span class="stat-label">Friends</span>
                </div>
            </div>
        </section>
    `;
}


/* ==========================================
   ANIME QUIZ — QUESTION BANK HELPERS
========================================== */

function getDifficultyCount(difficulty) {
    return validAnimeQuestions.filter(
        question => question.difficulty === difficulty
    ).length;
}


function getDifficultyPool() {
    return validAnimeQuestions.filter(question =>
        animeQuizState.settings.difficulties.includes(
            question.difficulty
        )
    );
}


function getSelectedPool() {
    const { difficulties: chosen, sections } = animeQuizState.settings;

    return chosen.flatMap(difficulty => {
        const all = validAnimeQuestions.filter(q => q.difficulty === difficulty);
        const picked = sections[difficulty] || [];
        if (!picked.length) return all; // no section ticked = whole level
        const last = getSectionCounts(difficulty);
        return picked.flatMap(n => all.slice((n - 1) * 50, n === last ? all.length : n * 50));
    });
}


function getSectionCounts(difficulty) {
    // A small remainder joins the last section
    return Math.max(1, Math.round(getDifficultyCount(difficulty) / 50));
}


/* ==========================================
   ANIME QUIZ — SETUP SCREEN
========================================== */

function renderAnimeSetup() {
    stopAnimeTimer();

    animeQuizState.mode = "setup";

    const totalAvailable = validAnimeQuestions.length;

    // Automatically select every section for active difficulties.
    renderAnimeSectionOptions();

    view.innerHTML = `
        <section class="anime-setup">

            <div class="anime-setup-hero">
                <div class="hero-face" data-art="Satoru Gojo|Jujutsu Kaisen"></div>
                <span class="anime-eyebrow">VLYNE ORIGINAL</span>

                <h1>
                    ANIME <span>UNIVERSE</span>
                </h1>

                <p>
                    Test your knowledge. Discover your level.
                    Prove how much anime you really know.
                </p>

                <div class="anime-bank-count">
                    <strong>${totalAvailable.toLocaleString()}</strong>
                    <span>QUESTIONS AVAILABLE</span>
                </div>
            </div>

            <div class="anime-setup-content">

                <div class="anime-setup-heading">
                    <h2>Select difficulty</h2>
                    <p><strong>Step 1:</strong> tap a level to tick it. Tap again to untick. You can pick several.</p>
                </div>

                <div class="anime-difficulty-grid">
                    ${difficulties.map(difficulty => {
                        const active =
                            animeQuizState.settings.difficulties.includes(difficulty);

                        return `
                            <button
                                class="anime-difficulty-card ${active ? "active" : ""}"
                                data-anime-difficulty="${difficulty}">

                                <strong>${difficultyLabels[difficulty]}</strong>
                                <span>${getDifficultyCount(difficulty)} questions</span>

                            </button>
                        `;
                    }).join("")}
                </div>

                <div class="anime-setup-heading">
                    <h2>Sections</h2>
                    <p><strong>Step 2 (optional):</strong> tap the sections you want. Leave them unticked to use the whole level.</p>
                </div>
                <div id="anime-section-options">${renderAnimeSectionOptions()}</div>

                <div class="anime-setup-heading">
                    <h2>Number of questions</h2>
                    <p><strong>Step 3:</strong> tap how many questions you want.</p>
                </div>

                <div class="anime-attempt-grid">
                    ${[50, 100, 200, 500, 1000].map(amount => `
                        <button
                            class="anime-attempt-option ${
                                animeQuizState.settings.amount === amount ? "active" : ""
                            }"
                            data-anime-amount="${amount}">
                            ${amount.toLocaleString()}
                        </button>
                    `).join("")}
                </div>

                <div id="anime-start-summary">
                    ${renderAnimeStartSummary()}
                </div>

                <div class="anime-start-area">
                    <button
                        class="btn btn-primary anime-start-button"
                        data-anime-start>
                        START QUIZ →
                    </button>
                </div>

            </div>
        </section>
    `;
}


function renderAnimeSectionOptions() {
    return difficulties.map(difficulty => {
        if (!animeQuizState.settings.difficulties.includes(difficulty)) {
            return "";
        }

        const count = getDifficultyCount(difficulty);
        const sectionCount = getSectionCounts(difficulty);

        if (!sectionCount) return "";

        let selected = animeQuizState.settings.sections[difficulty];

        if (!selected) selected = [];

        animeQuizState.settings.sections[difficulty] = selected;

        return `
            <div class="anime-section-group">

                <h3>${difficultyLabels[difficulty]}</h3>

                <div class="anime-section-buttons">

                    ${Array.from({ length: sectionCount }, (_, index) => {
                        const section = index + 1;
                        const active = selected.includes(section);
                        const start = (section - 1) * 50 + 1;
                        const end = section === sectionCount ? count : section * 50;

                        return `
                            <button
                                class="anime-section-option ${active ? "active" : ""}"
                                data-anime-section="${difficulty}:${section}">

                                ${start}–${end}

                            </button>
                        `;
                    }).join("")}

                </div>

            </div>
        `;
    }).join("");
}


function renderAnimeStartSummary() {
    const pool = getSelectedPool();

    const amount = animeQuizState.settings.amount;

    const possible = Math.min(amount, pool.length);
    if (!pool.length || !amount) {
        return `<div class="anime-start-summary"><strong>${!pool.length ? "Tick at least one level to begin." : "Now choose how many questions."}</strong></div>`;
    }

    return `
        <div class="anime-start-summary">

            <span>
                ${pool.length.toLocaleString()} questions available
            </span>

            <strong>
                ${possible.toLocaleString()} questions in this attempt
            </strong>

            ${pool.length === 0
                ? `<p>Select at least one difficulty and section.</p>`
                : amount > pool.length
                    ? `<p>Your attempt will use all ${pool.length} available questions.</p>`
                    : `<p>Your questions will be randomized.</p>`
            }

        </div>
    `;
}


function refreshAnimeSetup() {
    const sections = document.getElementById("anime-section-options");
    const summary = document.getElementById("anime-start-summary");

    if (sections) {
        sections.innerHTML = renderAnimeSectionOptions();
    }

    if (summary) {
        summary.innerHTML = renderAnimeStartSummary();
    }

    document.querySelectorAll("[data-anime-difficulty]")
        .forEach(button => {
            button.classList.toggle(
                "active",
                animeQuizState.settings.difficulties.includes(
                    button.dataset.animeDifficulty
                )
            );
        });

    document.querySelectorAll("[data-anime-amount]")
        .forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.animeAmount) ===
                    animeQuizState.settings.amount
            );
        });
}


/* ==========================================
   ANIME QUIZ — START ATTEMPT
========================================== */

function startAnimeQuiz() {
    const pool = getSelectedPool();

    if (!pool.length) {
        showToast("Tick at least one level first.");
        return;
    }
    if (!animeQuizState.settings.amount) {
        showToast("Choose how many questions.");
        return;
    }

    const amount = Math.min(
        animeQuizState.settings.amount,
        pool.length
    );

    animeQuizState.questions = shuffleArray(pool).slice(0, amount).map(question => {
        const order = shuffleArray([0, 1, 2, 3]);
        return {
            ...question,
            options: order.map(i => question.options[i]),
            answer: order.indexOf(question.answer)
        };
    });

    animeQuizState.index = 0;
    animeQuizState.score = 0;
    animeQuizState.answered = false;
    animeQuizState.selected = null;
    animeQuizState.answers = [];
    animeQuizState.mode = "playing";
    animeQuizState.startedAt = Date.now();

    animeQuizState.timerEnabled =
        document.getElementById("anime-timer-toggle")?.checked || false;

    animeQuizState.timerSeconds = Number(
        document.getElementById("anime-timer-duration")?.value || 20
    );

    animeQuizState.timeLeft = animeQuizState.timerSeconds;

    renderAnimeQuiz();
}


/* ==========================================
   ANIME QUIZ — TIMER
========================================== */

function stopAnimeTimer() {
    if (animeQuizState.timerInterval) {
        clearInterval(animeQuizState.timerInterval);
        animeQuizState.timerInterval = null;
    }
}


function startAnimeTimer() {
    stopAnimeTimer();

    if (!animeQuizState.timerEnabled) return;

    animeQuizState.timeLeft = animeQuizState.timerSeconds;

    animeQuizState.timerInterval = setInterval(() => {
        if (animeQuizState.mode !== "playing" ||
            animeQuizState.answered) {
            stopAnimeTimer();
            return;
        }

        animeQuizState.timeLeft--;

        const timer = document.getElementById("anime-timer-value");

        if (timer) {
            timer.textContent = animeQuizState.timeLeft;
        }

        if (animeQuizState.timeLeft <= 0) {
            stopAnimeTimer();

            animeQuizState.answered = true;
            animeQuizState.selected = -1;

            animeQuizState.answers.push({
                question: animeQuizState.questions[animeQuizState.index],
                selected: -1,
                correct: false,
                timedOut: true
            });

            renderAnimeQuiz();
        }

    }, 1000);
}


/* ==========================================
   ANIME QUIZ — GAME SCREEN
========================================== */

function renderAnimeQuiz() {
    stopAnimeTimer();

    animeQuizState.mode = "playing";

    const total = animeQuizState.questions.length;
    const index = animeQuizState.index;

    if (!total) {
        renderAnimeSetup();
        return;
    }

    if (index >= total) {
        renderAnimeResults();
        return;
    }

    const question = animeQuizState.questions[index];

    const progress = ((index + 1) / total) * 100;

    const percentage = Math.round(
        (animeQuizState.score / total) * 100
    );

    view.innerHTML = `
        <section class="anime-game">

            <div class="anime-game-top">

                <button class="anime-back" data-anime-exit>
                    ← Exit
                </button>

                <span>VLYNE ANIME CHALLENGE</span>

                <button class="anime-back" data-anime-pause>
                    Settings
                </button>

            </div>


            <div class="anime-game-header">

                <span class="anime-eyebrow">
                    ${escapeHTML(difficultyLabels[question.difficulty] || question.difficulty)}
                    ${question.anime ? ` · ${escapeHTML(question.anime)}` : ""}
                </span>

                <h1>
                    ANIME KNOWLEDGE
                    <span>.</span>
                </h1>

                <p>
                    Question ${index + 1} of ${total}
                </p>

            </div>


            <div class="anime-progress-info">

                <span>
                    QUESTION ${String(index + 1).padStart(3, "0")}
                    / ${total}
                </span>

                <span>
                    ${animeQuizState.score} POINTS
                </span>

                ${animeQuizState.timerEnabled ? `
                    <span>
                        ⏱ <strong id="anime-timer-value">
                            ${animeQuizState.timeLeft}
                        </strong>s
                    </span>
                ` : ""}

            </div>


            <div class="anime-progress">
                <div style="width:${progress}%"></div>
            </div>


            <article class="anime-question-card">

                <div class="anime-character-area"
                    id="anime-character-area">

                    <div class="anime-character-placeholder">
                        <span>✦</span>
                        <strong>
                            ${escapeHTML(question.character || question.anime || "ANIME")}
                        </strong>
                        <small>ANIME UNIVERSE</small>
                    </div>

                </div>


                <span class="anime-question-number">
                    QUESTION ${String(index + 1).padStart(3, "0")}
                </span>

                <h2>${escapeHTML(question.question)}</h2>


                <div class="anime-options">

                    ${question.options.map((option, i) => {
                        let stateClass = "";

                        if (animeQuizState.answered) {
                            if (i === question.answer) {
                                stateClass = "answer-correct";
                            } else if (i === animeQuizState.selected) {
                                stateClass = "answer-wrong";
                            }
                        }

                        return `
                            <button
                                class="anime-option ${stateClass}"
                                data-anime-answer="${i}"
                                ${animeQuizState.answered ? "disabled" : ""}>

                                <span class="anime-option-letter">
                                    ${String.fromCharCode(65 + i)}
                                </span>

                                <span>${escapeHTML(option)}</span>

                                <span class="anime-option-check">
                                    ${animeQuizState.answered && i === question.answer ? "✓" : ""}
                                    ${animeQuizState.answered && i === animeQuizState.selected && i !== question.answer ? "✕" : ""}
                                </span>

                            </button>
                        `;
                    }).join("")}

                </div>


                ${animeQuizState.answered ? `

                    <div class="anime-feedback">

                        <strong>
                            ${animeQuizState.selected === question.answer
                                ? "CORRECT — EXCELLENT"
                                : animeQuizState.selected === -1
                                    ? "TIME IS UP"
                                    : "NOT QUITE — KEEP GOING"}
                        </strong>

                        <p>
                            ${escapeHTML(question.explanation || "Keep learning and improving your anime knowledge.")}
                        </p>

                        <button class="btn btn-primary"
                            data-anime-next>

                            ${index === total - 1
                                ? "VIEW RESULTS →"
                                : "NEXT QUESTION →"}

                        </button>

                    </div>

                ` : ""}

            </article>


            <div class="anime-game-footer">
                <span>${percentage}% current accuracy</span>
                <span>${total - index - 1} questions remaining</span>
            </div>

        </section>
    `;

    loadAnimeCharacterArtwork(question);

    if (!animeQuizState.answered) {
        startAnimeTimer();
    }
}


/* ==========================================
   ANIME CHARACTER ARTWORK
========================================== */
// Jikan closed on 1 Oct 2026, so artwork now comes from AniList
async function findCharacterImage(character, anime) {
    const key = `${anime}-${character}`.toLowerCase();
    if (animeImageCache[key]) return animeImageCache[key];

    const query = `query ($s: String) { Page(perPage: 15) {
        characters(search: $s, sort: FAVOURITES_DESC) {
            name { full alternative } image { large }
            media(perPage: 8, sort: POPULARITY_DESC) { nodes { title { romaji english } } }
        } } }`;
    const ask = () => fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ query, variables: { s: character } })
    });

    let response = await ask();
    for (let tries = 0; response.status === 429 && tries < 2; tries++) {
        await new Promise(done => setTimeout(done, 4000));
        response = await ask();
    }
    if (!response.ok) throw new Error(`Image API returned ${response.status}`);

    const found = (await response.json()).data?.Page?.characters || [];
    const words = text => nameKey(String(text || "").replace(/ou|uu/gi, m => m[0])).split(" ");
    const wanted = words(character);
    const names = item => [item.name.full, ...(item.name.alternative || [])];
    const plain = text => String(text || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const show = plain(anime.split(":")[0]);
    const sameShow = item => show && item.media.nodes.some(node =>
        plain(node.title.english).includes(show) || plain(node.title.romaji).includes(show));
    const exact = item => names(item).some(n => words(n).join() === wanted.join());
    const partial = item => names(item).some(n => wanted.every(w => words(n).includes(w)));

    // Prefer the right show; never accept a different name
    const match = found.find(i => exact(i) && sameShow(i))
        || found.find(i => partial(i) && sameShow(i))
        || found.find(exact);

    const url = match?.image?.large;
    if (!url || url.endsWith("default.jpg")) return null;

    animeImageCache[key] = url;
    try { localStorage.setItem("vlyne_art_v2", JSON.stringify(animeImageCache)); } catch {}
    return url;
}

async function fillArt(area, character, anime) {
    try {
        const url = await findCharacterImage(character, anime);
        if (!url || !area.isConnected) return;
        const img = new Image();
        img.className = "anime-character-image";
        img.alt = character;
        img.onload = () => { if (area.isConnected) area.replaceChildren(img); };
        img.src = url;
    } catch (error) {
        console.warn(`Could not load ${character}:`, error);
    }
}

function loadAnimeCharacterArtwork(question) {
    const area = document.getElementById("anime-character-area");
    if (area && question.character) fillArt(area, question.character, question.anime || "");
}

async function fillPhoto(area, title) {
    try {
        const response = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        const url = (await response.json()).thumbnail?.source;
        if (!url || !area.isConnected) return;
        const img = new Image();
        img.className = "anime-character-image";
        img.alt = title;
        img.onload = () => { if (area.isConnected) area.replaceChildren(img); };
        img.src = url;
    } catch (error) {
        console.warn(`Could not load ${title}:`, error);
    }
}

function loadCardArt() {
    view.querySelectorAll("[data-wiki]").forEach(area => fillPhoto(area, area.dataset.wiki));
    view.querySelectorAll("[data-art]").forEach(area => {
        const [character, anime] = area.dataset.art.split("|");
        fillArt(area, character, anime);
    });
}


/* ==========================================
   ANIME QUIZ — ANSWER HANDLER
========================================== */

function answerAnimeQuestion(answer) {
    if (animeQuizState.answered) return;

    const question =
        animeQuizState.questions[animeQuizState.index];

    if (!question) return;

    if (answer < 0 || answer >= question.options.length) return;

    stopAnimeTimer();

    animeQuizState.answered = true;
    animeQuizState.selected = answer;

    const correct = answer === question.answer;

    if (correct) {
        animeQuizState.score++;
    }

    animeQuizState.answers.push({
        question,
        selected: answer,
        correct,
        timedOut: false
    });

    renderAnimeQuiz();
}


function nextAnimeQuestion() {
    if (!animeQuizState.answered) return;

    animeQuizState.index++;
    animeQuizState.answered = false;
    animeQuizState.selected = null;
    animeQuizState.timeLeft = animeQuizState.timerSeconds;

    if (animeQuizState.index >= animeQuizState.questions.length) {
        renderAnimeResults();
        return;
    }

    renderAnimeQuiz();
}
/* ==========================================
   ANIME QUIZ RESULTS
========================================== */

function renderAnimeResults() {
    stopAnimeTimer();

    const total = animeQuizState.questions.length;
    const correct = animeQuizState.score;
    const wrong = total - correct;
    const percentage = total ? Math.round((correct / total) * 100) : 0;

    const elapsed = Math.floor((Date.now() - animeQuizState.startedAt) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    const duration = `${minutes}:${String(seconds).padStart(2, "0")}`;

    const grade =
        percentage >= 90 ? "LEGENDARY PERFORMANCE" :
        percentage >= 75 ? "EXCELLENT PERFORMANCE" :
        percentage >= 60 ? "GREAT EFFORT" :
        percentage >= 40 ? "KEEP TRAINING" :
        "BEGINNER LEVEL";

    const difficultyBreakdown = difficulties.map(difficulty => {
        const entries = animeQuizState.answers.filter(
            item => item.question.difficulty === difficulty
        );

        const correctAnswers = entries.filter(item => item.correct).length;

        return {
            difficulty,
            total: entries.length,
            correct: correctAnswers
        };
    }).filter(item => item.total > 0);

    view.innerHTML = `
        <section class="anime-results">

            <div class="anime-results-header">
                <span class="eyebrow">QUIZ COMPLETED</span>
                <h1>${grade}</h1>
                <p>You have completed your anime challenge.</p>
            </div>

            <div class="anime-score-card">
                <div class="anime-score-circle">
                    <strong>${percentage}%</strong>
                    <span>YOUR SCORE</span>
                </div>

                <div class="anime-score-details">
                    <div>
                        <strong>${correct}</strong>
                        <span>Correct</span>
                    </div>

                    <div>
                        <strong>${wrong}</strong>
                        <span>Incorrect</span>
                    </div>

                    <div>
                        <strong>${total}</strong>
                        <span>Questions</span>
                    </div>

                    <div>
                        <strong>${duration}</strong>
                        <span>Time</span>
                    </div>
                </div>
            </div>

            <div class="anime-results-breakdown">
                <h2>Difficulty Breakdown</h2>

                ${difficultyBreakdown.map(item => `
                    <div class="anime-breakdown-row">
                        <div>
                            <strong>${difficultyLabels[item.difficulty]}</strong>
                            <span>${item.correct}/${item.total} correct</span>
                        </div>

                        <div class="anime-breakdown-track">
                            <div style="width:${item.total ? (item.correct / item.total) * 100 : 0}%"></div>
                        </div>
                    </div>
                `).join("")}
            </div>

            <div class="anime-review">
                <h2>Answer Review</h2>

                ${animeQuizState.answers.map((item, index) => {
                    const question = item.question;
                    const correctAnswer = question.options[question.answer];

                    return `
                        <details class="anime-review-item">
                            <summary>
                                <span>${index + 1}. ${escapeHTML(question.question)}</span>
                                <strong class="${item.correct ? "correct" : "incorrect"}">
                                    ${item.correct ? "Correct" : "Incorrect"}
                                </strong>
                            </summary>

                            <div class="anime-review-content">
                                <p>
                                    <strong>Your answer:</strong>
                                    ${item.selected === null
                                        ? "No answer"
                                        : escapeHTML(question.options[item.selected])}
                                </p>

                                <p>
                                    <strong>Correct answer:</strong>
                                    ${escapeHTML(correctAnswer)}
                                </p>

                                <p>
                                    <strong>Explanation:</strong>
                                    ${escapeHTML(question.explanation)}
                                </p>

                                <small>
                                    ${escapeHTML(question.anime)} —
                                    ${escapeHTML(question.character)}
                                </small>
                            </div>
                        </details>
                    `;
                }).join("")}
            </div>

            <div class="anime-results-actions">
                <button class="primary-button" data-anime-restart>
                    Try Again
                </button>

                <button class="secondary-button" data-anime-setup>
                    New Challenge
                </button>

                <button class="secondary-button" data-anime-share>
                    Share Results
                </button>

                <button class="text-button" data-anime-exit>
                    Return Home
                </button>
            </div>

        </section>
    `;

    localStorage.setItem(
        "vlyne_anime_last_score",
        JSON.stringify({
            score: correct,
            total,
            percentage,
            date: new Date().toISOString()
        })
    );
}


/* ==========================================
   SHARE RESULTS
========================================== */

async function shareAnimeResults() {
    const total = animeQuizState.questions.length;
    const correct = animeQuizState.score;
    const percentage = total
        ? Math.round((correct / total) * 100)
        : 0;

    const message =
        `I scored ${correct}/${total} (${percentage}%) in the Vlyne Anime Quiz! Can you beat my score?`;

    try {
        if (navigator.share) {
            await navigator.share({
                title: "My Vlyne Anime Quiz Result",
                text: message,
                url: window.location.href
            });
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(message);
            showToast("Result copied to clipboard!");
        } else {
            showToast("Sharing is not supported on this browser.");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            showToast("Unable to share results.");
        }
    }
}


/* ==========================================
   GLOBAL CLICK HANDLER
========================================== */

document.addEventListener("click", event => {
    const target = event.target.closest("button, a, [data-category], [data-play-quiz]");

    if (!target) return;

    /* Navigation */
    const route = target.dataset.navigate || target.dataset.route;

    if (route) {
        event.preventDefault();
        navigate(route);
        return;
    }

    /* Category selection */
    if (target.dataset.category) {
        event.preventDefault();

        const category = target.dataset.category;

        navigate("explore");

        const searchInput = document.getElementById("global-search");

        if (searchInput) {
            searchInput.value = category;
            filterExplore(category);
        }

        return;
    }

    /* Open quiz */
    if (target.hasAttribute("data-play-quiz")) {
        event.preventDefault();
        navigate("quiz");
        return;
    }

    /* Difficulty selection */
    if (target.hasAttribute("data-anime-difficulty")) {
        const difficulty = target.dataset.animeDifficulty;

        if (!difficulties.includes(difficulty)) return;

        const selected = animeQuizState.settings.difficulties;
        const index = selected.indexOf(difficulty);

        if (index >= 0) {
            selected.splice(index, 1);
        } else {
            selected.push(difficulty);
        }

        refreshAnimeSetup();
        return;
    }

    /* Section selection */
    if (target.hasAttribute("data-anime-section")) {
        const [difficulty, section] = target.dataset.animeSection.split(":");

        if (!animeQuizState.settings.sections[difficulty]) {
            animeQuizState.settings.sections[difficulty] = [];
        }

        const sections = animeQuizState.settings.sections[difficulty];
        const index = sections.indexOf(Number(section));

        if (index >= 0) {
            sections.splice(index, 1);
        } else {
            sections.push(Number(section));
        }

        refreshAnimeSetup();
        return;
    }

    /* Attempt amount */
    if (target.hasAttribute("data-anime-amount")) {
        animeQuizState.settings.amount = Number(target.dataset.animeAmount);
        refreshAnimeSetup();
        return;
    }

    /* Start quiz */
    if (target.hasAttribute("data-anime-start")) {
        startAnimeQuiz();
        return;
    }

    /* Answer question */
    if (target.hasAttribute("data-anime-answer")) {
        answerAnimeQuestion(Number(target.dataset.animeAnswer));
        return;
    }

    /* Next question */
    if (target.hasAttribute("data-anime-next")) {
        nextAnimeQuestion();
        return;
    }

    /* Restart same challenge */
    if (target.hasAttribute("data-anime-restart")) {
        startAnimeQuiz();
        return;
    }

    /* Return to setup */
    if (target.hasAttribute("data-anime-setup")) {
        stopAnimeTimer();
        renderAnimeSetup();
        return;
    }

    /* Exit quiz */
    if (target.hasAttribute("data-anime-exit")) {
        stopAnimeTimer();
        navigate("home");
        return;
    }

    /* Share results */
    if (target.hasAttribute("data-anime-share")) {
        shareAnimeResults();
        return;
    }

    /* Custom attempt amount */
    if (target.hasAttribute("data-anime-custom-amount")) {
        const input = document.getElementById("anime-custom-amount");
        const amount = Number(input?.value);

        if (!Number.isInteger(amount) || amount < 1 || amount > 1000) {
            showToast("Enter an amount between 1 and 1000.");
            return;
        }

        animeQuizState.settings.amount = amount;
        refreshAnimeSetup();
        return;
    }

    /* General toast buttons */
    if (target.hasAttribute("data-toast")) {
        showToast(target.dataset.toast);
    }
});


/* ==========================================
   SEARCH
========================================== */

const globalSearch = document.getElementById("global-search");

if (globalSearch) {
    globalSearch.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;

        event.preventDefault();

        const query = globalSearch.value.trim();

        navigate("explore");

        filterExplore(query);
    });
}


/* ==========================================
   AUTHENTICATION
========================================== */

if (authForm) {
    authForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = displayNameInput?.value.trim();

        if (!name) {
            showToast("Enter your display name.");
            return;
        }

        localStorage.setItem("vlyne_name", name);

        if (authModal) {
            authModal.classList.remove("active");
            authModal.style.display = "none";
        }

        updateUserDisplay();
        renderPage(currentRoute);

        showToast(`Welcome to Vlyne, ${name}.`);
    });
}


/* ==========================================
   SIGN IN / PROFILE / MENU
========================================== */

document.addEventListener("click", event => {
    const signIn = event.target.closest("[data-signin]");

    if (signIn && authModal) {
        authModal.style.display = "flex";
        authModal.classList.add("active");
        return;
    }

    const profile = event.target.closest("[data-profile]");

    if (profile) {
        navigate("profile");
        return;
    }

    const notifications = event.target.closest("[data-notifications]");

    if (notifications) {
        navigate("notifications");
        return;
    }

    const menu = event.target.closest("#mobile-menu");

    if (menu) {
        document.getElementById("sidebar")?.classList.toggle("open");
    }
});


/* ==========================================
   ROUTING
========================================== */

function handleRouting() {
    const hash = window.location.hash.replace("#", "").trim();

    if (
        hash === "new" ||
        hash.startsWith("q=") ||
        hash.startsWith("d=")
    ) {
        window.location.href = "classic.html" + window.location.hash;
        return;
    }

    const validRoutes = [
        "home",
        "explore",
        "friends",
        "notifications",
        "profile",
        "quiz"
    ];

    const route = validRoutes.includes(hash) ? hash : "home";

    currentRoute = route;

    renderPage(route);
}


window.addEventListener("hashchange", handleRouting);


/* ==========================================
   INITIALIZATION
========================================== */

updateUserDisplay();

if (!getName() && authModal) {
    authModal.style.display = "flex";
    authModal.classList.add("active");
}

handleRouting();

console.log("Vlyne application initialized.");
console.log("Anime question bank:", validAnimeQuestions.length);
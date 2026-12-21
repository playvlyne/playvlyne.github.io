/* ==========================================
   VLYNE — APPLICATION CORE
   Clean replacement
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

        default:
            renderHome();
    }
}


/* ==========================================
   COMPONENTS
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
                <path d="M0 230 L120 105 L205 220 L310 65 L450 230 L520 145 L600 230Z"
                    fill="#32215f"/>
                <path d="M0 250 L170 175 L260 250 L390 155 L510 250Z"
                    fill="#17102e"/>
                <path d="M245 270 L275 145 L310 115 L345 145 L375 270Z"
                    fill="#0b0918"/>
                <path d="M270 153 L290 100 L320 100 L350 153 L329 177 L290 177Z"
                    fill="#f3c5ad"/>
                <path d="M260 145 L285 88 L335 95 L357 155 L326 128 L298 132 L273 165Z"
                    fill="#171020"/>
                <path d="M285 145 L300 139 M326 145 L340 139"
                    stroke="#1a102b" stroke-width="5" stroke-linecap="round"/>
                <path d="M304 166 L322 166" stroke="#a34c77" stroke-width="3"/>
                <path d="M290 185 L325 185 L350 270 L260 270Z"
                    fill="#8b4dce"/>
                <path d="M310 185 L310 265" stroke="#e5b8ff" stroke-width="4"/>
                <path d="M80 50 L88 70 L108 78 L88 86 L80 106 L72 86 L52 78 L72 70Z"
                    fill="#fff" opacity=".8"/>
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
                <path d="M0 160 Q150 100 300 155 T600 140 V270 H0Z"
                    fill="#123b36"/>
                <path d="M0 195 Q150 145 300 195 T600 180 V270 H0Z"
                    fill="#1a6249"/>
                <path d="M0 225 Q150 175 300 225 T600 210"
                    fill="none" stroke="#62d69b" stroke-width="2" opacity=".5"/>
                <path d="M300 160 V270 M210 215 H390"
                    stroke="#b8ff75" stroke-width="2" opacity=".55"/>
                <circle cx="300" cy="215" r="35" fill="none"
                    stroke="#b8ff75" stroke-width="2" opacity=".55"/>
                <path d="M65 270 L170 120 L235 270Z" fill="#b8ff75" opacity=".13"/>
                <circle cx="330" cy="130" r="54" fill="#fff" opacity=".12"/>
                <circle cx="330" cy="130" r="45" fill="#f4f4ed"/>
                <path d="M330 101 L351 116 L343 141 L317 141 L309 116Z"
                    fill="#172b28"/>
                <path d="M330 85 L309 94 L297 116 L309 116 L330 101 L351 116 L363 94Z"
                    fill="#172b28"/>
                <path d="M343 141 L365 151 L359 175 L330 175 L317 141Z"
                    fill="#172b28"/>
                <path d="M297 116 L276 130 L285 153 L309 141Z"
                    fill="#172b28"/>
                <path d="M365 116 L386 130 L375 153 L359 141Z"
                    fill="#172b28"/>
                <path d="M100 95 L100 165 M100 95 H155 M100 165 H155 M155 95 V165"
                    fill="none" stroke="#b8ff75" stroke-width="3" opacity=".6"/>
            </svg>
            <span class="art-caption">PROVE YOUR KNOWLEDGE</span>
        </div>`;
    }

    if (/movie|film|tv|series/.test(type)) {
        return `
        <div class="quiz-card-art art-movies">
            <span class="art-label">CINEMA COLLECTION</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="450" cy="100" r="100" fill="#ffad66" opacity=".12"/>
                <rect x="150" y="55" width="300" height="175" rx="12"
                    fill="#ffb45c" transform="rotate(-7 300 140)"/>
                <rect x="150" y="78" width="300" height="175" rx="12"
                    fill="#2b1638" stroke="#ffca82" stroke-width="3"
                    transform="rotate(4 300 160)"/>
                <path d="M150 95 L450 95" stroke="#ffca82" stroke-width="3"/>
                <path d="M170 58 L195 58 L205 95 L180 95Z
                    M220 58 L245 58 L255 95 L230 95Z
                    M270 58 L295 58 L305 95 L280 95Z
                    M320 58 L345 58 L355 95 L330 95Z
                    M370 58 L395 58 L405 95 L380 95Z"
                    fill="#ffca82" opacity=".8"/>
                <path d="M260 120 L260 205 L335 162Z" fill="#ffb45c"/>
                <circle cx="90" cy="70" r="5" fill="#fff"/>
                <circle cx="510" cy="190" r="7" fill="#ffca82"/>
                <path d="M90 140 L98 160 L118 168 L98 176 L90 196 L82 176 L62 168 L82 160Z"
                    fill="#ffca82"/>
            </svg>
            <span class="art-caption">HOW MUCH DO YOU KNOW?</span>
        </div>`;
    }

    if (/love|relationship|crush|friend/.test(type)) {
        return `
        <div class="quiz-card-art art-love">
            <span class="art-label">LOVE & CONNECTION</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="300" cy="135" r="115" fill="#ff7baf" opacity=".1"/>
                <path d="M300 225 C250 185 145 125 180 70
                    C210 25 275 55 300 100
                    C325 55 390 25 420 70
                    C455 125 350 185 300 225Z"
                    fill="#ff619c"/>
                <path d="M300 204 C265 174 190 125 207 85
                    C224 50 273 74 300 112
                    C327 74 376 50 393 85
                    C410 125 335 174 300 204Z"
                    fill="#ffb1ce"/>
                <path d="M100 70 L110 95 L135 105 L110 115 L100 140 L90 115 L65 105 L90 95Z"
                    fill="#fff" opacity=".9"/>
                <path d="M480 130 L488 150 L508 158 L488 166 L480 186 L472 166 L452 158 L472 150Z"
                    fill="#fff" opacity=".7"/>
                <circle cx="180" cy="200" r="8" fill="#ffb1ce"/>
                <circle cx="435" cy="55" r="6" fill="#fff"/>
                <circle cx="155" cy="45" r="4" fill="#fff"/>
            </svg>
            <span class="art-caption">HOW WELL DO YOU REALLY KNOW THEM?</span>
        </div>`;
    }

    if (/naija|nigeria/.test(type)) {
        return `
        <div class="quiz-card-art art-naija">
            <span class="art-label">NAIJA CULTURE</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="440" cy="85" r="58" fill="#a7ffba" opacity=".8"/>
                <path d="M0 210 L70 150 L135 210 L200 125 L280 210
                    L360 145 L435 210 L510 130 L600 210 V270 H0Z"
                    fill="#175c42"/>
                <path d="M0 230 L120 180 L200 230 L330 165 L430 230
                    L530 175 L600 220 V270 H0Z" fill="#0e392d"/>
                <rect x="230" y="110" width="115" height="125" rx="5"
                    fill="#f5f0df"/>
                <rect x="245" y="130" width="22" height="30" fill="#137a50"/>
                <rect x="280" y="130" width="22" height="30" fill="#137a50"/>
                <rect x="315" y="130" width="15" height="105" fill="#137a50"/>
                <path d="M215 110 L287 65 L360 110Z" fill="#137a50"/>
                <path d="M90 110 V230 M75 145 H105 M75 180 H105"
                    stroke="#a7ffba" stroke-width="5"/>
                <path d="M440 160 V230 M420 180 H460"
                    stroke="#a7ffba" stroke-width="5"/>
                <path d="M55 55 L65 80 L90 90 L65 100 L55 125 L45 100 L20 90 L45 80Z"
                    fill="#fff" opacity=".8"/>
            </svg>
            <span class="art-caption">HOW WELL DO YOU KNOW NAIJA?</span>
        </div>`;
    }

    if (/game|gaming/.test(type)) {
        return `
        <div class="quiz-card-art art-gaming">
            <span class="art-label">PLAYER ONE</span>
            <svg viewBox="0 0 600 270" aria-hidden="true">
                <circle cx="300" cy="135" r="120" fill="#a48aff" opacity=".1"/>
                <path d="M150 105 Q155 75 190 85 L410 85 Q445 75 450 105
                    L490 185 Q500 225 465 225 L410 205 L190 205
                    L135 225 Q100 225 110 185Z"
                    fill="#7652db" stroke="#cbbaff" stroke-width="5"/>
                <path d="M200 125 V180 M172 152 H228"
                    stroke="#fff" stroke-width="13" stroke-linecap="round"/>
                <circle cx="390" cy="135" r="12" fill="#ff85ba"/>
                <circle cx="420" cy="165" r="12" fill="#a7ffba"/>
                <circle cx="390" cy="195" r="6" fill="#fff"/>
                <path d="M300 90 L300 48 M280 65 L300 45 L320 65"
                    stroke="#cbbaff" stroke-width="5" fill="none"
                    stroke-linecap="round"/>
                <path d="M80 70 L90 95 L115 105 L90 115 L80 140 L70 115 L45 105 L70 95Z"
                    fill="#a7ffba"/>
                <path d="M500 45 L508 65 L528 73 L508 81 L500 101 L492 81 L472 73 L492 65Z"
                    fill="#ff85ba"/>
            </svg>
            <span class="art-caption">ARE YOU THE ULTIMATE PLAYER?</span>
        </div>`;
    }

    return `
    <div class="quiz-card-art art-general">
        <span class="art-label">TEST YOUR MIND</span>
        <svg viewBox="0 0 600 270" aria-hidden="true">
            <circle cx="300" cy="130" r="115" fill="#b6a0ff" opacity=".12"/>
            <path d="M300 45 C245 45 205 85 205 135
                C205 175 230 190 250 210 L350 210
                C370 190 395 175 395 135
                C395 85 355 45 300 45Z"
                fill="#b6a0ff"/>
            <path d="M300 45 C245 45 205 85 205 135
                C205 175 230 190 250 210 L300 210Z"
                fill="#8a68e9"/>
            <path d="M250 210 H350 M260 225 H340 M275 240 H325"
                stroke="#e1d6ff" stroke-width="9" stroke-linecap="round"/>
            <path d="M260 110 Q260 85 285 85 Q310 85 310 110
                Q310 130 290 140 L290 155"
                stroke="#fff" stroke-width="9" fill="none"
                stroke-linecap="round"/>
            <circle cx="290" cy="180" r="6" fill="#fff"/>
            <path d="M100 75 L110 100 L135 110 L110 120 L100 145 L90 120 L65 110 L90 100Z"
                fill="#fff" opacity=".9"/>
            <path d="M490 75 L498 95 L518 103 L498 111 L490 131 L482 111 L462 103 L482 95Z"
                fill="#b6a0ff"/>
        </svg>
        <span class="art-caption">LET'S SEE WHAT YOU KNOW</span>
    </div>`;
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
                    <span>${quiz.questions} questions</span>
                </div>

                <div class="quiz-card-footer">
                    <span>▶ ${quiz.plays.toLocaleString()} plays</span>

                    <button
                        class="btn btn-small btn-primary"
                        data-play-quiz="${escapeHTML(quiz.title)}">
                        Play
                    </button>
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
        <button class="category-card" data-category="${escapeHTML(name)}">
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

                <span class="eyebrow">
                    YOUR WORLD. YOUR QUIZZES.
                </span>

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

            <div class="welcome-decoration">
                <div class="decoration-card decoration-one">🧠</div>
                <div class="decoration-card decoration-two">⚡</div>
                <div class="decoration-card decoration-three">🎯</div>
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
                `<button class="text-button" data-navigate="explore">Explore all →</button>`
            )}

            ${quizGrid(quizzes.slice(0, 3))}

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

            <h1>
                Explore<span class="accent">.</span>
            </h1>

            <p>
                Find quizzes, test your knowledge and challenge yourself.
            </p>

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

    const input = document.getElementById("explore-search-input");

    input.addEventListener("input", () => {
        filterExplore(input.value);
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
}


/* ==========================================
   FRIENDS PAGE
========================================== */

function renderFriends() {
    view.innerHTML = `

        <div class="page-header">

            <span class="eyebrow">YOUR COMMUNITY</span>

            <h1>
                Friends<span class="accent">.</span>
            </h1>

            <p>
                Connect with people and challenge them on Vlyne.
            </p>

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

            <h1>
                Notifications<span class="accent">.</span>
            </h1>

            <p>
                Everything happening around your Vlyne account.
            </p>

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

            <h1>
                My Profile<span class="accent">.</span>
            </h1>

            <p>
                Your identity and activity on Vlyne.
            </p>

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
   CLICK HANDLER
========================================== */

document.addEventListener("click", event => {

    const navigation = event.target.closest("[data-navigate]");

    if (navigation) {
        navigate(navigation.dataset.navigate);
        return;
    }


    const category = event.target.closest("[data-category]");

    if (category) {
        navigate("explore");

        const input = document.getElementById("explore-search-input");

        if (input) {
            input.value = category.dataset.category;
            filterExplore(input.value);
        }

        return;
    }


    const playButton = event.target.closest("[data-play-quiz]");

    if (playButton) {
        showToast("Quiz integration is coming next.");
        return;
    }


    const toastButton = event.target.closest("[data-toast]");

    if (toastButton) {
        showToast(toastButton.dataset.toast);
    }

});


/* ==========================================
   GLOBAL SEARCH
========================================== */

document.getElementById("global-search")?.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        const query = event.target.value.trim();

        navigate("explore");

        const input = document.getElementById("explore-search-input");

        if (input) {
            input.value = query;
            filterExplore(query);
        }

    }

});


/* ==========================================
   WELCOME FORM
========================================== */

authForm?.addEventListener("submit", event => {

    event.preventDefault();

    const name = displayNameInput.value.trim();

    if (name.length < 2) {
        showToast("Please enter a name with at least 2 characters.");
        return;
    }

    localStorage.setItem("vlyne_name", name);

    authModal.close();

    updateUserDisplay();

    renderPage(currentRoute);

    showToast(`Welcome to Vlyne, ${name}.`);

});


/* ==========================================
   SIGN IN
========================================== */

document.getElementById("sign-in-nav")?.addEventListener("click", () => {

    if (authModal) {
        authModal.showModal();
    }

});


/* ==========================================
   PROFILE BUTTON
========================================== */

document.getElementById("top-profile")?.addEventListener("click", () => {
    navigate("profile");
});


/* ==========================================
   NOTIFICATIONS BUTTON
========================================== */

document.getElementById("top-notifications")?.addEventListener("click", () => {
    navigate("notifications");
});


/* ==========================================
   MOBILE MENU
========================================== */

document.getElementById("menu-toggle")?.addEventListener("click", () => {
    document.querySelector(".sidebar")?.classList.remove("open");
});


/* ==========================================
   ROUTING
========================================== */

function handleRouting() {

    const hash = window.location.hash.replace("#", "");

    if (
        hash === "new" ||
        hash.startsWith("q=") ||
        hash.startsWith("d=")
    ) {
        window.location.href = `classic.html#${hash}`;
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


window.addEventListener("hashchange", handleRouting);


/* ==========================================
   INITIALIZATION
========================================== */

updateUserDisplay();

if (!localStorage.getItem("vlyne_name")) {

    setTimeout(() => {
        authModal?.showModal();
    }, 500);

}

handleRouting();

console.log("Vlyne successfully initialized.");
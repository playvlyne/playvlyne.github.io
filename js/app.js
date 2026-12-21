/* =========================================
   VLYNE — APPLICATION CORE
   Interface and navigation foundation
========================================= */

const view = document.getElementById("view");
const toast = document.getElementById("toast");

let currentRoute = "home";

/* =========================================
   SAMPLE DATA
========================================= */

const sampleQuizzes = [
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


/* =========================================
   UTILITIES
========================================= */

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0].toUpperCase())
        .join("");
}


/* =========================================
   NAVIGATION
========================================= */

function navigate(route) {
    currentRoute = route;

    const cleanRoute = route.split("?")[0];

    document.querySelectorAll("[data-route]").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.route === cleanRoute
        );
    });

    renderPage(route);

    document.querySelector(".sidebar")?.classList.remove("open");
}


function renderPage(route) {
    if (!view) return;

    if (route === "home") {
        renderHome();
    }

    else if (route === "explore") {
        renderExplore();
    }

    else if (route === "friends") {
        renderFriends();
    }

    else if (route === "notifications") {
        renderNotifications();
    }

    else if (route === "profile") {
        renderProfile();
    }

    else {
        renderHome();
    }
}


/* =========================================
   SHARED COMPONENTS
========================================= */

function renderSectionHeading(title, subtitle, action = "") {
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


function renderQuizCard(quiz) {
    return `
        <article class="quiz-card">
            <div class="quiz-card-icon">
                ${quiz.icon}
            </div>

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
                        onclick="openQuiz('${escapeHTML(quiz.title)}')"
                    >
                        Play
                    </button>
                </div>
            </div>
        </article>
    `;
}


function renderQuizGrid(quizzes) {
    if (!quizzes.length) {
        return `
            <div class="empty-state">
                <div class="empty-icon">🔎</div>
                <h3>No quizzes found</h3>
                <p>Try searching for something else.</p>
            </div>
        `;
    }

    return `
        <div class="quiz-grid">
            ${quizzes.map(renderQuizCard).join("")}
        </div>
    `;
}


/* =========================================
   HOME
========================================= */

function renderHome() {
    const savedName = localStorage.getItem("vlyne_name") || "Guest";

    view.innerHTML = `
        <section class="welcome-section">
            <div>
                <span class="eyebrow">YOUR WORLD. YOUR QUIZZES.</span>

                <h1>Welcome to Vlyne<span class="accent">.</span></h1>

                <p>
                    Discover quizzes, challenge your friends
                    and see how well you really know each other.
                </p>

                <div class="welcome-actions">
                    <button class="btn btn-primary"
                        onclick="window.location.href='classic.html#new'">
                        + Create a quiz
                    </button>

                    <button class="btn btn-secondary"
                        onclick="navigate('explore')">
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
            ${renderSectionHeading(
                "Trending quizzes",
                "See what people are playing right now.",
                `<button class="text-button" onclick="navigate('explore')">Explore all →</button>`
            )}

            ${renderQuizGrid(sampleQuizzes.slice(0, 3))}
        </section>

        <section class="content-section">
            ${renderSectionHeading(
                "Discover something new",
                "Find quizzes that match your interests."
            )}

            <div class="category-grid">
                ${renderCategory("🎌", "Anime")}
                ${renderCategory("🎬", "Movies & TV")}
                ${renderCategory("⚽", "Sports")}
                ${renderCategory("🎮", "Gaming")}
                ${renderCategory("❤️", "Love")}
                ${renderCategory("🇳🇬", "Naija Life")}
            </div>
        </section>

        <p class="home-note">
            Signed in as ${escapeHTML(savedName)} · Vlyne is just getting started.
        </p>
    `;
}


function renderCategory(icon, name) {
    return `
        <button class="category-card"
            onclick="filterCategory('${name}')">
            <span>${icon}</span>
            <strong>${name}</strong>
            <span class="category-arrow">↗</span>
        </button>
    `;
}


/* =========================================
   EXPLORE
========================================= */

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
                type="text"
                id="explore-search-input"
                placeholder="Search quizzes or categories..."
            >
        </div>

        <section class="content-section">
            ${renderSectionHeading(
                "Popular categories",
                "Choose a category and start exploring."
            )}

            <div class="category-grid">
                ${renderCategory("🎌", "Anime")}
                ${renderCategory("🎬", "Movies & TV")}
                ${renderCategory("⚽", "Sports")}
                ${renderCategory("🎮", "Gaming")}
                ${renderCategory("🧠", "Science")}
                ${renderCategory("🌍", "General Knowledge")}
                ${renderCategory("❤️", "Love")}
                ${renderCategory("🇳🇬", "Naija Life")}
            </div>
        </section>

        <section class="content-section">
            <div id="explore-results">
                ${renderSectionHeading(
                    "All quizzes",
                    "Popular quizzes from the Vlyne community."
                )}

                ${renderQuizGrid(sampleQuizzes)}
            </div>
        </section>
    `;

    const searchInput = document.getElementById("explore-search-input");

    searchInput?.addEventListener("input", event => {
        const query = event.target.value.toLowerCase();

        const filtered = sampleQuizzes.filter(quiz =>
            quiz.title.toLowerCase().includes(query) ||
            quiz.category.toLowerCase().includes(query)
        );

        const results = document.getElementById("explore-results");

        results.innerHTML = `
            ${renderSectionHeading(
                "Search results",
                `${filtered.length} quizzes found.`
            )}

            ${renderQuizGrid(filtered)}
        `;
    });
}


function filterCategory(category) {
    navigate("explore");

    const input = document.getElementById("explore-search-input");

    if (input) {
        input.value = category;
        input.dispatchEvent(new Event("input"));
    }
}


/* =========================================
   FRIENDS
========================================= */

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
            ${renderSectionHeading(
                "Find people",
                "Search for people by their username."
            )}

            <div class="explore-search">
                <span>⌕</span>
                <input
                    type="text"
                    id="friend-search"
                    placeholder="Search usernames..."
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


/* =========================================
   NOTIFICATIONS
========================================= */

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


/* =========================================
   PROFILE
========================================= */

function renderProfile() {
    const name = localStorage.getItem("vlyne_name") || "Guest";

    view.innerHTML = `
        <div class="page-header">
            <span class="eyebrow">YOUR SPACE</span>
            <h1>My Profile<span class="accent">.</span></h1>
            <p>Your identity and activity on Vlyne.</p>
        </div>

        <div class="profile-card">
            <div class="profile-avatar-large">
                ${getInitials(name)}
            </div>

            <div class="profile-details">
                <h2>${escapeHTML(name)}</h2>
                <p>@${escapeHTML(name.toLowerCase().replace(/\s+/g, ""))}</p>
                <span class="profile-status">New to Vlyne</span>
            </div>

            <button class="btn btn-secondary"
                onclick="showToast('Profile editing is coming soon.')">
                Edit profile
            </button>
        </div>

        <section class="content-section">
            ${renderSectionHeading(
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


/* =========================================
   QUIZ ACTION
========================================= */

function openQuiz(title) {
    showToast(`Opening "${title}"...`);

    // These are currently sample discovery cards.
    // Real quiz links will be connected to the existing quiz engine.
}


/* =========================================
   SEARCH
========================================= */

const globalSearch = document.getElementById("global-search");

globalSearch?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        const query = event.target.value.trim();

        navigate("explore");

        const input = document.getElementById("explore-search-input");

        if (input) {
            input.value = query;
            input.dispatchEvent(new Event("input"));
        }
    }
});


/* =========================================
   AUTHENTICATION MODAL
========================================= */

const authModal = document.getElementById("auth-modal");
const displayNameInput = document.getElementById("display-name");
const previewContinue = document.getElementById("preview-continue");

const existingName = localStorage.getItem("vlyne_name");

if (!existingName && authModal) {
    setTimeout(() => {
        authModal.showModal();
    }, 700);
}


document.getElementById("auth-form")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = displayNameInput?.value.trim();

    if (!name || name.length < 2) {
        showToast("Please enter a valid name.");
        return;
    }

    localStorage.setItem("vlyne_name", name);

    authModal?.close();

    showToast(`Welcome to Vlyne, ${name}.`);

    updateUserDisplay();

    renderPage(currentRoute);
});


function updateUserDisplay() {
    const name = localStorage.getItem("vlyne_name") || "Guest";

    const miniName = document.getElementById("mini-profile-name");
    const miniAvatar = document.getElementById("mini-avatar");
    const topAvatar = document.getElementById("top-profile");

    if (miniName) miniName.textContent = name;
    if (miniAvatar) miniAvatar.textContent = getInitials(name);
    if (topAvatar) topAvatar.textContent = getInitials(name);
}
    event.preventDefault();

    const name = displayNameInput?.value.trim();

    if (!name) {
        showToast("Please enter your name.");
        return;
    }

    if (name.length < 2) {
        showToast("Your name must contain at least 2 characters.");
        return;
    }

    localStorage.setItem("vlyne_name", name);

    authModal?.close();

    showToast(`Welcome to Vlyne, ${name}.`);

    renderPage(currentRoute);
});


/* =========================================
   SIGN-IN BUTTONS
========================================= */

document.getElementById("sign-in-nav")?.addEventListener("click", () => {
    if (authModal) {
        authModal.showModal();
    }
});


document.getElementById("top-profile")?.addEventListener("click", () => {
    navigate("profile");
});


/* =========================================
   NOTIFICATION BUTTON
========================================= */

document.getElementById("top-notifications")?.addEventListener("click", () => {
    navigate("notifications");
});


/* =========================================
   MOBILE MENU
========================================= */

document.getElementById("menu-toggle")?.addEventListener("click", () => {
    document.querySelector(".sidebar")?.classList.toggle("open");
});


/* =========================================
   NAVIGATION CLICK EVENTS
========================================= */

document.querySelectorAll("[data-route]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        navigate(link.dataset.route);
    });
});


/* =========================================
   HASH ROUTING
========================================= */

function handleHashRoute() {
    const hash = window.location.hash.replace("#", "");

    if (!hash) {
        navigate("home");
        return;
    }

    if (hash === "home" ||
        hash === "explore" ||
        hash === "friends" ||
        hash === "notifications" ||
        hash === "profile") {

        navigate(hash);
        return;
    }

    // Preserve compatibility with the existing quiz system.
    if (
        hash === "new" ||
        hash.startsWith("q=") ||
        hash.startsWith("d=")
    ) {
        window.location.href = `classic.html#${hash}`;
        return;
    }

    navigate("home");
}


window.addEventListener("hashchange", handleHashRoute);


/* =========================================
   INITIALIZE
========================================= */

handleHashRoute();

updateUserDisplay();

console.log("Vlyne application initialized.");
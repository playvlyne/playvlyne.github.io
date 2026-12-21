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


function quizCard(quiz) {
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
/* "About" button in the top bar */
(function () {
    const part = (icon, title, text) => `<section><h3><span aria-hidden="true">${icon}</span> ${title}</h3>${text}</section>`;
    const box = document.createElement("dialog");
    box.className = "about-box";
    box.setAttribute("aria-label", "About Vlyne");
    box.innerHTML = `
      <button type="button" class="about-close" aria-label="Close">✕</button>
      <header><img src="icon-192.png" alt="" width="84" height="84"><h2>About Vlyne</h2><p>Think you know? Prove it.</p></header>
      ${part("💜", "What Vlyne is", `<p>Vlyne is a quiz game for curious people and competitive friends. It brings football, anime, movies, general knowledge, riddles, opinions and more into one place, with a Naija heart.</p>`)}
      ${part("🎯", "Why it exists", `<p>Knowing things is fun, and it is even better with people you like. Vlyne is here to get friends talking, laughing, arguing over answers and learning something new along the way.</p>`)}
      <div class="about-tiles">
        <p><b>🧠 Play</b>Pick a topic and difficulty, with or without a timer, then review your answers.</p>
        <p><b>💌 Challenge</b>Make a quiz about yourself, send the link and see who really knows you.</p>
        <p><b>🏆 Compete</b>Sign in and climb a separate leaderboard for each difficulty.</p>
        <p><b>🌸 Return</b>Keep your bloom alive by visiting every day.</p>
      </div>
      ${part("🛠️", "How it was made", `<p>Vlyne is a web app built with HTML, CSS and JavaScript. Google Firebase handles sign-in and stores profiles, friend quizzes, streaks and leaderboards. Some questions come from The Trivia API and Open Trivia Database, and many pictures come from Wikipedia and AniList. It runs in your browser, so there is nothing you have to download.</p>`)}
      ${part("👤", "Who built it", `<p>Vlyne is built and run by <b>LORDSGARDEN</b>, founded in 2026 by <b>Chisom Valentine Louis</b> out of a deep passion for technology and a goal of improving daily life for people in Nigeria, across Africa and, in time, all of mankind.</p>`)}
      <div class="about-studio">
        <img src="lordsgarden.png" alt="" width="64" height="64">
        <h3>About LORDSGARDEN</h3>
        <p>A founder-led software studio. It believes good software should improve everyday life, not complicate it.</p>
        <p>It builds custom software, SaaS products, websites and Android and iOS apps. The person who plans a project is the person who delivers it, clients own their code, and support continues after launch.</p>
        <p>Have an idea or a problem that slows your business down? LORDSGARDEN would love to hear it.</p>
        <a href="https://lordsgarden.github.io" target="_blank" rel="noopener">Visit LORDSGARDEN</a>
        <a href="https://lordsgarden.github.io/contact.html" target="_blank" rel="noopener">Contact the studio</a>
      </div>
      <p class="about-foot">© 2026 Vlyne by LORDSGARDEN. <a href="privacy.html">Privacy and terms</a></p>`;
    document.body.append(box);
    box.querySelector(".about-close").onclick = () => box.close();
    box.onclick = event => { if (event.target === box) box.close(); };
    const open = document.createElement("button");
    open.type = "button";
    open.className = "about-open";
    open.textContent = "About";
    open.onclick = () => { box.showModal(); box.scrollTop = 0; };
    document.querySelector(".top-actions").prepend(open);
})();

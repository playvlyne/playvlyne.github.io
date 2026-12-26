/* Install Vlyne: offline support, the install button and simple instructions */
(function () {
    let prompt = null;
    const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    const saved = () => { try { return localStorage.getItem("vlyne_installed") === "1"; } catch { return false; } };
    const installed = () => standalone() || (!prompt && saved());
    const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

    function guide() {
        const ua = navigator.userAgent;
        const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
        if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
            ? ["iPhone or iPad", ["Installing differs by browser and iOS version.", "For the surest way, open Vlyne in Safari.", "Tap the Share button.", "Choose “Add to Home Screen”, then tap “Add”."]]
            : ["iPhone or iPad (Safari)", ["Open Vlyne in Safari.", "Tap the Share button (a square with an arrow).", "Scroll down and choose “Add to Home Screen”.", "Tap “Add”."]];
        if (/Android/.test(ua)) {
            if (/EdgA/.test(ua)) return ["Android (Microsoft Edge)", ["Open Vlyne in Edge.", "Tap the menu.", "Choose “Add to phone” or “Install app”.", "Follow the instructions."]];
            if (/SamsungBrowser/.test(ua)) return ["Android (Samsung Internet)", ["Tap the menu.", "Choose “Add page to”, then “Home screen”.", "Tap “Add”."]];
            if (/Firefox/.test(ua)) return ["Android (Firefox)", ["Tap the three dots.", "Choose “Install” or “Add to Home screen”.", "Follow the instructions."]];
            if (/OPR|Opera|UCBrowser/.test(ua)) return ["Android", ["Open the browser menu.", "Look for “Install app” or “Add to Home screen”.", "If you cannot find it, open Vlyne in Chrome."]];
            return ["Android (Chrome)", ["Open Vlyne in Chrome.", "Tap the three dots at the top right.", "Choose “Install app” or “Add to Home screen”.", "Follow the instructions."]];
        }
        return ["Computer", ["Open Vlyne in Chrome or Edge.", "Click the install icon at the right of the address bar, or open the menu.", "Choose “Install Vlyne”.", "If your browser has no such choice, bookmark the page."]];
    }
    async function ask() {
        if (!prompt) return;
        const event = prompt;
        prompt = null;
        event.prompt();
        await event.userChoice.catch(() => {});
        refresh();
    }
    function installButton() {
        const b = el("button", "btn btn-primary", "📲 Install app");
        b.type = "button"; b.onclick = ask;
        return b;
    }
    // The block on the homepage
    function card() {
        const box = el("section", "home-block install-card");
        box.append(el("h2", "", "📱 Install Vlyne"));
        if (installed()) box.append(el("p", "", "Vlyne is already installed."));
        else {
            box.append(el("p", "", "Put Vlyne on your phone’s home screen and open it like any other app."));
            const row = el("div", "q-actions");
            if (prompt) row.append(installButton());
            const help = el("a", "btn btn-secondary", "How to install Vlyne");
            help.href = "#install";
            row.append(help);
            box.append(row);
        }
        return box;
    }
    window.vlyneInstallCard = card;
    window.vlyneInstallGuide = box => {
        const [device, steps] = guide();
        const list = el("ol", "install-steps");
        list.append(...steps.map(s => el("li", "", s)));
        box.append(el("h1", "", "How to install Vlyne"));
        if (installed()) box.append(el("p", "", "Vlyne is already installed."));
        else {
            if (prompt) box.append(installButton());
            box.append(el("h2", "", device), list);
        }
        const close = el("a", "btn btn-secondary", "Close and go home");
        close.href = "#home";
        box.append(close);
    };
    function refresh() {
        document.querySelector(".install-card")?.replaceWith(card());
        if (location.hash === "#install") window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
    addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; try { localStorage.removeItem("vlyne_installed"); } catch {} refresh(); });
    addEventListener("appinstalled", () => { prompt = null; try { localStorage.setItem("vlyne_installed", "1"); } catch {} refresh(); });
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(console.warn);
})();

/* One Back button for the whole app.
   Pages are tracked by their address. Screens inside a page (a quiz being played,
   results and so on) say where Back should go with window.vlyneBackTo(fn). */
(function () {
    const button = document.getElementById("app-back");
    const here = () => location.hash.slice(1) || "home";
    const trail = [];
    let current = here(), sub = null;

    const show = () => { button.hidden = !sub && current === "home"; };
    window.vlyneBackTo = fn => { sub = fn; show(); };

    function moved() {
        const next = here();
        sub = null;
        if (next !== current) {
            if (trail[trail.length - 1] === next) trail.pop();   // going back
            else trail.push(current);
            current = next;
        }
        show();
    }
    addEventListener("hashchange", moved);
    addEventListener("vlyne-route", moved);

    button.onclick = () => {
        if (sub) {
            const go = sub;
            sub = null;
            show();
            go();
        } else {
            location.hash = trail[trail.length - 1] || "home";
        }
        scrollTo(0, 0);
    };
    show();
})();

/* Shared by all three quiz players: pictures, hints, answer review and the finish screen */
(function () {
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function btn(text, run, cls) { var b = el("button", "btn " + (cls || "btn-secondary"), text); b.type = "button"; b.onclick = run; return b; }
  function words(t) { return String(t || "").toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; }); }
  // True when a picture or hint would give the answer away
  function leaks(text, answer) { var a = words(answer); return words(text).some(function (w) { return a.indexOf(w) > -1; }); }
  function hint(text) { return el("p", "q-hint", "💡 " + text); }
  function media(area, title, text) {
    area.className = "q-media"; area.replaceChildren(hint(text));
    if (!title) return;
    fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title))
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j.thumbnail) return;
        var img = new Image(); img.alt = ""; img.onload = function () { area.replaceChildren(img); }; img.src = j.thumbnail.source;
      }).catch(function () {});
  }
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = el("div", "confetti");
    for (var i = 0; i < 60; i++) {
      var p = el("i"); p.style.left = Math.random() * 100 + "%"; p.style.animationDelay = Math.random() * .8 + "s";
      p.style.background = ["#ffc933", "#ff4fa3", "#27d9c8", "#9b6bff"][i % 4]; box.append(p);
    }
    document.body.append(box); setTimeout(function () { box.remove(); }, 4000);
  }
  // o: {score, total, rows:[{q, you, right, why}], again, review}. total 0 means an opinion quiz
  function result(o) {
    var skipped = o.total ? (o.rows || []).filter(function (r) { return r.you === undefined; }).length : 0;
    var box = el("div", "q-done"), list = el("div", "q-review"), pct = o.total ? Math.round(o.score / o.total * 100) : 0;
    if (o.total) {
      box.append(el("h2", "", pct >= 80 ? "Brilliant!" : pct >= 50 ? "Nice one!" : "Keep practising!"),
        el("strong", "q-score", o.score + "/" + o.total),
        el("p", "q-percent", pct + "%"),
        el("p", "", "✓ " + o.score + " correct   ✗ " + (o.total - o.score - skipped) + " wrong   ⏱ " + skipped + " unanswered"));
    } else box.append(el("h2", "", "All done!"));
    (o.rows || []).forEach(function (r, i) {
      var item = el("div", "q-row");
      if (o.total) item.dataset.ok = r.you === r.right ? "1" : "0";
      item.append(el("strong", "", (i + 1) + ". " + r.q), el("p", "", "You: " + (r.you || "No answer")));
      if (r.right) item.append(el("p", "", "Answer: " + r.right));
      if (r.why) item.append(el("p", "", r.why));
      list.append(item);
    });
    list.hidden = true;
    var act = el("div", "q-actions");
    act.append(btn("Play again", o.again, "btn-primary"),
      btn("View results", o.review || function () { list.hidden = !list.hidden; }),
      btn("Return home", function () { location.hash = "home"; }));
    if (o.total && o.score < o.total) {
      var only = btn("Review my mistakes", function () {
        var on = list.classList.toggle("mistakes");
        list.hidden = false;
        only.textContent = on ? "Show all answers" : "Review my mistakes";
      });
      act.insertBefore(only, act.lastChild);
    }
    box.append(act, list);
    if (!o.total || pct >= 50) confetti();
    return box;
  }
  window.VUI = { el: el, btn: btn, leaks: leaks, hint: hint, media: media, result: result };
})();

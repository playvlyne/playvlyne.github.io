/* Shared by all three quiz players: pictures, hints, answer review and the finish screen */
(function () {
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function btn(text, run, cls) { var b = el("button", "btn " + (cls || "btn-secondary"), text); b.type = "button"; b.onclick = run; return b; }
  function words(t) { return String(t || "").toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; }); }
  // True when a picture or hint would give the answer away
  // Shared surnames and filler words give nothing away
  var COMMON = /^(kim|lee|park|choi|jung|shin|the|actor|actress|series|south|korean)$/;
  function leaks(text, answer) { var a = words(answer); return words(text).some(function (w) { return !COMMON.test(w) && a.indexOf(w) > -1; }); }
  function hint(text) { return el("p", "q-hint", "💡 " + text); }
  // Names mentioned in the question itself, longest first. The answer is never used.
  var SKIP = /^(?:(?:Which|Who|What|Where|When|Why|How|In|On|At|Is|Are|Was|The|A|An|Would|Do|Does|Did|Can|If|Identify|Complete|Name|You|Your|For|From|Of|By|During|After|Before|Right|Wrong|True|False|His|Her|Its|This|That)\b[ :,]*)+/;
  // A club question shows that club's stadium
  var GROUNDS = { "Arsenal": "Emirates Stadium", "Chelsea": "Stamford Bridge (stadium)", "Liverpool": "Anfield", "Manchester United": "Old Trafford",
    "Manchester City": "City of Manchester Stadium", "Tottenham": "Tottenham Hotspur Stadium", "Newcastle": "St James' Park", "Leicester": "King Power Stadium",
    "Barcelona": "Camp Nou", "Real Madrid": "Santiago Bernabéu Stadium", "Atletico Madrid": "Metropolitano Stadium", "Bayern": "Allianz Arena",
    "Borussia Dortmund": "Westfalenstadion", "Juventus": "Juventus Stadium", "AC Milan": "San Siro", "Inter Milan": "San Siro", "Napoli": "Stadio Diego Armando Maradona",
    "Paris Saint-Germain": "Parc des Princes", "PSG": "Parc des Princes", "Ajax": "Johan Cruyff Arena", "Porto": "Estádio do Dragão", "Benfica": "Estádio da Luz",
    "Al Nassr": "Al-Awwal Park", "Inter Miami": "Chase Stadium" };
  var TROPHIES = { "World Cup": "FIFA World Cup Trophy", "Champions League": "European Champion Clubs' Cup", "Ballon d'Or": "Ballon d'Or" };
  // For questions that name nothing: a picture of the thing being asked about
  var THINGS = [["planet", "Solar System"], ["moon", "Moon"], ["organ", "Human body"], ["bone", "Human skeleton"], ["brain|memory", "Human brain"], ["plant", "Plant"],
    ["ocean|sea", "Ocean"], ["river", "River"], ["mountain", "Mountain"], ["volcano", "Volcano"], ["desert", "Desert"], ["animal|mammal", "Wildlife"], ["bird", "Bird"],
    ["goal|goalkeeper|penalty", "Goal (sport)"], ["film|movie", "Movie theater"], ["song|album|singer", "Microphone"], ["computer", "Computer"], ["sleep|dream", "Sleep"],
    ["child|children", "Child"], ["number|multiplied|sum", "Mathematics"]];
  var PLACE = /^(Spain|England|France|Italy|Germany|Portugal|Brazil|Argentina|Nigeria|Africa|Europe|Asia|America|United States|United Kingdom|Netherlands|Japan|China|India|London|Paris|Madrid|Rome)$/;
  function subjects(question, answer) {
    var q = String(question || ""), football = /club|football|footballer|goal|scor|league|stadium|transfer|manag|coach|sign|join|Cup/i.test(q);
    var found = q.match(/[\p{Lu}][\p{L}\p{N}'’.-]*(?:\s+(?:(?:of|the|and|de|da|van)\s+)*[\p{Lu}\p{N}][\p{L}\p{N}'’.-]*)*/gu) || [];
    var ranked = found.map(function (s) { return s.replace(SKIP, "").replace(/['’]s\b.*$/, "").replace(/\.$/, "").trim(); })
      .filter(function (s) { return s.length > 2; })
      .map(function (s) {
        if (football && GROUNDS[s]) return [1, GROUNDS[s], s + " F.C."];
        if (TROPHIES[s]) return [2, TROPHIES[s]];
        return [PLACE.test(s) ? 3 : s.indexOf(" ") > -1 ? 0 : 1.5, s];
      }).sort(function (a, b) { return a[0] - b[0]; });
    var names = [];
    ranked.forEach(function (r) { names.push.apply(names, r.slice(1)); });
    THINGS.forEach(function (t) { if (new RegExp("\\b(" + t[0] + ")s?\\b", "i").test(q)) names.push(t[1]); });
    return names.filter(function (s) { return !leaks(s.replace(/ F\.C\.$/, ""), answer); }).slice(0, 4);
  }
  var cache = {};
  function summary(name) {
    return cache[name] || (cache[name] = fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(name))
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j.thumbnail) new Image().src = j.thumbnail.source;
        return j;
      }).catch(function () { delete cache[name]; return {}; }));
  }
  function candidates(title, question, answer) { return subjects(question, answer).concat(title || []); }
  function direct(title) { return typeof title === "string" && /^https:/.test(title); }
  function article(title) { return typeof title === "string" && title.indexOf("wiki:") === 0 ? title.slice(5) : ""; }
  function warm(title, question, answer) { if (article(title)) summary(article(title)); else if (direct(title)) new Image().src = title; else if (!leaks(title, answer) || question) candidates(leaks(title, answer) ? "" : title, question, answer).forEach(summary); }
  function media(area, title, text, question, answer) {
    area.className = "q-media"; area.replaceChildren(hint(text));
    var exact = article(title);
    if (exact) {
      var failed = function () { area.replaceChildren(hint("The picture could not load. Check your connection.")); };
      summary(exact).then(function (j) {
        if (!j.thumbnail) return failed();
        var img = new Image(); img.alt = "Picture for this question"; img.className = "q-exact";
        img.onload = function () { var shot = el("div", "q-shot"); shot.style.setProperty("--shot", "url(\"" + img.src.replace(/"/g, "%22") + "\")"); shot.append(img); area.replaceChildren(shot); };
        img.onerror = failed; img.src = j.thumbnail.source;
      });
      return;
    }
    // A full image address (such as a flag) is shown as it is
    if (direct(title)) {
      var pic = new Image(); pic.alt = "Picture for this question"; pic.className = "q-exact";
      pic.onload = function () { var shot = el("div", "q-shot"); shot.style.setProperty("--shot", "url(\"" + pic.src + "\")"); shot.append(pic); area.replaceChildren(shot); };
      pic.onerror = function () { area.replaceChildren(hint("The picture could not load. Check your connection.")); };
      pic.src = title; return;
    }
    var tries = candidates(title, question, answer).map(summary);
    (function next() {
      var request = tries.shift();
      if (!request) return;
      request.then(function (j) {
        if (!j.thumbnail || leaks(j.title, answer)) return next();
        var img = new Image(); img.alt = j.title; img.onload = function () { var shot = el("div", "q-shot"); shot.style.setProperty("--shot", "url(\"" + img.src.replace(/"/g, "%22") + "\")"); shot.append(img); area.replaceChildren(shot); }; img.onerror = next; img.src = j.thumbnail.source;
      });
    })();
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
  // Opens the phone's share sheet, or WhatsApp where there is none
  function share(text, url) {
    var wa = function () { window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank", "noopener"); };
    if (!navigator.share) return wa();
    navigator.share({ title: "Vlyne", text: text, url: url }).catch(function (e) { if (e.name !== "AbortError") wa(); });
  }
  function shareButton(o) {
    var site = location.href.split("#")[0];
    // Only these addresses reopen the same quiz; anything else goes to the homepage
    var url = /^#(play\/|quiz$)/.test(location.hash) ? location.href : site;
    var name = o.title || "a quiz";
    var text = o.total ? "I scored " + o.score + "/" + o.total + " on " + name + " on Vlyne. Can you beat me?"
      : "I just played " + name + " on Vlyne. Your turn!";
    return btn("📤 Share results", function () { share(text, url); }, "btn-primary q-share");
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
    act.append(shareButton(o), btn("Play again", o.again),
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
  window.VUI = { el: el, btn: btn, leaks: leaks, hint: hint, media: media, warm: warm, result: result, share: share };
})();

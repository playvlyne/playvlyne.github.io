/* Friend quizzes: create, answer, share, leaderboard */
(function () {
  // Only the API key needs pasting here (keep the key you already used).
  var FB = { project: "vlyne-3e07c", key: "AIzaSyDGD4UanW5QBKr4-38QqdVhxpkGAmbKI8g" };
  var live = FB.key.indexOf("YOUR_") !== 0;
  var API = "https://firestore.googleapis.com/v1/projects/" + FB.project + "/databases/(default)/documents/quizzes";
  var app = null, quiz = null, qid = null, chal = null, uid = 0;
  var COL = ["#ffe08a", "#bde7ff", "#ffc2e0", "#c9f7d4"];

  var CATS = [
    { id: "bf", e: "👯", n: "Best Friends", c: "#ffc2e0", q: [
      ["What do I do first when I wake up?", ["Check WhatsApp", "Scroll TikTok", "Check my bank alert", "Go back to sleep"]],
      ["What is my favourite excuse for being late?", ["Traffic", "Network", "I was already on my way", "I overslept"]],
      ["What would I do with ₦10 million today?", ["Pay my debts", "Start a business", "Travel abroad", "Disappear for a week"]],
      ["What is my biggest pet peeve in a group chat?", ["Seen but no reply", "5-minute voice notes", "Too many stickers", "Forwarded good morning messages"]],
      ["Which one am I most likely to do?", ["Cry at a movie", "Fall asleep at a party", "Get lost in my own area", "Spend my last money on food"]],
      ["What is my toxic trait?", ["Leaving people on read", "Overthinking", "Always late", "Forgetting to reply"]],
      ["What is my secret talent?", ["Dancing", "Mimicking people", "Cooking", "Winning arguments"]],
      ["Where would I go for my dream holiday?", ["Dubai", "London", "Cape Town", "Zanzibar"]],
      ["What kind of friend am I?", ["The planner", "The funny one", "The listener", "The one who is always late"]]] },
    { id: "fd", e: "🍛", n: "Food & Naija Life", c: "#ffe08a", q: [
      ["Which soup would I eat on my last day on earth?", ["Egusi", "Ogbono", "Oha", "Efo riro"]],
      ["Jollof: party or home?", ["Party jollof, no contest", "Home jollof, always", "Any jollof is good jollof", "I prefer fried rice"]],
      ["What is my street food weakness?", ["Suya", "Roasted plantain and fish", "Akara and pap", "Shawarma"]],
      ["How do I react when NEPA takes the light?", ["Shout \u201cUp NEPA!\u201d", "Sit quietly and scroll", "Check the generator", "Go outside to chill"]],
      ["How do I take my garri?", ["Soaked with sugar and groundnut", "As eba with soup", "With milk and sugar", "I do not eat garri"]],
      ["What do I order when I am treating myself?", ["Pizza", "Rice and chicken", "Pepper soup", "Ice cream"]],
      ["How much pepper can I take?", ["None, I am a baby", "A little", "Normal", "Bring more, I am a champion"]],
      ["What is my favourite drink?", ["Chapman", "Zobo", "Malt", "Just cold water"]],
      ["What is my usual Sunday plan?", ["Church then rice", "Sleep all day", "Visit family", "Hang out with friends"]]] },
    { id: "lv", e: "💘", n: "Love & Crush", c: "#ffb3c7", q: [
      ["What is my love language?", ["Words", "Gifts", "Time together", "Touch"]],
      ["How fast do I reply to a crush?", ["Instantly", "After 10 minutes to look cool", "The next day", "I leave on read"]],
      ["What is an instant deal breaker for me?", ["Lying", "Cheating", "Disrespecting my family", "Poor hygiene"]],
      ["My perfect date is...", ["Cinema and popcorn", "Dinner by candlelight", "A beach day", "Staying in with snacks"]],
      ["What is my biggest green flag in a partner?", ["Honesty", "Loyalty", "A good sense of humour", "Kindness to everyone"]],
      ["What would I never forgive?", ["Betrayal", "Forgetting my birthday", "Ghosting", "Lying to my face"]],
      ["What is my relationship red flag?", ["Jealousy", "Overthinking", "Always busy", "Hot and cold"]],
      ["Which one describes me in love?", ["Very romantic", "Quietly loyal", "Playful and teasing", "Scared of commitment"]],
      ["What is the most romantic thing someone can do for me?", ["Surprise me with food", "Write me a message", "Plan a trip", "Remember the small things"]]] },
    { id: "fm", e: "🏠", n: "Family & Home", c: "#c9f7d4", q: [
      ["Who am I closest to at home?", ["Mum", "Dad", "My sibling", "A grandparent"]],
      ["What do I do first when I get home?", ["Eat", "Sleep", "Charge my phone", "Greet everyone and escape"]],
      ["What chore do I hate the most?", ["Washing plates", "Sweeping", "Cooking", "Laundry"]],
      ["How do I react when my parents call my full name?", ["Run", "Answer calmly while panicking", "Pretend not to hear", "Ask what I did"]],
      ["What would my mum say I do too much?", ["Sleep", "Use my phone", "Eat", "Stay out late"]],
      ["Which festive season do I love most?", ["Christmas", "Eid", "Easter", "New Year"]],
      ["What family tradition do I enjoy most?", ["Sunday lunch", "Holiday gatherings", "The family WhatsApp group", "Visiting the village"]],
      ["What is my family nickname?", ["Baby", "Chief", "Oga", "I have none"]],
      ["What is my dream house?", ["A big mansion", "A cozy flat", "A beach house", "Wherever my family is"]]] },
    { id: "hs", e: "🎓", n: "Campus & Hustle", c: "#bde7ff", q: [
      ["How do I really study?", ["The night before", "A little every day", "In a group", "Only after a test is announced"]],
      ["What do I do when the lecturer says \u201cclass dismissed\u201d?", ["Run out", "Walk out calmly", "Stay and ask questions", "Check my phone first"]],
      ["What is my biggest campus struggle?", ["Boring lectures", "Money", "Sleep", "Bad network"]],
      ["What would I buy with my first big salary?", ["A car", "The latest phone", "Land", "Invest it"]],
      ["Which side hustle would I start?", ["Selling snacks", "Freelance design", "Tutoring", "Reselling phones"]],
      ["Where do I read best?", ["The library", "My hostel", "An empty classroom", "Under a tree"]],
      ["What time do I sleep?", ["Before 10pm", "Around midnight", "After 2am", "Whenever the night allows"]],
      ["What is my dream career?", ["Doctor", "Engineer", "Business owner", "Content creator"]],
      ["What is my hidden talent?", ["Singing", "Drawing", "Cooking", "Coding"]]] },
    { id: "fn", e: "🎲", n: "Random Fun", c: "#e3d4ff", q: [
      ["If I were an animal, I would be...", ["A lion", "A cat", "A monkey", "A sloth"]],
      ["Which superpower would I choose?", ["Flying", "Invisibility", "Reading minds", "Free data forever"]],
      ["What would I do in a zombie apocalypse?", ["Lead the group", "Hide first", "Find food", "Pretend to be a zombie"]],
      ["What is my phone battery usually at?", ["Above 80%", "Around 40%", "Below 10%", "Dead"]],
      ["What would I do if I met my celebrity crush?", ["Scream", "Freeze", "Act normal and fail", "Ask for a photo"]],
      ["What is my most embarrassing moment type?", ["Waving at a stranger", "Falling in public", "Texting the wrong person", "Forgetting someone's name"]],
      ["How do I handle a bad day?", ["Eat", "Sleep", "Vent to a friend", "Pretend I am fine"]],
      ["What is my biggest guilty pleasure?", ["Reality TV", "Late-night snacks", "Online shopping", "Scrolling for hours"]],
      ["What is my dream car?", ["A Range Rover", "A Toyota Camry", "A Lexus", "Any car at all"]]] }
  ];
  var DEMO = { n: "Ada", k: "bf", demo: 1, q: [
    { t: "What does Ada do first when she wakes up?", o: ["Check WhatsApp", "Scroll TikTok", "Check her bank alert", "Go back to sleep"], c: 3 },
    { t: "What is Ada's favourite excuse for being late?", o: ["Traffic", "Network", "I was already on my way", "I overslept"], c: 2 },
    { t: "What would Ada do with ₦10 million?", o: ["Pay her debts", "Start a business", "Travel abroad", "Disappear for a week"], c: 1 },
    { t: "What is Ada's biggest pet peeve in a group chat?", o: ["Seen but no reply", "5-minute voice notes", "Too many stickers", "Forwarded good morning messages"], c: 1 },
    { t: "What is Ada's secret talent?", o: ["Dancing", "Mimicking people", "Cooking", "Winning arguments"], c: 3 }] };
  var VT = [
    [100, "🏆", ["{f}, you know {c} better than {c} knows themselves! 👑", "A perfect score! {c} should give you a medal. 🏅", "Na you sabi {c} pass. Best friend of the year!"]],
    [80, "😎", ["Real one! You clearly pay attention to {c}.", "{c} can trust you with secrets. Almost. 😏", "You dey {c}'s corner for real."]],
    [60, "🙂", ["Not bad, {f}! But {c} still has some mysteries.", "Almost there. A little more gist with {c} and you go sabi.", "You know {c} well, but you no fully sabi am yet."]],
    [40, "😬", ["Acquaintance energy, {f}. You and {c} need to talk.", "Hmm. Do you even watch {c}'s status?", "You are warming up. {c} is a little disappointed."]],
    [20, "🤨", ["Who sent you, {f}? Do you even know {c}?", "Stranger alert! {c} thought you were closer.", "{c} is questioning the whole friendship right now."]],
    [0, "💀", ["Zero? {c} wants to know who you are.", "Stranger danger! {f}, go and learn about {c}.", "Block and delete. Just kidding, but wow."]]];

  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function B(t, fn, c) { var b = h("button", "btn " + (c || ""), t); b.onclick = fn; return b; }
  function bk(t, fn) { var b = h("button", "bk", t); b.onclick = fn; return b; }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function dec(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return JSON.parse(decodeURIComponent(escape(atob(s)))); }
  function base() { return location.href.split("#")[0]; }
  function wipe() { app.innerHTML = ""; window.scrollTo(0, 0); }
  function toHome() { location.hash = "home"; }
  function rid() { var a = "abcdefghjkmnpqrstuvwxyz23456789", r = "", x = new Uint8Array(8); crypto.getRandomValues(x); for (var i = 0; i < 8; i++) r += a[x[i] % a.length]; return r; }
  function cat(id) { return CATS.filter(function (k) { return k.id === id; })[0]; }
  function ago(t) { var m = Math.round((Date.now() - new Date(t)) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; }
  function verdict(p, f, c) {
    for (var i = 0; i < VT.length; i++) if (p >= VT[i][0]) {
      var t = VT[i][2][Math.floor(Math.random() * 3)];
      return { e: VT[i][1], t: t.replace(/\{f\}/g, f).replace(/\{c\}/g, c) };
    }
  }
  function valid(d) {
    return d && typeof d.n === "string" && d.n.length <= 40 && Array.isArray(d.q) && d.q.length >= 3 && d.q.length <= 100 &&
      d.q.every(function (q) {
        return q && typeof q.t === "string" && q.t.length <= 140 && Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= 4 &&
          q.o.every(function (o) { return typeof o === "string" && o.length <= 80; }) && Number.isInteger(q.c) && q.c >= 0 && q.c < q.o.length;
      });
  }
  function mine() { try { return JSON.parse(localStorage.getItem("vlyne") || "[]"); } catch (e) { return []; } }
  function remember(id, n) { try { var l = mine().filter(function (x) { return x.id !== id; }); l.unshift({ id: id, n: n }); localStorage.setItem("vlyne", JSON.stringify(l.slice(0, 50))); window.dispatchEvent(new Event("vlyne-quizzes")); } catch (e) {} }

  // ---- database (Firestore REST) ----
  function post(path, obj, cb) {
    fetch(API + path + (path.indexOf("?") > -1 ? "&" : "?") + "key=" + FB.key, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { d: { stringValue: JSON.stringify(obj) } } }) })
      .then(function (r) { cb(r.ok, r.status); }).catch(function () { cb(false, "network"); });
  }
  function save(d, cb) { var id = rid(); post("?documentId=" + id, d, function (ok) { cb(ok ? id : null); }); }
  function load(id, cb) {
    fetch(API + "/" + id + "?key=" + FB.key).then(function (r) { return r.json(); })
      .then(function (j) { var d = JSON.parse(j.fields.d.stringValue); cb(valid(d) ? d : null); }).catch(function () { cb(null); });
  }
  function results(id, cb) {
    fetch(API + "/" + id + "/results?pageSize=100&key=" + FB.key).then(function (r) {
      if (!r.ok) { cb(null, r.status); return null; } return r.json();
    }).then(function (j) {
      if (!j) return;
      var L = [];
      (j.documents || []).forEach(function (x) {
        try {
          var r = JSON.parse(x.fields.d.stringValue);
          if (typeof r.n === "string" && Number.isInteger(r.s) && Number.isInteger(r.t) && r.t > 0 && r.s >= 0 && r.s <= r.t) { r.n = r.n.slice(0, 20); r.at = x.createTime; L.push(r); }
        } catch (e) {}
      });
      L.sort(function (a, b) { return b.s / b.t - a.s / a.t || new Date(a.at) - new Date(b.at); });
      cb(L);
    }).catch(function () { cb(null, "network"); });
  }

  // ---- visuals ----
  function confetti() {
    var c = document.createElement("canvas"), x = c.getContext("2d"), P = [], k = ["#ffc933", "#ff4fa3", "#27d9c8", "#fff", "#9b6bff"];
    c.className = "cf"; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    for (var i = 0; i < 130; i++) P.push({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, r: 4 + Math.random() * 6, s: 2 + Math.random() * 4, d: Math.random() * 6, c: k[i % 5] });
    var t = 0;
    (function f() { x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.y += p.s; p.x += Math.sin(p.d += .05) * 2; x.fillStyle = p.c; x.fillRect(p.x, p.y, p.r, p.r * 1.6); }); if (++t < 170) requestAnimationFrame(f); else c.remove(); })();
  }
  function wrap(x, t, cx, y, w, lh) {
    var ws = t.split(" "), l = "";
    ws.forEach(function (wd) { var n = l ? l + " " + wd : wd; if (x.measureText(n).width > w && l) { x.fillText(l, cx, y); y += lh; l = wd; } else l = n; });
    x.fillText(l, cx, y); return y + lh;
  }
  function cardBlob(o, cb) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), F = "Nunito,Segoe UI,sans-serif";
    c.width = 1080; c.height = 1350;
    var g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, "#3a1778"); g.addColorStop(.6, "#6a30c2"); g.addColorStop(1, "#ff6fb5");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350); x.textAlign = "center";
    x.fillStyle = "#fff"; x.font = "900 58px " + F; x.fillText(o.f + " scored", 540, 190);
    x.font = "230px Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji,sans-serif"; x.fillText(o.e, 540, 470);
    x.fillStyle = "#ffc933"; x.font = "900 230px " + F; x.fillText(o.s + "/" + o.n, 540, 740);
    x.fillStyle = "#fff"; x.font = "800 52px " + F; var y = wrap(x, "on " + o.c + "\u2019s Vlyne", 540, 840, 900, 64);
    x.font = "700 46px " + F; wrap(x, o.v, 540, y + 30, 900, 60);
    x.fillStyle = "rgba(255,255,255,.16)"; x.fillRect(100, 1170, 880, 100);
    x.fillStyle = "#fff"; x.font = "800 38px " + F; x.fillText("Think you can beat me? Take the quiz!", 540, 1235);
    x.fillStyle = "#ffc933"; x.font = "900 40px " + F; x.fillText("Vlyne by LORDSGARDEN", 540, 1315);
    c.toBlob(cb, "image/png");
  }
  function shareCard(o, text) {
    cardBlob(o, function (b) {
      var f = new File([b], "vlyne-result.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: text }).catch(function () {}); return; }
      var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "vlyne-result.png"; a.click();
    });
  }
  function row(r, i, q) {
    var d = h("div", "lb"), nm = h("div", "nm", r.n), bd = h("div", "bd"), b = h("i");
    nm.append(" ", h("small", "", ago(r.at))); b.style.width = Math.round(r.s / r.t * 100) + "%"; bd.append(b);
    d.append(h("div", "m", ["🥇", "🥈", "🥉"][i] || String(i + 1)), nm, h("div", "sc", r.s + "/" + r.t), bd);
    if (q && Array.isArray(r.a)) {
      var dt = h("div", "dt");
      q.q.forEach(function (x, j) {
        var good = r.a[j] === x.c, p = h("p", "rev");
        p.append(h("span", good ? "ok" : "no", good ? "\u2713 " : "\u2717 "), document.createTextNode(x.t + (good ? "" : " Said: " + (x.o[r.a[j]] || "?") + " \u00b7 Answer: " + x.o[x.c])));
        dt.append(p);
      });
      d.append(dt); d.classList.add("tap"); nm.append(" \u25be"); d.onclick = function () { d.classList.toggle("open"); };
    }
    return d;
  }
  function catGrid() {
    var g = h("div", "cats");
    CATS.forEach(function (k) { var b = h("button", "cat"); b.style.background = k.c; b.append(h("span", "", k.e), document.createTextNode(k.n), h("small", "", k.q.length + " questions")); b.onclick = function () { location.hash = "new/" + k.id; }; g.append(b); });
    var cu = h("button", "cat"); cu.style.background = "#fff"; cu.append(h("span", "", "✏️"), document.createTextNode("Write my own"), h("small", "", "Start blank")); cu.onclick = function () { location.hash = "new/cu"; };
    g.append(cu); return g;
  }

  // ---- screens ----
  function home() {
    wipe(); quiz = null; qid = null; chal = null;
    app.append(h("h1", ""), h("p", "", "Pick a vibe, edit the questions, share your link and see which friend knows you best."));
    app.querySelector("h1").append("How well do your friends ", h("em", "", "really"), " know you? 🤔");
    app.append(h("h3", "s", "✨ Pick a vibe to start"), catGrid());
    app.append(B("▶ Try a 30-second demo", function () { quiz = DEMO; qid = null; intro(); }, "pink"));
    var m = live ? mine().slice(0, 6) : [];
    if (m.length) {
      var y = h("div", "card"); y.append(h("h2", "", "📊 Your quizzes"));
      m.forEach(function (x) {
        var r = h("div", "stp"), t = h("div", "", x.n + "\u2019s Vlyne"), c = h("small", "", " ...");
        t.append(c); t.style.flex = "1";
        r.append(t, B("Dashboard", function () { location.hash = "d=" + x.id; }, "ghost")); y.append(r);
        results(x.id, function (L) { c.textContent = L ? " \u00b7 " + L.length + " answered" : ""; });
      });
      app.append(y);
    }
    var t = function (m) { return new Date(Date.now() - m * 60000).toISOString(); };
    var ex = h("div", "card"); ex.append(h("h2", "", "🏅 See who knows you best"));
    ex.firstChild.append(h("span", "ex", "EXAMPLE"));
    [{ n: "Tola", s: 6, t: 6, at: t(8) }, { n: "Emeka", s: 5, t: 6, at: t(25) }, { n: "Zainab", s: 4, t: 6, at: t(60) }, { n: "Chidi", s: 2, t: 6, at: t(180) }].forEach(function (r, i) { ex.append(row(r, i)); });
    ex.append(h("p", "note", "Your dashboard shows every friend\u2019s score, the average, and the question that fooled them most."));
    app.append(ex);
    var c = h("div", "card"); c.append(h("h2", "", "How it works"));
    [["🎨", "Pick a category and edit the ready-made questions."], ["📲", "Share your link on WhatsApp or Instagram."], ["🎯", "Friends answer and get a score and a funny verdict."], ["🔥", "They challenge you back with their own quiz."]].forEach(function (s) {
      var r = h("div", "stp"); r.append(h("span", "", s[0]), h("div", "", s[1])); c.append(r);
    });
    app.append(c, h("p", "note", "Just for fun. For ages 18 and up, or with a parent or guardian\u2019s permission. Please keep private details out of your questions."));
  }

  function pick() {
    wipe();
    app.append(bk("\u2190 Home", toHome), h("h1", "", chal ? "Challenge " + chal.to + " back 🔥" : "Pick your vibe 🎨"), h("p", "", "Choose a category for ready-made questions. You can edit every one."), catGrid());
    var m = live ? mine().slice(0, 6) : [];
    if (m.length) {
      var y = h("div", "card"); y.append(h("h2", "", "📊 Your quizzes"));
      m.forEach(function (x) {
        var r = h("div", "stp"), t = h("div", "", x.n + "\u2019s Vlyne"), c = h("small", "", " ...");
        t.append(c); t.style.flex = "1";
        r.append(t, B("Dashboard", function () { location.hash = "d=" + x.id; }, "ghost")); y.append(r);
        results(x.id, function (L) { c.textContent = L ? " \u00b7 " + L.length + " answered" : ""; });
      });
      app.append(y);
    }
    
  }

  function edit(k) {
    wipe();
    app.append(bk("\u2190 Change category", function () { location.hash = "new"; }), h("h1", "", k ? k.e + " " + k.n : "Your questions ✏️"), h("p", "", "Edit anything. Tick the circle beside the true answer."));
    var nm = h("input"); nm.type = "text"; nm.maxLength = 30; nm.placeholder = "Your first name";
    try { nm.value = localStorage.getItem("vlyne_name") || ""; } catch (e) {}
    var top = h("div", "card"); top.append(h("label", "", "Your name"), nm);
    var sw = h("div", "card"); sw.append(h("h2", "", "🔀 Switch category"));
    CATS.concat([{ id: "cu", e: "✏️", n: "Blank" }]).forEach(function (c) {
      var b = h("button", "chip" + ((k ? k.id : "cu") === c.id ? " on" : ""), c.e + " " + c.n);
      b.onclick = function () {
        if ((k ? k.id : "cu") === c.id) return;
        if (confirm("Switch to " + c.n + "? Your current questions will be replaced.")) { try { localStorage.setItem("vlyne_name", nm.value.trim()); } catch (e) {} location.hash = "new/" + c.id; }
      };
      sw.append(b);
    });
    var list = h("div", "card"); list.append(h("h2", "", "Your questions"));
    var more = h("div", "card"), msg = h("p", "msg"), qs = k ? k.q : [];
    function num() { list.querySelectorAll(".qb").forEach(function (b, i) { b.querySelector("label").textContent = "Question " + (i + 1); }); }
    function fill(b, t, o) {
      b.querySelector("input[type=text]").value = t || "";
      b.querySelectorAll(".row").forEach(function (r, j) { r.children[0].checked = false; r.children[1].value = (o && o[j]) || ""; });
    }
    function add(t, o) {
      if (list.querySelectorAll(".qb").length >= 100) return;
      var n = ++uid, b = h("div", "qb"), q = h("input"), hd = h("div", "qh"), x = h("button", "x", "\u2715"), s = h("button", "x sw", "\u21bb");
      x.title = "Remove"; x.onclick = function () { b.remove(); num(); };
      s.title = "Swap for another question"; s.onclick = function () {
        var cur = []; list.querySelectorAll(".qb").forEach(function (z) { cur.push(z.querySelector("input[type=text]").value.trim()); });
        var u = qs.filter(function (z) { return cur.indexOf(z[0]) < 0; });
        if (u.length) { var p = u[Math.floor(Math.random() * u.length)]; fill(b, p[0], p[1]); }
      };
      q.type = "text"; q.maxLength = 120; q.placeholder = "Question about you";
      hd.append(h("label", "", ""), k ? s : document.createTextNode(""), x); b.append(hd, q);
      for (var j = 0; j < 4; j++) {
        var r = h("div", "row"), a = h("input"), p = h("input");
        a.type = "radio"; a.name = "c" + n; a.title = "True answer";
        p.type = "text"; p.maxLength = 60; p.placeholder = "Answer option " + (j + 1);
        r.append(a, p); b.append(r);
      }
      fill(b, t, o); list.append(b); num();
    }
    qs.slice(0, 6).forEach(function (x) { add(x[0], x[1]); });
    if (!k) { add(""); add(""); add(""); }
    app.append(top, list);
    if (qs.length > 6) {
      more.append(h("h2", "", "💡 More ideas"), h("p", "note", "Tap to add a question."));
      qs.slice(6).forEach(function (x) { var c = h("button", "chip", x[0]); c.onclick = function () { add(x[0], x[1]); c.remove(); }; more.append(c); });
      app.append(more);
    }
    app.append(sw);
    var go = B("Create my link 🚀", function () {
      var name = nm.value.trim();
      if (!name) { msg.textContent = "Add your name first."; return; }
      var out = [], bad = 0;
      list.querySelectorAll(".qb").forEach(function (b, i) {
        var t = b.querySelector("input[type=text]").value.trim(), o = [], c = -1, any = false;
        b.querySelectorAll(".row").forEach(function (r) {
          var v = r.children[1].value.trim();
          if (v) { o.push(v); any = true; if (r.children[0].checked) c = o.length - 1; }
        });
        if (!t && !any) return;
        if (!t || o.length < 2 || c < 0) { bad = bad || i + 1; return; }
        out.push({ t: t, o: o, c: c });
      });
      if (bad) { msg.textContent = "Check question " + bad + ": add the question, at least two answers, and tick the true one."; return; }
      if (out.length < 3) { msg.textContent = "Add at least 3 complete questions."; return; }
      try { localStorage.setItem("vlyne_name", name); } catch (e) {}
      var d = { n: name, q: out }; if (k) d.k = k.id;
      if (!confirm("Are you 18 or older, or do you have a parent or guardian\u2019s permission to make a quiz?")) return; go.textContent = "Making your link..."; go.disabled = true;
      if (!live) return share(d, null);
      save(d, function (id) { if (id) remember(id, name); share(d, id); });
    }, "gold");
    app.append(B("+ Custom question", function () { add(""); var l = list.querySelectorAll(".qb"); if (l.length) l[l.length - 1].querySelector("input[type=text]").focus(); }, "ghost"), h("br"), go, msg);
  }

  function share(d, id) {
    wipe();
    var link = id ? base() + "#" + id : base() + "#q=" + enc(d);
    var text = chal ? "Hey " + chal.to + ", I scored " + chal.s + "/" + chal.n + " on your Vlyne! Now see if YOU know ME: " + link
      : "💜 " + d.n + " made a Vlyne quiz about themselves. Think you know them? Take it here: " + link;
    app.append(h("div", "big", "🎉"), h("h1", "", "Your Vlyne is ready!"), h("p", "", "Send this link to your friends. Whoever scores highest knows you best."));
    var c = h("div", "card"), i = h("input"); i.type = "text"; i.readOnly = true; i.value = link; c.append(i);
    var cp = B("Copy link", function () {
      i.select(); if (navigator.clipboard) navigator.clipboard.writeText(link); else document.execCommand("copy");
      cp.textContent = "Copied! ✅";
    });
    var wa = h("a", "btn wa", "Share on WhatsApp");
    wa.href = "https://wa.me/?text=" + encodeURIComponent(text); wa.target = "_blank"; wa.rel = "noopener";
    c.append(cp, wa); app.append(c);
    if (id) app.append(B("📊 Open my dashboard", function () { location.hash = "d=" + id; }, "gold"));
    if (id) { var keep = B("🔖 Copy my dashboard link (save it!)", function () { navigator.clipboard.writeText(base() + "#d=" + id); keep.textContent = "Copied! Paste it somewhere safe"; }, "ghost"); app.append(keep); }
    app.append(B("Preview", function () { location.hash = id ? id : "q=" + enc(d); }, "ghost"), B("Home", toHome, "ghost"));
    if (!id) app.append(h("p", "note", "Short links, the leaderboard and the dashboard are switched off, so this link is long. It still works fine."));
    chal = null;
  }

  function intro() {
    wipe();
    var k = cat(quiz.k), n = h("input"), av = h("div", "av", quiz.n.charAt(0).toUpperCase()), cnt = h("p", "note ctr");
    av.style.background = k ? k.c : "#ffe08a"; n.type = "text"; n.maxLength = 20; n.placeholder = "Your first name";
    app.append(bk("\u2190 Home", toHome), av, h("p", "inv", "💌 " + quiz.n + " invited you"), h("h1", "ctr", "How well do you know " + quiz.n + "?"));
    var t = h("div", "ctr"); if (k) t.append(h("span", "tag", k.e + " " + k.n + " \u00b7 " + quiz.q.length + " questions")); app.append(t, cnt);
    if (quiz.demo) cnt.textContent = "This is a demo quiz so you can see how it feels.";
    if (qid && live) results(qid, function (L) { if (L && L.length) cnt.textContent = "👥 " + L.length + (L.length > 1 ? " friends have" : " friend has") + " tried this \u00b7 top score " + L[0].s + "/" + L[0].t; });
    var c = h("div", "card"); c.append(h("label", "", "Your name"), n);
    app.append(c, B("Start 🚀", function () { if (!confirm("Are you 18 or older, or do you have a parent or guardian\u2019s permission to play?")) return; play(n.value.trim() || "A friend"); }, "gold"),
      h("p", "note", (qid ? "Your name and score will show on the leaderboard. " : "") + "Just for fun. For ages 18 and up, or with a parent or guardian\u2019s permission."));
  }

  function play(you) {
    var i = 0, s = 0, ans = [];
    function show() {
      wipe();
      var q = quiz.q[i], bar = h("div", "bar"), f = h("i"), c = h("div", "card q"), box = h("div", "opts");
      f.style.width = (i / quiz.q.length * 100) + "%"; bar.append(f);
      setTimeout(function () { f.style.width = ((i + .35) / quiz.q.length * 100) + "%"; }, 60);
      c.append(h("h2", "", q.t));
      q.o.forEach(function (o, k) {
        var b = h("button", "opt"); b.style.background = COL[k]; b.append(h("b", "", "ABCD"[k]), document.createTextNode(o));
        b.onclick = function () {
          box.classList.add("done"); b.classList.add("sel"); ans.push(k); if (k === q.c) s++;
          setTimeout(function () { i++; if (i < quiz.q.length) show(); else end(); }, 550);
        };
        box.append(b);
      });
      c.append(box); app.append(bk("\u2715 Quit", toHome), bar, h("p", "note", "Question " + (i + 1) + " of " + quiz.q.length), c);
    }
    function end() {
      wipe();
      var n = quiz.q.length, p = Math.round(s / n * 100), v = verdict(p, you, quiz.n), id = qid, cn = quiz.n, demo = quiz.demo;
      if (!demo) try { localStorage.setItem("vlyne_played", (Number(localStorage.getItem("vlyne_played")) || 0) + 1); } catch (e) {}
      var sc = h("div", "score", "0 / " + n), k = 0;
      app.append(h("p", "note ctr", you + ", you scored"), sc, h("div", "big", v.e), h("p", "v", v.t));
      var t = setInterval(function () { sc.textContent = (k++) + " / " + n; if (k > s) { clearInterval(t); sc.textContent = s + " / " + n; } }, 120);
      if (p >= 60) confetti();
      var info = { f: you, c: cn, s: s, n: n, e: v.e, v: v.t };
      var wa = h("a", "btn wa", "Send my result");
      wa.href = "https://wa.me/?text=" + encodeURIComponent(you + " scored " + s + "/" + n + " on " + cn + "\u2019s Vlyne " + v.e + " " + v.t + " Think you can beat me? " + location.href);
      wa.target = "_blank"; wa.rel = "noopener";
      var act = h("div", "ctr");
      act.append(B("📸 Result card", function () { shareCard(info, you + " scored " + s + "/" + n + " on " + cn + "\u2019s Vlyne! " + location.href); }, "gold"), wa,
        B("🔥 Challenge " + cn + " back", function () { chal = { to: cn, s: s, n: n }; location.hash = "new"; }, "pink"));
      app.append(act);
      var lb = h("div", "card"); lb.append(h("h2", "", "🏆 Leaderboard")); app.append(lb);
      if (demo) lb.append(h("p", "note", "This was a demo. Make your own Vlyne to get a real leaderboard of your friends."));
      else if (id && live) {
        lb.append(h("p", "note", "Saving your score..."));
        post("/" + id + "/results", { n: you.slice(0, 20), s: s, t: n, a: ans }, function (ok, st) {
          results(id, function (L, err) {
            lb.innerHTML = ""; lb.append(h("h2", "", "🏆 Leaderboard"));
            if (!ok) lb.append(h("p", "note", "Could not save your score (error " + st + ")."));
            if (!L) { lb.append(h("p", "note", "Could not load the leaderboard (error " + err + ")." )); return; }
            lb.append(h("p", "note", L.length + (L.length === 1 ? " friend has" : " friends have") + " answered"));
            L.slice(0, 5).forEach(function (r, j) { lb.append(row(r, j)); });
          });
        });
      } else lb.append(h("p", "note", "The leaderboard needs a short quiz link. Ask " + cn + " to share a new one."));
      var c = h("div", "card"); c.append(h("h2", "", "How it went"));
      quiz.q.forEach(function (q, j) {
        var good = ans[j] === q.c, r = h("p", "rev");
        r.append(h("span", good ? "ok" : "no", good ? "\u2713 " : "\u2717 "), document.createTextNode(q.t + (good ? "" : " You said " + q.o[ans[j]] + ". Answer: " + q.o[q.c] + ".")));
        c.append(r);
      });
      app.append(c, B("Make my own Vlyne ✨", function () { chal = null; location.hash = "new"; }, "ghost"), B("Home", toHome, "ghost"));
    }
    show();
  }

  function dash(id) {
    wipe(); app.append(h("div", "big", "📊"), h("h1", "", "Loading your dashboard..."));
    load(id, function (q) {
      if (!q) return broken();
      results(id, function (L, err) {
        wipe();
        var link = base() + "#" + id, k = cat(q.k);
        app.append(bk("\u2190 Home", toHome), h("div", "big", "📊"), h("h1", "", "Your dashboard"), h("p", "", (k ? k.e + " " : "") + q.n + "\u2019s Vlyne \u00b7 " + q.q.length + " questions"));
        function actions() {
          var wa = h("a", "btn wa", "Share quiz again");
          wa.href = "https://wa.me/?text=" + encodeURIComponent("Think you know me? Try my Vlyne quiz and see if you can top the leaderboard! " + link);
          wa.target = "_blank"; wa.rel = "noopener";
          app.append(wa, B("🔄 Refresh", function () { dash(id); }, "ghost"), B("Home", toHome, "ghost"));
        }
        if (!L) { app.append(h("div", "card", "Could not load the results (error " + err + "). Check your connection and refresh.")); return actions(); }
        if (!L.length) { app.append(h("div", "card", "No one has answered yet. Share your link and check back soon.")); return actions(); }
        var avg = Math.round(L.reduce(function (a, r) { return a + r.s / r.t; }, 0) / L.length * 100), top = L[0], worst = 2, wi = 0;
        q.q.forEach(function (x, i) {
          var r = L.filter(function (y) { return Array.isArray(y.a) && y.a[i] === x.c; }).length / L.length;
          if (r < worst) { worst = r; wi = i; }
        });
        var st = h("div", "stats");
        [["👥", String(L.length), L.length === 1 ? "friend answered" : "friends answered", "#ffc2e0"], ["📈", avg + "%", "average score", "#bde7ff"],
         ["🏆", top.n, "top scorer: " + top.s + "/" + top.t, "#ffe08a"], ["😅", "Q" + (wi + 1), "most missed question", "#c9f7d4"]].forEach(function (x) {
          var d = h("div", "st"); d.style.background = x[3]; d.append(h("div", "", x[0]), h("b", "", x[1]), h("span", "", x[2])); st.append(d);
        });
        var lb = h("div", "card"); lb.append(h("h2", "", "🏅 Who knows you best"), h("p", "note", "Tap a friend to see their answers."));
        L.forEach(function (r, i) { lb.append(row(r, i, q)); });
        var hq = h("div", "card"); hq.append(h("h2", "", "😅 Most missed: Q" + (wi + 1)), h("p", "", q.q[wi].t));
        app.append(st, lb, hq); actions();
        app.append(h("p", "note", "Names and scores are visible to people who have your quiz link, so friends should use first names or nicknames."));
      });
    });
  }

  function broken() { wipe(); app.append(h("div", "big", "😵"), h("h1", "", "This link looks broken"), h("p", "", "Ask your friend to send it again, or make your own quiz."), B("Create your Vlyne ✨", function () { location.hash = "new"; }, "gold"), B("Home", toHome, "ghost")); }

  function route() {
    var hs = location.hash;
    if (!/^#(new(\/[a-z]{2})?|q=[\w-]{1,6000}|(d=)?[a-z0-9]{8})$/.test(hs)) return;
    app = h("div"); app.id = "fq";
    document.getElementById("view").replaceChildren(app);
    document.getElementById("sidebar").classList.remove("open");
    var lg = /^#q=([\w-]{1,6000})$/.exec(hs), sh = /^#([a-z0-9]{8})$/.exec(hs), da = /^#d=([a-z0-9]{8})$/.exec(hs), nw = /^#new(?:\/([a-z]{2}))?$/.exec(hs);
    if (nw) { if (!nw[1]) return pick(); if (nw[1] === "cu") return edit(null); var k = cat(nw[1]); return k ? edit(k) : pick(); }
    if (lg) { try { var d = dec(lg[1]); if (valid(d)) { quiz = d; qid = null; return intro(); } } catch (e) {} return broken(); }
    if (sh && live) { wipe(); app.append(h("div", "big", "⏳"), h("h1", "", "Loading the quiz...")); return load(sh[1], function (d) { if (d) { quiz = d; qid = sh[1]; intro(); } else broken(); }); }
    if (da && live) return dash(da[1]);
    home();
  }
    window.addEventListener("hashchange", route);
  route();
})();
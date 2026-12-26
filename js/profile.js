/* Profile: photo, name, username, bio and links */
import { getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, runTransaction } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { socialLinks, brand, getPlayer, levelBar } from "./fb.js?v=2";

const auth = getAuth(getApp());
const db = getFirestore(getApp());
const PICKS = {
    animal: ["Spirit animal", ["🦁 Lion","🦊 Fox","🐼 Panda","🦉 Owl","🐺 Wolf","🐬 Dolphin","🦋 Butterfly","🐢 Turtle","🦅 Eagle","🐱 Cat"]],
    mood: ["Signature emoji", ["✨","🔥","😂","😎","🥰","👑","🎮","⚽","🎵","🍛"]],
    theme: ["Profile colour", ["Sunset","Ocean","Candy","Lime"]]
};
const options = Object.entries(PICKS).map(([key, [label, list]]) =>
    `<label>${label}<select name="${key}"><option value="">Choose</option>${list.map(v => `<option>${v}</option>`).join("")}</select></label>`).join("");
let data = null;      // the signed-in user's profile
let cover = "";
let photo = "";       // photo chosen in the editor

const box = document.createElement("dialog");
box.className = "auth-box profile-box";
box.innerHTML = `
  <form>
    <button type="button" data-x aria-label="Close">✕</button>
    <h2>Edit profile</h2>
    <label class="btn btn-secondary">Choose cover photo<input type="file" data-cover accept="image/*" hidden></label>
    <button type="button" class="link" data-nocover>Remove cover</button>
    <div class="photo-row">
      <div class="profile-avatar-large" data-preview></div>
      <div>
        <label class="btn btn-secondary">Choose photo<input type="file" accept="image/*" hidden></label>
        <button type="button" class="link" data-remove>Remove photo</button>
      </div>
    </div>
    <button type="button" class="btn btn-secondary" data-toon>🎲 Cartoon avatar (tap for another)</button>
    ${options}
    <label>Name<input name="fullName" maxlength="40" required autocomplete="name"></label>
    <label>Username<input name="username" required pattern="[A-Za-z0-9_]{3,20}" title="3–20 letters, numbers or _" autocapitalize="none"></label>
    <label>Bio<textarea name="bio" maxlength="160" rows="3" placeholder="Tell your friends about you"></textarea><small data-count></small></label>
    <label>Location<input name="location" maxlength="40" placeholder="Lagos, Nigeria"></label>
    <fieldset class="social-edit"><legend>Social media</legend>
      <div class="social-field" data-brand="instagram"><label>Instagram<input name="instagram" maxlength="100" placeholder="Username or profile link"></label><button type="button" class="link" data-clear="instagram" aria-label="Remove Instagram">✕</button></div>
      <div class="social-field" data-brand="tiktok"><label>TikTok<input name="tiktok" maxlength="100" placeholder="Username or profile link"></label><button type="button" class="link" data-clear="tiktok" aria-label="Remove TikTok">✕</button></div>
      <div class="social-field" data-brand="whatsapp"><label>WhatsApp<input name="whatsapp" maxlength="20" inputmode="tel" placeholder="2348012345678"></label><button type="button" class="link" data-clear="whatsapp" aria-label="Remove WhatsApp">✕</button></div>
      <div class="social-field" data-brand="website"><label>Website<input name="website" maxlength="100" inputmode="url" placeholder="https://"></label><button type="button" class="link" data-clear="website" aria-label="Remove Website">✕</button></div>
      <small>Anyone who opens your profile can see these. Leave WhatsApp empty to keep your number private.</small>
    </fieldset>
    <fieldset class="social-edit"><legend>Privacy</legend>
      <label class="check"><input type="checkbox" name="listed"> Let players find me in search</label>
      <label class="check"><input type="checkbox" name="challenges"> Accept challenges</label>
      <label class="check"><input type="checkbox" name="showActivity"> Show my activity to friends</label>
      <small>Your name, photo, username, bio, location and links are on your public profile.</small>
    </fieldset>
    <p role="alert"></p>
    <button class="btn btn-primary" data-save>Save profile</button>
  </form>`;
document.body.append(box);

const $ = s => box.querySelector(s);
const form = $("form");
box.querySelectorAll("[data-brand]").forEach(row => row.prepend(brand(row.dataset.brand)));
box.querySelectorAll("[data-clear]").forEach(b => { b.onclick = () => { form.elements[b.dataset.clear].value = ""; }; });
const TOGGLES = ["listed", "challenges", "showActivity"];
// Accepts a username or a pasted profile link
const handle = v => v.trim().replace(/^https?:\/\/(www\.)?(instagram|tiktok)\.com\//i, "").replace(/[?#].*$/, "").replace(/\/+$/, "").replace(/^@/, "");
const say = t => { $("[role=alert]").textContent = t; };
const initials = n => (n || "Player").split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
const safePhoto = p => /^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"')]+)$/.test(p || "") ? p : "";

function avatar(el, url, name) {
    if (!el) return;
    el.style.backgroundImage = url ? `url("${url}")` : "";
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.textContent = url ? "" : initials(name);
}

function paint() {
    const user = auth.currentUser;
    const name = data?.name || user?.displayName || "Player";
    const url = safePhoto(data?.photo);
    if (user && data) {
        avatar(document.getElementById("mini-avatar"), url, name);
        avatar(document.getElementById("top-profile"), url, name);
        document.getElementById("mini-name").textContent = name;
    }
    const card = document.querySelector("#view .profile-card");
    if (!card || !user || !data) return;
    avatar(card.querySelector(".profile-avatar-large"), url, name);
    card.querySelector(".cover")?.remove();
    if (safePhoto(data.cover)) {
        const img = new Image();
        img.className = "cover"; img.alt = ""; img.src = data.cover;
        card.prepend(img);
    }
    const info = card.querySelector(".profile-details");
    info.replaceChildren();
    const add = (tag, text, cls) => {
        const el = document.createElement(tag);
        el.textContent = text;
        if (cls) el.className = cls;
        info.append(el);
        return el;
    };
    card.dataset.theme = data.theme || "Sunset";
    add("h2", `${name} ${data.mood || ""}`);
    add("p", "@" + (data.username || ""));
    if (data.bio) add("p", data.bio, "profile-bio");
    if (data.animal) add("p", "Spirit animal: " + data.animal, "chip");
    if (data.location) add("p", "📍 " + data.location);
    info.append(socialLinks(data));
    getPlayer(user.uid).then(p => { if (info.isConnected && !info.querySelector(".level-bar")) info.append(levelBar(p.xp)); }).catch(console.warn);
}

async function load(user) {
    data = null;
    if (!user) {
        for (const id of ["mini-avatar", "top-profile"]) document.getElementById(id).style.backgroundImage = "";
        box.close();
        return;
    }
    try {
        const saved = (await getDoc(doc(db, "users", user.uid))).data() || {};
        if (auth.currentUser?.uid !== user.uid) return;
        data = { ...saved, name: saved.name || user.displayName || "Player",
            username: saved.username || `player_${user.uid.slice(0, 6)}`.toLowerCase(),
            photo: saved.photo ?? user.photoURL ?? "" };
        paint();
    } catch (error) { console.warn(error); }
}

function preview() { avatar($("[data-preview]"), safePhoto(photo), form.elements.fullName.value); }
function count() { $("[data-count]").textContent = `${form.elements.bio.value.length}/160`; }

// Square-crops and shrinks the picture so it fits in the profile record
async function shrink(file, w = 256, h = 256) {
    const img = await createImageBitmap(file);
    const scale = Math.max(w / img.width, h / img.height);
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    canvas.getContext("2d").drawImage(img, (w - img.width * scale) / 2, (h - img.height * scale) / 2, img.width * scale, img.height * scale);
    return canvas.toDataURL("image/jpeg", 0.82);
}

$("[data-cover]").onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    try { cover = await shrink(file, 900, 300); say("Cover ready. Tap Save profile."); }
    catch { say("That picture could not be opened. Try a JPG or PNG."); }
    event.target.value = "";
};
$("[data-nocover]").onclick = () => { cover = ""; say("Cover removed. Tap Save profile."); };
$("input[type=file]:not([data-cover])").onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    try { photo = await shrink(file); say(""); preview(); }
    catch { say("That picture could not be opened. Try a JPG or PNG."); }
    event.target.value = "";
};
$("[data-toon]").onclick = () => { photo = `https://api.dicebear.com/9.x/adventurer/svg?seed=${Math.random().toString(36).slice(2, 10)}&backgroundColor=ffd5dc,b6e3f4,ffdfbf`; preview(); };
$("[data-remove]").onclick = () => { photo = ""; preview(); };
$("[data-x]").onclick = () => box.close();
form.elements.bio.oninput = count;

document.addEventListener("click", async event => {
    if (!event.target.closest("[data-edit-profile]")) return;
    if (!auth.currentUser) return document.querySelector(".top-actions .btn-primary")?.click();
    await load(auth.currentUser);      // always edit the latest copy
    if (!data) return;
    for (const key of ["animal", "mood", "theme", "username", "bio", "location", "instagram", "tiktok", "website", "whatsapp"]) form.elements[key].value = data[key] || "";
    for (const key of TOGGLES) form.elements[key].checked = data[key] !== false;
    form.elements.fullName.value = data.name;
    photo = data.photo || "";
    cover = data.cover || "";
    say(""); count(); preview();
    box.showModal();
});

form.addEventListener("submit", async event => {
    event.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    const value = key => form.elements[key].value.trim();
    const next = {
        name: value("fullName"), username: value("username").toLowerCase(), bio: value("bio"),
        location: value("location"), instagram: handle(value("instagram")),
        tiktok: handle(value("tiktok")), website: value("website"), whatsapp: value("whatsapp").replace(/[\s()+-]/g, ""), photo, cover,
        animal: value("animal"), mood: value("mood"), theme: value("theme"), shared: true
    };
    for (const key of TOGGLES) next[key] = form.elements[key].checked;
    if (!next.name) return say("Add your name.");
    if (next.website && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(next.website)) return say("Enter the website in full, like https://example.com");
    for (const [key, label] of [["instagram", "Instagram"], ["tiktok", "TikTok"]])
        if (next[key] && !/^[A-Za-z0-9._]{1,30}$/.test(next[key])) return say(`Check your ${label} username.`);
    if (next.whatsapp && !/^[1-9]\d{7,14}$/.test(next.whatsapp)) return say("Enter your WhatsApp number with the country code and no leading 0, like 2348012345678.");
    const button = $("[data-save]");
    button.disabled = true; say("Saving...");
    try {
        // One transaction, so two people cannot take the same username
        await runTransaction(db, async tx => {
            const userRef = doc(db, "users", user.uid);
            const nameRef = doc(db, "usernames", next.username);
            const oldName = (await tx.get(userRef)).data()?.username;
            const taken = await tx.get(nameRef);
            const oldRef = oldName && oldName !== next.username ? doc(db, "usernames", oldName) : null;
            const old = oldRef ? await tx.get(oldRef) : null;
            if (taken.exists() && taken.data().uid !== user.uid) throw new Error("taken");
            if (!taken.exists()) tx.set(nameRef, { uid: user.uid });
            if (old?.exists() && old.data().uid === user.uid) tx.delete(oldRef);
            tx.set(userRef, next, { merge: true });
        });
        data = { ...data, ...next };
        await updateProfile(user, { displayName: next.name }).catch(console.warn);
        try { localStorage.setItem("vlyne_name", next.name); } catch {}
        paint();
        box.close();
    } catch (error) {
        console.warn(error);
        say(error.message === "taken" ? "That username is taken. Try another."
            : error.code === "permission-denied" ? "Saving is blocked. The database rules need updating."
            : "Could not save. Check your connection and try again.");
    } finally { button.disabled = false; }
});

window.addEventListener("vlyne-profile", paint);
onAuthStateChanged(auth, load);
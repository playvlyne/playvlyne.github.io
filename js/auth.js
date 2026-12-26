import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail, updateProfile, signOut }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, runTransaction }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp({
    apiKey: "AIzaSyDGD4UanW5QBKr4-38QqdVhxpkGAmbKI8g",
    authDomain: "vlyne-3e07c.firebaseapp.com",
    projectId: "vlyne-3e07c",
    messagingSenderId: "153456335216",
    appId: "1:153456335216:web:d9614db8c0a8eed76957b5"
});
const auth = getAuth(app);
const db = getFirestore(app);

const button = document.createElement("button");
button.type = "button";
button.className = "btn btn-primary";
button.textContent = "Sign in";
document.querySelector(".top-actions").append(button);

const box = document.createElement("dialog");
box.className = "auth-box";
box.innerHTML = `
  <form>
    <button type="button" data-x aria-label="Close">✕</button>
    <h2></h2>
    <input name="fullName" placeholder="Full name" maxlength="40" autocomplete="name">
    <input name="username" placeholder="Username" pattern="[A-Za-z0-9_]{3,20}" title="3–20 letters, numbers or _" autocomplete="username">
    <input name="email" type="email" placeholder="Email address" required autocomplete="email">
    <input name="password" type="password" placeholder="Password (6+ characters)" minlength="6" required>
    <label class="age"><input type="checkbox" name="age"> I am 18 or older, or have a parent's permission. <a href="privacy.html">Privacy</a></label>
    <p role="alert"></p>
    <button class="btn btn-primary" data-go></button>
    <button type="button" class="btn btn-secondary" data-google>Continue with Google</button>
    <button type="button" class="link" data-reset>Forgot password?</button>
    <button type="button" class="link" data-swap></button>
  </form>`;
document.body.append(box);

const $ = selector => box.querySelector(selector);
const form = $("form");
const say = text => { $("p").textContent = text; };
let creating = false;

function setMode(signUp) {
    creating = signUp;
    $("h2").textContent = signUp ? "Create account" : "Welcome back!";
    $("[data-go]").textContent = signUp ? "Sign up" : "Sign in";
    $("[data-swap]").textContent = signUp ? "Already have an account? Sign in" : "No account? Sign up";
    for (const name of ["fullName", "username", "age"]) {
        const field = form.elements[name];
        // The age box stays visible: Google can create a new account from either screen
        (name === "age" ? field.parentElement : field).hidden = !signUp && name !== "age";
        field.required = signUp;
        field.disabled = !signUp && name !== "age";
    }
    $("[data-reset]").hidden = signUp;
    say("");
}

const messages = {
    "auth/invalid-credential": "Wrong email or password.",
    "auth/email-already-in-use": "That email already has an account. Sign in instead.",
    "auth/weak-password": "Use at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign-in was closed.",
    "auth/unauthorized-domain": "This website is not yet authorised in Firebase.",
    "auth/operation-not-allowed": "This sign-in method is not switched on in Firebase."
};

async function run(task) {
    say("");
    try { await task(); }
    catch (error) {
        console.warn(error);
        say(error.message === "taken" ? "That username is taken. Try another." : messages[error.code] || `Something went wrong (${error.code || error.message}).`);
    }
}

// Creates the profile and reserves the username together; never stores the password or email
async function saveProfile(user, fullName, username) {
    const ref = doc(db, "users", user.uid);
    const wanted = (username || `player_${user.uid.slice(0, 6)}`).toLowerCase();
    const nameRef = doc(db, "usernames", wanted);
    await runTransaction(db, async tx => {
        const profile = await tx.get(ref);
        if (!username && profile.data()?.username) return;
        const taken = await tx.get(nameRef);
        if (taken.exists() && taken.data().uid !== user.uid) throw new Error("taken");
        if (!taken.exists()) tx.set(nameRef, { uid: user.uid });
        tx.set(ref, {
            name: fullName || user.displayName || "Player",
            username: wanted,
            createdAt: serverTimestamp()
        }, { merge: true });
    });
}

form.addEventListener("submit", event => {
    event.preventDefault();
    const { fullName, username, email, password } = form.elements;
    run(async () => {
        if (creating) {
            const { user } = await createUserWithEmailAndPassword(auth, email.value, password.value);
            await updateProfile(user, { displayName: fullName.value.trim() });
            showUser(user);
            try {
                await saveProfile(user, fullName.value.trim(), username.value);
            } catch (error) {
                await user.delete();     // so they can try again with the same email
                throw error;
            }
        } else {
            await signInWithEmailAndPassword(auth, email.value, password.value);
        }
        form.reset();
        box.close();
    });
});

$("[data-google]").onclick = () => run(async () => {
    if (!form.elements.age.checked) return say("Please tick the age box first.");
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
    await saveProfile(user);
    box.close();
});
$("[data-reset]").onclick = () => run(async () => {
    const email = form.elements.email.value;
    if (!email) return say("Type your email first.");
    await sendPasswordResetEmail(auth, email);
    say("If that email has an account, a reset link is on its way.");
});
$("[data-swap]").onclick = () => setMode(!creating);
$("[data-x]").onclick = () => box.close();

button.onclick = () => {
    if (auth.currentUser) {
        // Clear this device only once the account has a copy
        return syncQuizzes(auth.currentUser)
            .then(() => localStorage.removeItem("vlyne"))
            .catch(console.warn)
            .then(() => signOut(auth))
            .then(() => localStorage.removeItem("vlyne_name"))
            .then(() => window.dispatchEvent(new HashChangeEvent("hashchange")));
    }
    setMode(false);
    box.showModal();
};

function showUser(user) {
    const name = user ? user.displayName || "Player" : "Guest";
    if (user) localStorage.setItem("vlyne_name", name);
    const initials = name.split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
    document.getElementById("mini-name").textContent = user ? name : "Guest User";
    document.getElementById("mini-avatar").textContent = initials;
    document.getElementById("top-profile").textContent = initials;
    button.hidden = !!user;   // Sign out lives on the Profile page
    document.body.classList.toggle("signed-in", !!user);
    if (location.hash === "#profile") window.dispatchEvent(new HashChangeEvent("hashchange"));
}
// Keeps the list of quizzes on the account
async function syncQuizzes(user) {
    const ref = doc(db, "users", user.uid);
    const saved = (await getDoc(ref)).data()?.quizzes || [];
    let local = [];
    try { local = JSON.parse(localStorage.getItem("vlyne")) || []; } catch {}
    const all = [...new Map([...local, ...saved].map(q => [q.id, q])).values()].slice(0, 50);
    await setDoc(ref, { quizzes: all }, { merge: true });
    localStorage.setItem("vlyne", JSON.stringify(all));
    if (location.hash === "#profile") window.dispatchEvent(new HashChangeEvent("hashchange"));
}
const sync = () => auth.currentUser && syncQuizzes(auth.currentUser).catch(console.warn);
window.addEventListener("vlyne-quizzes", sync);
window.addEventListener("vlyne-delete", async ({ detail }) => {
    if (!auth.currentUser) return;
    const ref = doc(db, "users", auth.currentUser.uid);
    const list = (await getDoc(ref)).data()?.quizzes || [];
    await setDoc(ref, { quizzes: list.filter(q => q.id !== detail) }, { merge: true });
});
document.addEventListener("click", e => { if (e.target.closest("[data-sign-out]")) button.onclick(); });
onAuthStateChanged(auth, user => { showUser(user); sync(); });
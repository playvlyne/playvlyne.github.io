/* Vlyne's notification sender for Cloudflare Workers (free plan).
   Add one secret named SERVICE_ACCOUNT holding your Firebase service account file,
   and one Cron Trigger: every 15 minutes. Never upload that file anywhere else. */
const PROJECT = "vlyne-3e07c";
const WEB_KEY = "AIzaSyDGD4UanW5QBKr4-38QqdVhxpkGAmbKI8g";   // the public key the website already uses
const SITE = "https://playvlyne.github.io";
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const API = "https://firestore.googleapis.com/v1/";
const DAY = 24 * 3600000;
const TEXT = {
    request: "sent you a friend request", friend: "accepted your friend request", challenge: "challenged you to a quiz",
    accepted: "accepted your challenge", declined: "rejected your challenge", result: "finished your match",
    expired: "did not answer your challenge in time", message: "sent you a message"
};
const CORS = { "Access-Control-Allow-Origin": SITE, "Access-Control-Allow-Headers": "authorization, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };

/* ---------- signing in as the service account ---------- */
let saved = { token: "", until: 0 };
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const part = value => b64(new TextEncoder().encode(JSON.stringify(value)));

async function accessToken(env) {
    if (saved.until > Date.now() + 60000) return saved.token;
    const account = JSON.parse(env.SERVICE_ACCOUNT);
    const pem = account.private_key.replace(/-----[^-]+-----|\s/g, "");
    const key = await crypto.subtle.importKey("pkcs8", Uint8Array.from(atob(pem), c => c.charCodeAt(0)),
        { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
    const now = Math.floor(Date.now() / 1000);
    const body = part({ alg: "RS256", typ: "JWT" }) + "." + part({
        iss: account.client_email, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
        scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging"
    });
    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(body));
    const reply = await fetch("https://oauth2.googleapis.com/token", { method: "POST",
        body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: body + "." + b64(signature) }) });
    if (!reply.ok) throw new Error("Sign-in failed: " + reply.status);
    saved = { token: (await reply.json()).access_token, until: Date.now() + 3500000 };
    return saved.token;
}

/* ---------- database ---------- */
// The free plan allows 50 outside calls in one run, so they are counted
function client(token) {
    const state = { used: 1 };
    state.call = async (url, method = "GET", body) => {
        state.used++;
        return fetch(url, { method, headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
    };
    return state;
}
const value = v => !v ? undefined : "stringValue" in v ? v.stringValue : "integerValue" in v ? Number(v.integerValue)
    : "booleanValue" in v ? v.booleanValue : "timestampValue" in v ? v.timestampValue
    : "arrayValue" in v ? (v.arrayValue.values || []).map(value) : undefined;
const plain = doc => Object.fromEntries(Object.entries(doc?.fields || {}).map(([k, v]) => [k, value(v)]));
async function read(db, path) {
    const reply = await db.call(API + ROOT + "/" + path);
    if (reply.status === 404) return null;
    if (!reply.ok) throw new Error(`Read ${path}: ${reply.status}`);
    return reply.json();
}
const fieldIs = (field, v) => ({ fieldFilter: { field: { fieldPath: field }, op: "EQUAL", value: v } });

/* ---------- sending ---------- */
async function push(db, to, id, note) {
    if (!TEXT[note.type]) return;
    const found = await db.call(API + ROOT + ":runQuery", "POST", { structuredQuery: {
        from: [{ collectionId: "pushTokens" }], where: fieldIs("uid", { stringValue: to }), limit: 5 } });
    const phones = (await found.json()).filter(r => r.document).map(r => r.document.name);
    if (!phones.length) return;
    const sender = plain(await read(db, `players/${note.from}`));
    const counted = await db.call(API + ROOT + `/users/${to}:runAggregationQuery`, "POST", { structuredAggregationQuery: {
        structuredQuery: { from: [{ collectionId: "inbox" }], where: fieldIs("read", { booleanValue: false }) },
        aggregations: [{ alias: "n", count: {} }] } });
    const unread = Number((await counted.json())[0]?.result?.aggregateFields?.n?.integerValue) || 1;
    const hash = note.type === "message" ? `chat/${note.from}` : note.type === "friend" ? "friends" : note.match ? `match/${note.match}` : "inbox";
    for (const name of phones) {
        const reply = await db.call(`https://fcm.googleapis.com/v1/projects/${PROJECT}/messages:send`, "POST", { message: {
            token: name.split("/").pop(),
            data: { title: "Vlyne", body: `${sender.name || "A player"} ${TEXT[note.type]}`, tag: id, hash, count: String(Math.min(unread, 50)) },
            webpush: { headers: { Urgency: "high", TTL: "86400" } }
        } });
        if (reply.status === 404) await db.call(API + name, "DELETE");     // that phone no longer exists
    }
}

// The website asks for one notice it has just written to be sent
async function sendOne(request, env) {
    const idToken = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
    const { to, id } = await request.json().catch(() => ({}));
    if (!idToken || !/^[A-Za-z0-9]{1,128}$/.test(to || "") || !/^[A-Za-z0-9_]{1,200}$/.test(id || "")) return 400;
    // Who is asking? Google checks the sign-in token
    const who = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + WEB_KEY,
        { method: "POST", headers: { "Content-Type": "application/json", Referer: SITE + "/" }, body: JSON.stringify({ idToken }) });
    const uid = who.ok ? (await who.json()).users?.[0]?.localId : null;
    if (!uid) return 401;
    const db = client(await accessToken(env));
    const doc = await read(db, `users/${to}/inbox/${id}`);
    const note = plain(doc);
    // Only the player who wrote a notice can send it, only while it is new, and only once
    if (!doc || note.from !== uid || note.pushed || Date.now() - Date.parse(note.at) > 300000) return 403;
    const claim = await db.call(`${API}${doc.name}?updateMask.fieldPaths=pushed&currentDocument.updateTime=${encodeURIComponent(doc.updateTime)}`,
        "PATCH", { fields: { pushed: { booleanValue: true } } });
    if (!claim.ok) return 409;
    await push(db, to, id, note);
    return 200;
}

// Every 15 minutes: tell challengers when nobody answered within 24 hours
async function expire(env) {
    const db = client(await accessToken(env));
    const found = await db.call(API + ROOT + ":runQuery", "POST", { structuredQuery: {
        from: [{ collectionId: "pending" }], orderBy: [{ field: { fieldPath: "at" } }], limit: 10,
        where: { fieldFilter: { field: { fieldPath: "at" }, op: "LESS_THAN_OR_EQUAL", value: { timestampValue: new Date(Date.now() - DAY).toISOString() } } } } });
    for (const row of (await found.json()).filter(r => r.document)) {
        if (db.used > 25) break;                 // the rest wait for the next run
        const id = row.document.name.split("/").pop();
        const match = plain(await read(db, `matches/${id}`));
        const reply = await db.call(API + ROOT + `/matches/${id}/entries`);
        const answered = new Set(((await reply.json()).documents || []).map(d => d.name.split("/").pop()));
        for (const from of (match.players || []).filter(p => p !== match.host && !answered.has(p))) {
            const notice = `expired_${from}_${id}`;
            const at = new Date().toISOString();
            // Creating fails if it already exists, so there are no duplicates
            const made = await db.call(API + ROOT + `/users/${match.host}/inbox?documentId=${notice}`, "POST", { fields: {
                type: { stringValue: "expired" }, from: { stringValue: from }, match: { stringValue: id },
                read: { booleanValue: false }, at: { timestampValue: at } } });
            if (made.ok && db.used < 35) await push(db, match.host, notice, { type: "expired", from, match: id });
        }
        await db.call(API + row.document.name, "DELETE");
    }
}

export default {
    async fetch(request, env) {
        if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
        if (request.method !== "POST") return new Response("Vlyne sender is running.");
        try { return new Response(null, { status: await sendOne(request, env), headers: CORS }); }
        catch (error) { console.log(error.message); return new Response(null, { status: 500, headers: CORS }); }
    },
    async scheduled(event, env, context) { context.waitUntil(expire(env)); }
};

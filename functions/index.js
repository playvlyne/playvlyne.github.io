/* Vlyne's online sender. Deploy with: firebase deploy --only functions */
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { setGlobalOptions } = require("firebase-functions/v2");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, Timestamp, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();
setGlobalOptions({ maxInstances: 5 });
const db = getFirestore();
const DAY = 24 * 3600000;
const TEXT = {
    request: "sent you a friend request", friend: "accepted your friend request", challenge: "challenged you to a quiz",
    accepted: "accepted your challenge", declined: "rejected your challenge", result: "finished your match",
    expired: "did not answer your challenge in time"
};

// Every new Inbox notice goes to the player's phones
exports.sendNotice = onDocumentCreated("users/{uid}/inbox/{id}", async event => {
    const note = event.data.data();
    const { uid, id } = event.params;
    const phones = (await db.collection("pushTokens").where("uid", "==", uid).limit(20).get()).docs;
    if (!phones.length || !TEXT[note.type]) return;
    const sender = (await db.doc(`players/${note.from}`).get()).data();
    const unread = (await db.collection(`users/${uid}/inbox`).where("read", "==", false).count().get()).data().count;
    const hash = note.type === "friend" ? "friends" : note.match ? `match/${note.match}` : "inbox";
    const reply = await getMessaging().sendEachForMulticast({
        tokens: phones.map(p => p.id),
        data: { title: "Vlyne", body: `${sender?.name || "A player"} ${TEXT[note.type]}`, tag: id, hash, count: String(Math.min(unread, 50)) },
        webpush: { headers: { Urgency: "high", TTL: "86400" } }
    });
    // Forget phones that no longer exist
    await Promise.all(reply.responses.map((r, i) => r.error?.code === "messaging/registration-token-not-registered" ? phones[i].ref.delete() : null));
});

// Tells the challenger when nobody answered within 24 hours
exports.expireChallenges = onSchedule("every 15 minutes", async () => {
    const now = Date.now();
    const old = await db.collection("matches")
        .where("at", "<=", Timestamp.fromMillis(now - DAY))
        .where("at", ">", Timestamp.fromMillis(now - 2 * DAY)).get();
    for (const match of old.docs) {
        const data = match.data();
        if (data.expiryChecked) continue;
        const answered = new Set((await match.ref.collection("entries").get()).docs.map(d => d.id));
        for (const from of data.players.filter(p => p !== data.host && !answered.has(p))) {
            // A fixed id, so the same notice is never made twice
            await db.doc(`users/${data.host}/inbox/expired_${from}_${match.id}`)
                .create({ type: "expired", from, match: match.id, read: false, at: FieldValue.serverTimestamp() })
                .catch(error => { if (error.code !== 6) throw error; });
        }
        await match.ref.update({ expiryChecked: true });
    }
});

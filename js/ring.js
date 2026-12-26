/* Asks the sender to deliver a notice to the other player's phone. The Inbox works without it. */
<<<<<<< HEAD
import { auth } from "./fb.js?v=6";
import { SENDER_URL } from "./push-config.js?v=6";
=======
import { auth } from "./fb.js?v=5";
import { SENDER_URL } from "./push-config.js?v=5";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

export function ringPhone(to, id) {
    if (!SENDER_URL || !auth.currentUser) return;
    auth.currentUser.getIdToken().then(token => fetch(SENDER_URL, { method: "POST", keepalive: true,
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify({ to, id }) }))
        .catch(console.warn);
}

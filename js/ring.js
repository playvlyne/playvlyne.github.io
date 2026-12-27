/* Asks the sender to deliver a notice to the other player's phone. The Inbox works without it. */
import { auth } from "./fb.js?v=10";
import { SENDER_URL } from "./push-config.js?v=10";

export function ringPhone(to, id) {
    if (!SENDER_URL || !auth.currentUser) return;
    auth.currentUser.getIdToken().then(token => fetch(SENDER_URL, { method: "POST", keepalive: true,
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify({ to, id }) }))
        .catch(console.warn);
}

/* Private messages between friends. The database rules allow only the two friends to read or write them. */
<<<<<<< HEAD
import { fs, ref, col, rows, millis, me, pair, el, button, toast, face, getPlayer, ago } from "./fb.js?v=6";
import { notify } from "./match.js?v=15";
=======
import { fs, ref, col, rows, millis, me, pair, el, button, toast, face, getPlayer, ago } from "./fb.js?v=5";
import { notify } from "./match.js?v=14";
>>>>>>> c7981266703901134b0d2c3b4ccc0c4f167150db

export function renderChat(box, uid, isFriend) {
    if (!isFriend) {
        const back = el("a", "btn btn-secondary", "Go to Friends");
        back.href = "#friends";
        box.append(el("h1", "", "Messages"), el("p", "", "You can only message friends."), back);
        return null;
    }
    const chat = pair(me(), uid);
    const head = el("a", "who chat-head");
    head.href = "#u/" + uid;
    getPlayer(uid).then(p => head.replaceChildren(face(p), el("strong", "", p.name))).catch(console.warn);
    const list = el("div", "chat-list");
    list.setAttribute("aria-live", "polite");
    list.append(el("p", "muted", "Loading messages..."));
    const form = el("form", "chat-form");
    const input = el("input");
    input.maxLength = 500; input.placeholder = "Write a message"; input.autocomplete = "off";
    input.setAttribute("aria-label", "Message");
    const send = el("button", "btn btn-primary", "Send");
    form.append(input, send);
    form.onsubmit = event => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        // Not awaited: the message shows at once and is sent when the connection allows
        fs.addDoc(col("chats", chat, "messages"), { from: me(), text, at: fs.serverTimestamp() })
            .then(() => notify(uid, "message").catch(() => {}))     // one unread notice per friend is enough
            .catch(error => { console.warn(error); input.value ||= text; toast("Message not sent."); });
    };
    const report = button("⚑ Report", async () => {
        const reason = prompt("What is wrong?");
        if (!reason?.trim()) return;
        await fs.addDoc(col("reports"), { from: me(), about: uid, reason: ("Chat: " + reason.trim()).slice(0, 300), at: fs.serverTimestamp() });
        toast("Report sent. Thank you.");
    });
    box.append(head, list, form, el("p", "tiny-note", "Other players cannot see this chat. To block this friend, tap their name."), report);
    return fs.onSnapshot(fs.query(col("chats", chat, "messages"), fs.orderBy("at", "desc"), fs.limit(100)), snap => {
        const items = rows(snap).reverse().map(m => {
            const mine = m.from === me();
            const bubble = el("div", "msg" + (mine ? " mine" : ""));
            bubble.append(el("p", "", m.text), el("small", "", ago(m.at)));
            if (mine) {
                const remove = el("button", "link", "Delete");
                remove.type = "button";
                remove.onclick = () => confirm("Delete this message for both of you?")
                    && fs.deleteDoc(ref("chats", chat, "messages", m.id)).catch(() => toast("Could not delete it."));
                bubble.append(remove);
            }
            return bubble;
        });
        list.replaceChildren(...(items.length ? items : [el("p", "muted", "No messages yet. Say hello.")]));
        list.scrollTop = list.scrollHeight;
    }, error => { console.warn(error); list.replaceChildren(el("p", "", "Messages could not load. Check your connection.")); });
}

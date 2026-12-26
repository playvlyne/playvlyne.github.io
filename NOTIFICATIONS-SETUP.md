# Phone notifications with Cloudflare (free, no card)

First upload the new website files and publish `firestore.rules` in Firebase. A computer makes this easier.

## 1. Make the Worker
1. Sign up at https://dash.cloudflare.com (free).
2. Go to Workers & Pages > Create > Worker. Name it `vlyne-push` and Deploy.
3. Choose Edit code. Delete everything there, paste all of `cloudflare/worker.js`, then Deploy.

## 2. Get the private Firebase key
Firebase console > Project settings > Service accounts > Generate new private key.
A file downloads. It gives full control of your database:
never send it to anyone, never put it on GitHub, and delete the file after step 3.

## 3. Give it to Cloudflare
Open the Worker > Settings > Variables and Secrets > Add.
Type: Secret. Name: `SERVICE_ACCOUNT`. Value: open the downloaded file, copy everything, paste. Deploy.

## 4. Add the timer
Worker > Settings > Triggers > Cron Triggers > Add. Choose every 15 minutes (`*/15 * * * *`).

## 5. Connect the website
Copy the Worker's address (it ends in `.workers.dev`).
On GitHub, open `js/push-config.js`, tap the pencil, put the address between the quotes after `SENDER_URL =`, and commit.
Do not add a `/` at the end.

## 6. Test with two accounts
Wait about 10 minutes and reopen Vlyne. On iPhone, add it to the Home Screen first and open it from there.
On the second phone: Inbox > Turn on phone notifications. Then send it a challenge.

Already uploaded a `functions` folder or `firebase.json`? You can delete both; they are no longer used.

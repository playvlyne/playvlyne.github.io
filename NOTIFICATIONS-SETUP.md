# Setting up the new features

Do these in order. Steps 1 and 2 need no payment.

## 1. Database rules (needed for challenges to work at all)
Firebase console > Firestore Database > Rules. Replace everything with the contents of `firestore.rules`, then Publish.
Upload the new website files at the same time, because old files and new rules do not match.

## 2. Notification key
Firebase console > Project settings > Cloud Messaging > Web Push certificates > Generate key pair.
Copy the long public key into `js/push.js`, between the quotes in `const VAPID_KEY = "";`, then upload that file.
Until you do this, the notification button stays hidden.

## 3. Upgrade to Blaze
Firebase console > Upgrade. Then set a budget alert so you hear about any charges early.
An alert warns you; it does not stop spending.

## 4. Deploy the sender
1. Open https://shell.cloud.google.com in your browser and sign in with your Firebase account.
2. Upload the zip (menu with three dots > Upload).
3. Run these one at a time:

       unzip vlyne-complete.zip -d vlyne
       cd vlyne/functions && npm install && cd ..
       firebase login --no-localhost
       firebase deploy --only functions --project vlyne-3e07c

If it asks to enable APIs, say yes. The first try can fail while they switch on; wait a few minutes and run the last line again.
If it complains about a region, note your database location (Firestore Database page) and ask for help with that message.

## 5. Test with two phones
On iPhone, add Vlyne to the Home Screen first and open it from there (iOS 16.4 or later).
Sign in, open Inbox, tap "Turn on phone notifications", then send a challenge from the other phone.

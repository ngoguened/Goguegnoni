# Sprint 1 plan

By the end of this sprint, all four of you can open one link on your own phone, sign in with Google, and see "Hi, [your name]" with a sign-out button. Anyone else who signs in sees "This app is for the family". Meals, photos and points wait for later sprints.

It takes 15 minutes of planning and 60 minutes of building. Everyone works around one computer, with the least experienced person typing first and a swap at every step.

This repository is public. Don't add names or email addresses to this file.

## Before you start

- [ ] The building computer has [Node.js](https://nodejs.org) 24.12 or newer. Check with `node --version`. Node runs the tools that build the app, and the Firebase packages need this version.
- [ ] That computer has the latest version of this repository, and Claude or Gemini opens in that folder.
- [ ] The project owner is there with the Google account that will own the Firebase project.
- [ ] Each person knows which Google account they will sign in with, and is signed in to it on their phone.

## Planning (15 min)

1. Read the goal above aloud and agree on it. If someone wants more, write it down for sprint 2.
2. Decide the typing order.
3. Skim the five steps below, so everyone knows what is coming.

## Step 1: Create the Firebase project (0–15 min)

Firebase is Google's ready-made back end. It gives you sign-in, a database and a web address without running a server. The project owner does this part in the browser while the others finish the checks above.

1. In the [Firebase console](https://console.firebase.google.com), create a project. Turn Google Analytics off, because you don't need it.
2. Open **Security > Authentication**. On the **Sign-in method** tab, turn on **Google** and save.
3. Open **Databases & Storage > Firestore** and create a database. Choose **us-east1** and **production mode**. Production mode means nobody can read anything until you write a rule that allows it.
4. In Firestore, add a collection called `members` with one document per person. The document ID is their Google email address in lowercase. Give it one text field, `name`, with their first name.

> ⚠️ Check the location twice. It can't be changed after the database is created.

**Why a members list?** This repository is public, so your email addresses can't be written in the code or in the security rules. Keeping them in the database lets the rules check the list without showing it to anyone.

**Done when:** the `members` collection has four documents.

## Step 2: Create the bare app (15–25 min)

React builds the screens, TypeScript catches mistakes as you type, and Vite turns both into files a phone can open. Paste this into Claude or Gemini:

```text
Use the goguegnoni skill. We are on sprint 1, step 2. Create a bare React and TypeScript app with Vite at the root of this repo, on a new branch. Keep the existing files. It should show only the word "Goguegnoni", sized for a phone. Add a web manifest with the name and a simple icon, so it can be added to a home screen. Explain each step before you do it.
```

**Watch for:** if the setup tool says the folder isn't empty, choose to keep the existing files. Removing them would delete your project rules.

**Done when:** `npm run dev` shows the page on the computer.

## Step 3: Put it online (25–35 min)

Go live while the app is almost empty. If something in the setup is wrong, there is very little to search through.

1. The project owner runs `npx firebase-tools login` and signs in. This lets the computer publish to your project.
2. Paste this:

   ```text
   Sprint 1, step 3. Set up Firebase Hosting and Firestore for this app, using our existing Firebase project. Serve the "dist" folder as a single-page app, and don't overwrite index.html. Make the Firestore rules deny everything for now. Then build and deploy, and explain what each new file is for.
   ```

3. Everyone opens the `firebaseapp.com` version of the link on their phone. Firebase also gives you a `web.app` address, but [Google sign-in needs less setup on the first one](https://firebase.google.com/docs/auth/web/redirect-best-practices).
4. Open a pull request, which is a proposed change that others can read first. Someone who wasn't typing reads it, then merges it.

**Done when:** all four phones show the page. This is also your fallback: if time runs short, stop here and do sign-in next time.

## Step 4: Add sign-in for the four of you (35–50 min)

Google sign-in proves who someone is. It doesn't decide whether they are allowed in, because anyone with a Google account can complete it. The security rules decide that, and they run on Google's servers, where nobody can get around them by changing the app.

Paste this:

```text
Sprint 1, step 4, on a new branch. Add Google sign-in with signInWithPopup. After sign-in, read the document in "members" whose ID is the user's email in lowercase. If it exists, show "Hi, [name]" and a sign-out button. If not, show "This app is for the family" and a sign-out button. Write Firestore rules that let a signed-in user with a verified email get only their own members document. Deny listing, all writes and everything else. Keep the Firebase code in its own file, apart from the screens. Never put an email address or a name in the repo. Explain the rules line by line, then build and deploy both hosting and rules.
```

**Watch for:**

- **The Firebase settings in the code are fine to publish.** The web `apiKey` only identifies your project. A service account key is different: it gives full access and must never be in the repo.
- **An "unauthorized domain" error on the computer** means `localhost` must be added under Authentication > Settings > Authorized domains.
- **"This app is for the family" shown to one of you** usually means a typo or a capital letter in that person's `members` document ID.

Open a second pull request. The reader checks that it contains no email addresses, then merges it.

**Done when:** the person typing can sign in and out on their own phone.

## Step 5: Everyone tries it (50–60 min)

1. Each person opens the link and signs in.
2. Each person adds it to their home screen. On iPhone, use Share > Add to Home Screen in Safari. On Android, use the Chrome menu. Open it from the new icon, and sign in again if it asks.
3. Sign in once with a Google account that isn't on the list. It should show "This app is for the family".
4. Choose the sprint 2 pairs, mixing experience levels. One pair builds adding a meal and the other builds the feed.

## Sprint 1 is finished when

- [ ] Four phones show "Hi, [name]" from the home screen icon.
- [ ] An account that isn't on the list is turned away.
- [ ] Both pull requests are merged, with no email addresses or names in them.

## Before sprint 2

Photo storage [needs Firebase's pay-as-you-go plan](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024), so the project owner will need to add a card and a $5 budget alert before then. Nothing in this sprint should need a card.

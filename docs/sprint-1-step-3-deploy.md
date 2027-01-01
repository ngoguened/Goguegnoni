# Sprint 1, Step 3: Deploying Goguegnoni

These steps are for the **Firebase project owner** to publish the bare app and Firestore rules from their computer.

> This repository is public. Don't commit names, email addresses, or private keys.

## Before you start

Make sure you have:

- [Node.js](https://nodejs.org) 22.12 or newer (check with `node --version`)
- Git installed
- Access to the Google account that owns the Firebase project from Step 1

## 1. Get the branch on your computer

If you **don't** have the repository cloned yet:

```bash
git clone https://github.com/ngoguened/Goguegnoni.git
cd Goguegnoni
git checkout sprint-1-step-2-vite-scaffold
```

If you **already** have the repository cloned:

```bash
git fetch origin
git checkout sprint-1-step-2-vite-scaffold
git pull
```

## 2. Install the app's packages

This downloads React, Vite, and TypeScript into `node_modules/` (which is ignored by Git):

```bash
npm install
```

## 3. Sign in to Firebase and pick your project

1. Sign in with the Google account that owns the Firebase project:

   ```bash
   npx firebase-tools login
   ```

   This opens a browser window to authorize the Firebase CLI on your computer.

2. Connect this folder to your existing Firebase project from Step 1:

   ```bash
   npx firebase-tools use --add
   ```

   - Select your Firebase project from the list.
   - When asked for an alias, type `default` and press Enter.

   This creates a `.firebaserc` file that remembers your Firebase project ID.

## 4. Build and deploy

1. Build the production files into the `dist/` folder:

   ```bash
   npm run build
   ```

2. Publish both Firebase Hosting (the web app) and the deny-all Firestore rules:

   ```bash
   npx firebase-tools deploy
   ```

When it finishes, Firebase prints your Hosting URL.

## 5. Try it on all four phones

Everyone opens the **`firebaseapp.com`** version of the link on their phone:

```text
https://<your-project-id>.firebaseapp.com
```

*(Use `.firebaseapp.com` rather than `.web.app` so Google sign-in needs less setup in Step 4.)*

You should see **"Goguegnoni"** centered on the screen.

## 6. Save `.firebaserc` (optional) and merge the PR

If you want future deploys to work without running `use --add` again, commit and push `.firebaserc` to this same branch. The project ID is safe to commit—it's the same public ID shown in your `.firebaseapp.com` URL.

```bash
git add .firebaserc
git commit -m "Link Firebase project for Hosting and Firestore deploys"
git push
```

Finally, have someone else in the family read **PR #4** on GitHub (checking that there are no names or email addresses) and merge it.

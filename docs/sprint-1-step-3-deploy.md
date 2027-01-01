# Deploying Goguegnoni

These steps are for the **Firebase project owner** to publish the app and the Firestore security rules from their computer. Run them whenever a pull request with app or rules changes has been merged.

> This repository is public. Don't commit names, email addresses, or private keys in files.

## Before you start

Make sure you have:

- [Node.js](https://nodejs.org) 24.12 or newer (check with `node --version`). The Firebase packages the app uses need it.
- Git installed
- Access to the Google account that owns the Firebase project

## 1. Get the latest code

Everything merged lives on the repository's main branch, `claude/project-thread-n8lpzh`.

If you **don't** have the repository cloned yet:

```bash
git clone https://github.com/ngoguened/Goguegnoni.git
cd Goguegnoni
```

If you **already** have it cloned:

```bash
git checkout claude/project-thread-n8lpzh
git pull
```

## 2. Install the app's packages

This downloads React, Vite, TypeScript and Firebase into `node_modules/` (which Git ignores):

```bash
npm install
```

## 3. Sign in to Firebase

Sign in with the Google account that owns the Firebase project:

```bash
npx firebase-tools login
```

This opens a browser window to authorize the Firebase CLI on your computer. You only need to do it once per computer.

You don't need to pick a project: the `.firebaserc` file in the repository already points at it.

## 4. Build and deploy

1. Build the production files into the `dist/` folder:

   ```bash
   npm run build
   ```

2. Publish both Firebase Hosting (the web app) and the Firestore security rules:

   ```bash
   npx firebase-tools deploy
   ```

When it finishes, Firebase prints your Hosting URL.

## 5. Try it on all four phones

Everyone opens the **`firebaseapp.com`** version of the link on their phone (both Android and iPhone):

```text
https://<your-project-id>.firebaseapp.com
```

*(Use `.firebaseapp.com` rather than `.web.app`, because Google sign-in needs less setup on it.)*

Each person should be able to sign in with Google and see "Hi, [your name]". To test the home screen icon, add it to the home screen from Safari on iPhone (**Share > Add to Home Screen**) or Chrome on Android (**Menu > Add to Home screen**).

If a phone still shows the old version, close the app or tab and open it again (or remove and re-add the home screen icon if the icon changed).

import { FirebaseError, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";

// Public web app config from Firebase Console -> Project settings -> Your apps.
// Unlike a service account key, these values only identify your project and are safe to commit.
const firebaseConfig = {
  apiKey: "AIzaSyBYnnWqkF93kHeMfsMP1eh0iX9mia-c4yA",
  authDomain: "goguegnoni-45b06.firebaseapp.com",
  projectId: "goguegnoni-45b06",
  storageBucket: "goguegnoni-45b06.firebasestorage.app",
  messagingSenderId: "184055296552",
  appId: "1:184055296552:web:4491e965088585a358fb1d",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export interface SignedInUser {
  email: string | null;
  emailVerified: boolean;
}

export function subscribeToAuth(
  callback: (user: SignedInUser | null) => void,
): () => void {
  return onAuthStateChanged(auth, (firebaseUser) => {
    if (!firebaseUser) {
      callback(null);
      return;
    }

    callback({
      email: firebaseUser.email,
      emailVerified: firebaseUser.emailVerified,
    });
  });
}

export async function signInWithGoogle(): Promise<void> {
  await signInWithPopup(auth, googleProvider);
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function getMemberName(email: string): Promise<string | null> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    return null;
  }

  try {
    const memberRef = doc(db, "members", normalizedEmail);
    const snapshot = await getDoc(memberRef);

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();
    if (typeof data.name === "string" && data.name.trim().length > 0) {
      return data.name.trim();
    }

    return null;
  } catch (error) {
    if (error instanceof FirebaseError && error.code === "permission-denied") {
      return null;
    }
    throw error;
  }
}

export function getAuthErrorMessage(error: unknown): string | null {
  if (error instanceof FirebaseError) {
    if (
      error.code === "auth/popup-closed-by-user" ||
      error.code === "auth/cancelled-popup-request"
    ) {
      return null;
    }
    if (error.code === "auth/popup-blocked") {
      return "Your browser blocked the sign-in popup. Please allow popups and try again.";
    }
    if (error.code === "auth/unauthorized-domain") {
      return "This address isn't authorized for sign-in yet. Add it under Firebase Authentication -> Settings -> Authorized domains.";
    }
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

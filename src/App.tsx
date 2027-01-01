import { useEffect, useState } from "react";
import {
  getAuthErrorMessage,
  getMemberName,
  signInWithGoogle,
  signOutUser,
  subscribeToAuth,
} from "./firebase";

type ScreenState =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "member"; name: string }
  | { status: "not-member" }
  | { status: "error"; message: string };

export default function App() {
  const [screen, setScreen] = useState<ScreenState>({ status: "loading" });
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let latestRequestId = 0;

    const unsubscribe = subscribeToAuth(async (user) => {
      const requestId = ++latestRequestId;
      setAuthError(null);

      if (!user) {
        setScreen({ status: "signed-out" });
        return;
      }

      if (!user.email || !user.emailVerified) {
        setScreen({ status: "not-member" });
        return;
      }

      setScreen({ status: "loading" });

      try {
        const name = await getMemberName(user.email);
        if (requestId !== latestRequestId) {
          return;
        }

        if (name) {
          setScreen({ status: "member", name });
        } else {
          setScreen({ status: "not-member" });
        }
      } catch (error) {
        if (requestId !== latestRequestId) {
          return;
        }

        const message =
          getAuthErrorMessage(error) ??
          "Could not check your family membership. Please try again.";
        setScreen({ status: "error", message });
      }
    });

    return () => {
      latestRequestId++;
      unsubscribe();
    };
  }, []);

  async function handleSignIn() {
    setBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      const message = getAuthErrorMessage(error);
      if (message) {
        setAuthError(message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    setBusy(true);
    setAuthError(null);
    try {
      await signOutUser();
    } catch (error) {
      const message = getAuthErrorMessage(error);
      if (message) {
        setAuthError(message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="screen">
      <div className="card">
        {screen.status === "loading" && (
          <>
            <h1 className="title">Goguegnoni</h1>
            <p className="message">Checking sign-in...</p>
          </>
        )}

        {screen.status === "signed-out" && (
          <>
            <h1 className="title">Goguegnoni</h1>
            <button
              type="button"
              className="button"
              onClick={handleSignIn}
              disabled={busy}
            >
              {busy ? "Signing in..." : "Sign in with Google"}
            </button>
          </>
        )}

        {screen.status === "member" && (
          <>
            <h1 className="title">Hi, {screen.name}</h1>
            <button
              type="button"
              className="button button-secondary"
              onClick={handleSignOut}
              disabled={busy}
            >
              {busy ? "Signing out..." : "Sign out"}
            </button>
          </>
        )}

        {screen.status === "not-member" && (
          <>
            <h1 className="title">This app is for the family</h1>
            <button
              type="button"
              className="button button-secondary"
              onClick={handleSignOut}
              disabled={busy}
            >
              {busy ? "Signing out..." : "Sign out"}
            </button>
          </>
        )}

        {screen.status === "error" && (
          <>
            <h1 className="title">Goguegnoni</h1>
            <p className="error" role="alert">
              {screen.message}
            </p>
            <button
              type="button"
              className="button button-secondary"
              onClick={handleSignOut}
              disabled={busy}
            >
              {busy ? "Signing out..." : "Sign out"}
            </button>
          </>
        )}

        {authError && (
          <p className="error" role="alert">
            {authError}
          </p>
        )}
      </div>
    </main>
  );
}

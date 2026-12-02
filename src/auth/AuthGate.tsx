import "./auth.css";
import React, { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type Props = {
  children: React.ReactNode;
};

export default function AuthGate({ children }: Props) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<
    "login" | "register" | "forgot" | "reset"
  >("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, current) => {
        if (!active) return;

        setSession(current);
        setLoading(false);

        if (event === "PASSWORD_RECOVERY") {
          setMode("reset");
        }

        if (event === "SIGNED_OUT") {
          setMode("login");
          setPassword("");
        }
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: "https://language.michaeltech.ch/"
          }
        });

        if (error) throw error;

        if (!data.session) {
          setMessage(
            "Bitte bestätige deine E-Mail-Adresse."
          );
        }

      } else if (mode === "forgot") {
        const { error } =
          await supabase.auth.resetPasswordForEmail(
            email.trim(),
            {
              redirectTo: "https://language.michaeltech.ch/"
            }
          );

        if (error) throw error;

        setMessage(
          "Falls ein Konto existiert, erhältst du einen Link."
        );

      } else if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({
          password
        });

        if (error) throw error;

        setPassword("");
        setMode("login");

      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password
          });

        if (error) throw error;
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Ein Fehler ist aufgetreten."
      );
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("");
    }
  }

  function changeMode(
    next: "login" | "register" | "forgot"
  ) {
    setMode(next);
    setMessage("");
    setPassword("");
  }

  if (loading) {
    return <p>Lernplattform wird geladen...</p>;
  }

  if (session && mode !== "reset") {
    return (
      <>
        <div className="auth-userbar">
          <span>{session.user.email}</span>

          <button
            className="secondary"
            onClick={logout}
          >
            Abmelden
          </button>

          {message && <p role="status">{message}</p>}
        </div>

        <React.Fragment key={session.user.id}>
          {children}
        </React.Fragment>
      </>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">M</div>

        <h1>MichaelTech</h1>
        <h2>LANGUAGE ACADEMY</h2>
        <p>PROJECT MASTERY 2029</p>

        <h3>
          {mode === "login" && "Willkommen zurück"}
          {mode === "register" && "Konto erstellen"}
          {mode === "forgot" && "Passwort vergessen"}
          {mode === "reset" && "Neues Passwort"}
        </h3>

        <form onSubmit={handleSubmit}>

          {mode !== "reset" && (
            <input
              type="email"
              placeholder="E-Mail-Adresse"
              aria-label="E-Mail-Adresse"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          )}

          {mode !== "forgot" && (
            <input
              type="password"
              placeholder="Passwort"
              aria-label="Passwort"
              autoComplete={
                mode === "login"
                  ? "current-password"
                  : "new-password"
              }
              minLength={mode === "login" ? undefined : 8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          )}

          <button
            type="submit"
            className="auth-primary"
            disabled={busy}
          >
            {busy
              ? "Bitte warten..."
              : mode === "login"
              ? "Anmelden"
              : mode === "register"
              ? "Registrieren"
              : mode === "reset"
              ? "Passwort speichern"
              : "Link senden"}
          </button>

        </form>

        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}

        {mode === "login" && (
          <>
            <button
              className="auth-link"
              onClick={() => changeMode("forgot")}
            >
              Passwort vergessen?
            </button>

            <p>Noch kein Konto?</p>

            <button
              className="auth-link"
              onClick={() => changeMode("register")}
            >
              Jetzt registrieren
            </button>
          </>
        )}

        {(mode === "register" || mode === "forgot") && (
          <button
            className="auth-link"
            onClick={() => changeMode("login")}
          >
            Zurück zur Anmeldung
          </button>
        )}

      </div>
    </div>
  );
}
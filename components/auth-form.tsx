"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const response =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (response.error) {
      setMessage(response.error.message);
      return;
    }

    setMessage(mode === "login" ? "Signed in. Redirecting to your dashboard." : "Registration created. Check your email if confirmation is enabled.");
    if (mode === "login") {
      window.location.href = "/dashboard";
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-clinical-gray px-4 py-10">
      <section className="w-full max-w-md rounded-md border border-clinical-line bg-white p-8 shadow-soft">
        <div>
          <h1 className="text-3xl font-semibold text-navy-900">AdaptSW</h1>
          <p className="mt-2 text-sm text-clinical-ink/70">
            {mode === "login" ? "Sign in to your clinical workspace." : "Create your AdaptSW account."}
          </p>
        </div>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-clinical-ink">Email</span>
            <input
              className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-clinical-ink">Password</span>
            <input
              className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
            />
          </label>
          <button
            className="focus-ring w-full rounded-md bg-navy-900 px-4 py-3 font-medium text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? "Working..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
        {message ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{message}</p> : null}
        <p className="mt-6 text-sm text-clinical-ink/70">
          {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
          <Link className="font-medium text-navy-700 hover:text-navy-900" href={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? "Register" : "Login"}
          </Link>
        </p>
      </section>
    </main>
  );
}


"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth/client";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);

    try {
      const result = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password
      });

      if (result.error) {
        setError(result.error.message || "Sign in nahi ho saka. Details check karein.");
        return;
      }

      // Confirm the browser can read the session before navigating to the
      // server-protected dashboard. This distinguishes a missing cookie from
      // a server-side session/profile lookup problem.
      const sessionResult = await authClient.getSession();
      if (!sessionResult.data?.user) {
        setError("Login API successful, lekin browser session cookie nahi mil rahi. Cookies allow karke dobara koshish karein.");
        return;
      }

      const serverCheck = await fetch("/api/auth/session-check", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin"
      });
      const serverResult = await serverCheck.json().catch(() => null);

      if (!serverCheck.ok || !serverResult?.ok) {
        const reason = serverResult?.reason;
        if (reason === "server_session_missing") {
          setError("Browser mein login hua, lekin server ko secure session cookie nahi mili. Browser cookies/site data allow karke dobara try karein.");
        } else if (reason === "active_hrms_profile_missing") {
          setError("Login successful hai, lekin is account ka active HRMS profile link nahi mila. Admin profile mapping check karni hogi.");
        } else {
          setError("Login successful hai, lekin server session verify nahi kar saka. Dobara try karein.");
        }
        return;
      }

      window.location.assign("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Login nahi ho saka. Dobara koshish karein.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <label htmlFor="email">Work email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
        placeholder="name@company.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        placeholder="Enter your password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Signing in..." : "Sign in securely"}
      </button>
      <p className="auth-help"><Link href="/auth/forgot-password">Forgot password?</Link></p>
      <p className="auth-help">Access is provided by your HR HUB administrator.</p>
    </form>
  );
}

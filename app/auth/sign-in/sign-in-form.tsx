"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function SignInForm() {
  const router = useRouter();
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

      // A full navigation makes the newly issued same-origin session cookie
      // available to the protected server-rendered dashboard and proxy.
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

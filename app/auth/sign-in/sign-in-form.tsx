"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInWithEmail } from "./actions";

export default function SignInForm() {
  const [state, formAction, isPending] = useActionState(signInWithEmail, null);
  return (
    <form action={formAction} className="auth-form">
      <label htmlFor="email">Work email</label>
      <input id="email" name="email" type="email" autoComplete="username" required placeholder="name@company.com" />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" />
      {state?.error && <p className="auth-error" role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>{isPending ? "Signing in..." : "Sign in securely"}</button>
      <p className="auth-help"><Link href="/auth/forgot-password">Forgot password?</Link></p>
      <p className="auth-help">Access is provided by your HR HUB administrator.</p>
    </form>
  );
}

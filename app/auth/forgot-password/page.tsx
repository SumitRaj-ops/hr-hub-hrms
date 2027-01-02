"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError("");
    try {
      await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/auth/reset-password`
      });
      setMessage("If this email belongs to an HR HUB account, a password reset link has been sent. Check Inbox and Spam.");
    } catch {
      setError("Reset email abhi nahi bheja ja saka. Thodi der baad dobara try karein.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand"><Image className="auth-brand-image" src="/hr-hub-logo.svg" alt="HR Hub Services" width={112} height={112} priority /></div>
        <div className="auth-intro"><p className="auth-eyebrow">ACCOUNT RECOVERY</p><h1>Set your password</h1><p>Admin account ke email par secure reset link bhejein.</p></div>
        <form className="auth-form" onSubmit={submit}>
          <label htmlFor="email">Admin email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          {message && <p className="auth-help" role="status">{message}</p>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="submit" disabled={pending}>{pending ? "Sending..." : "Send password reset link"}</button>
        </form>
        <p className="auth-help"><Link href="/auth/sign-in">Back to sign in</Link></p>
      </section>
    </main>
  );
}

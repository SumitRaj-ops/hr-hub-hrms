"use client";

import { FormEvent, Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";

function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!token) return setError("Reset link invalid ya expire ho chuka hai. Naya link mangayein.");
    if (password.length < 8) return setError("Password kam se kam 8 characters ka hona chahiye.");
    if (password !== confirm) return setError("Dono passwords match nahi karte.");
    setPending(true);
    try {
      await authClient.resetPassword({ newPassword: password, token });
      setMessage("Password successfully set ho gaya. Ab sign in karein.");
      setTimeout(() => router.push("/auth/sign-in"), 1800);
    } catch {
      setError("Password reset nahi ho saka. Link expire ho sakta hai; naya reset link mangayein.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="auth-card">
      <div className="auth-brand"><Image className="auth-brand-image" src="/hr-hub-logo.svg" alt="HR Hub Services" width={112} height={112} priority /></div>
      <div className="auth-intro"><p className="auth-eyebrow">SECURE ACCOUNT</p><h1>Create new password</h1><p>Apne admin account ke liye naya password set karein.</p></div>
      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="password">New password</label>
        <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required autoComplete="new-password" />
        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} minLength={8} required autoComplete="new-password" />
        {message && <p className="auth-help" role="status">{message}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" disabled={pending}>{pending ? "Saving..." : "Set password"}</button>
      </form>
      <p className="auth-help"><Link href="/auth/sign-in">Back to sign in</Link></p>
    </section>
  );
}

export default function ResetPasswordPage() {
  return <main className="auth-page"><Suspense fallback={<p>Loading secure reset...</p>}><ResetPasswordForm /></Suspense></main>;
}

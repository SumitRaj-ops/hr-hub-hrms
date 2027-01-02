import Image from "next/image";
import { Suspense } from "react";
import { ShieldCheck, Users } from "lucide-react";
import SignInForm from "./sign-in-form";

export default function SignInPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <Image className="auth-brand-image" src="/hr-hub-logo.svg" alt="HR Hub Services" width={112} height={112} priority />
        </div>
        <div className="auth-intro">
          <div className="auth-icon"><ShieldCheck size={22} /></div>
          <p className="auth-eyebrow">SECURE WORKSPACE</p>
          <h1>Welcome back</h1>
          <p>Sign in to access your HR workspace.</p>
        </div>
        <Suspense fallback={<p>Loading sign-in…</p>}>
          <SignInForm />
        </Suspense>
        <div className="auth-footer"><Users size={14} /> Single-company HRMS · Protected access</div>
      </section>
      <p className="auth-copyright">© {new Date().getFullYear()} HR HUB. All rights reserved.</p>
    </main>
  );
}

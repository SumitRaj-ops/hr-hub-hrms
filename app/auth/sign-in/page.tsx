import { Suspense } from "react";
import { ShieldCheck, Users } from "lucide-react";
import SignInForm from "./sign-in-form";

export default function SignInPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">H</div>
          <div><strong>HR HUB</strong><span>PEOPLE MANAGEMENT</span></div>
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

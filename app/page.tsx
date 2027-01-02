import Image from "next/image";
import { Suspense } from "react";
import { signOutUser } from "@/app/auth/sign-in/signout-action";
import { requireHrmsIdentity } from "@/lib/auth/authorization";
import {
  LayoutDashboard, Users, CalendarCheck, CalendarDays, Wallet,
  Laptop, Target, Files, Sparkles, Bell, Settings, Clock3,
  UserPlus, ClipboardList, FileText, ShieldCheck
} from "lucide-react";

const navigation = [
  { label: "OVERVIEW", items: [{ name: "Dashboard", icon: LayoutDashboard, active: true }] },
  { label: "PEOPLE", items: [{ name: "Employees", icon: Users }, { name: "Attendance", icon: CalendarCheck }, { name: "Leave Management", icon: CalendarDays }] },
  { label: "OPERATIONS", items: [{ name: "Expenses", icon: Wallet }, { name: "Asset Management", icon: Laptop }, { name: "Performance", icon: Target }, { name: "Documents", icon: Files }] },
  { label: "WORKSPACE", items: [{ name: "AI Co-Pilot", icon: Sparkles }, { name: "Approvals", icon: ClipboardList }, { name: "Reports", icon: FileText }] }
];

const stats = [
  { label: "Total Employees", value: "—", note: "Employee records will appear here", icon: Users },
  { label: "Present Today", value: "—", note: "Attendance data not connected yet", icon: CalendarCheck },
  { label: "On Leave", value: "—", note: "Leave data not connected yet", icon: CalendarDays },
  { label: "Pending Approvals", value: "—", note: "Approval workflow not connected yet", icon: ClipboardList }
];

const modules = [
  ["01", "Login & Authentication", "Secure access and roles", ShieldCheck],
  ["02", "Core HR & Employees", "Employee lifecycle", Users],
  ["03", "Attendance & Time", "Shifts and time tracking", Clock3],
  ["04", "Leave Management", "Leave requests and balances", CalendarDays],
  ["05", "Expense Management", "Claims and reimbursements", Wallet],
  ["06", "Asset Management", "Company asset tracking", Laptop],
  ["07", "Performance", "Goals and reviews", Target],
  ["08", "Letters & Documents", "Employee documents", Files],
  ["09", "AI Co-Pilot — Skizzy", "HR assistance and insights", Sparkles],
  ["10", "ESS & HR Workspace", "Approvals, reports and updates", Bell]
] as const;

// Keep cookie-dependent session reads inside Suspense, as required by the Neon
// Next.js server SDK's request-time rendering pattern.
async function DashboardContent() {
  const identity = await requireHrmsIdentity();

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand">
          <Image src="/hr-hub-logo.svg" alt="HR Hub Services" width={66} height={66} priority />
          <div><div className="brand-name">HR HUB SERVICES</div><div className="brand-sub">HUMAN RESOURCE</div></div>
        </div>
        {navigation.map((group) => (
          <div key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => {
              const Icon = item.icon;
              return <div className={("active" in item && item.active) ? "nav-item active" : "nav-item"} key={item.name}><Icon size={16} />{item.name}</div>;
            })}
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="nav-item"><Settings size={16} /> Settings</div>
          <div className="nav-item"><UserPlus size={16} /> Help & Support</div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-title">Human Resources / <strong>Dashboard</strong></div>
          <div className="profile"><div className="avatar">{identity.name.slice(0, 2).toUpperCase()}</div><span>{identity.name} · {identity.roleName}</span><form action={signOutUser}><button className="signout-button" type="submit">Sign out</button></form></div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><div className="eyebrow">HR HUB WORKSPACE</div><h1>Dashboard Overview</h1><p>Welcome, {identity.name}. Your secure HR workspace is active.</p></div>
            <div className="date-chip">Signed in · {identity.roleKey}</div>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return <article className="stat-card" key={stat.label}><div className="stat-top"><span>{stat.label}</span><div className="stat-icon"><Icon size={17} /></div></div><div className="stat-value">{stat.value}</div><div className="stat-note">{stat.note}</div></article>;
            })}
          </div>

          <div className="panel-grid">
            <section className="panel">
              <div className="panel-heading"><h2>Workspace Activity</h2><span>Coming soon</span></div>
              <div className="activity-row"><div className="activity-dot">01</div><div><div className="activity-name">Project foundation created</div><div className="activity-meta">HR HUB application structure</div></div><div className="activity-time">Setup</div></div>
              <div className="activity-row"><div className="activity-dot">02</div><div><div className="activity-name">Admin identity verified</div><div className="activity-meta">{identity.email} · {identity.roleName}</div></div><div className="activity-time">Next</div></div>
              <div className="activity-row"><div className="activity-dot">03</div><div><div className="activity-name">Role-based access guard enabled</div><div className="activity-meta">Active HRMS profile required for dashboard access</div></div><div className="activity-time">Planned</div></div>
            </section>
            <section className="panel">
              <div className="panel-heading"><h2>Quick Actions</h2><span>Setup</span></div>
              <div className="quick-grid">
                <div className="quick-link"><UserPlus size={18} color="#3478f6" /><strong>Employee Setup</strong><small>Module 02</small></div>
                <div className="quick-link"><CalendarCheck size={18} color="#3478f6" /><strong>Attendance</strong><small>Module 03</small></div>
                <div className="quick-link"><FileText size={18} color="#3478f6" /><strong>Documents</strong><small>Module 08</small></div>
                <div className="quick-link"><Sparkles size={18} color="#3478f6" /><strong>AI Co-Pilot</strong><small>Module 09</small></div>
              </div>
            </section>
          </div>

          <section className="module-section">
            <div className="panel-heading"><h2>HR HUB · 10 Core Modules</h2><span>Planned architecture</span></div>
            <div className="module-grid">
              {modules.map(([number, name, description, Icon]) => <article className="module-card" key={number}><div className="stat-icon"><Icon size={17} /></div><b>{number} · {name}</b><small>{description}</small></article>)}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="auth-page"><p>Checking secure session…</p></main>}>
      <DashboardContent />
    </Suspense>
  );
}

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <div className="landing-nav-logo">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#1f6feb"/>
            <rect x="6" y="6" width="6" height="6" rx="1" fill="white"/>
            <rect x="16" y="6" width="6" height="6" rx="1" fill="white"/>
            <rect x="6" y="16" width="6" height="6" rx="1" fill="white"/>
            <rect x="16" y="16" width="6" height="6" rx="1" fill="white" opacity="0.5"/>
          </svg>
          <span className="landing-nav-name">Issue Tracker</span>
        </div>

        <div className="landing-nav-actions">
          <ThemeToggle />
          <Link href="/login" className="landing-btn-ghost">Log in</Link>
          <Link href="/register" className="landing-btn-primary">Get started</Link>
        </div>
      </header>

      <main className="landing-hero">
        <p className="landing-eyebrow">Minimal · Fast · Focused</p>
        <h1 className="landing-headline">Track issues,<br/>ship faster.</h1>
        <p className="landing-sub">
          A lightweight kanban board for small teams. Drag, drop, and get things done — no noise, no bloat.
        </p>
        <div className="landing-cta">
          <Link href="/register" className="landing-btn-primary landing-btn-lg">Create a free account</Link>
          <Link href="/login" className="landing-btn-ghost landing-btn-lg">Sign in</Link>
        </div>
      </main>
    </div>
  );
}

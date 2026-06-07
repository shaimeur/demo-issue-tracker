"use client";

import ThemeToggle from "./ThemeToggle";
import { useAuth } from "./AuthProvider";

export default function NavBar() {
  const { user, logout } = useAuth();

  function handleNewIssue() {
    window.dispatchEvent(new CustomEvent("open-new-issue"));
  }

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <nav className="nav-bar">
      <div className="nav-left">
        <span className="nav-crumb">Core Platform</span>
        <svg className="nav-crumb-sep" width="6" height="10" viewBox="0 0 6 10" fill="none">
          <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="nav-crumb nav-crumb--active">Issues</span>
      </div>

      <div className="nav-right">
        <div className="nav-icon-group">
          <button className="nav-icon-btn nav-icon-btn--active" title="Board view">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <rect x="1" y="1" width="6" height="6" rx="1"/>
              <rect x="9" y="1" width="6" height="6" rx="1"/>
              <rect x="1" y="9" width="6" height="6" rx="1"/>
              <rect x="9" y="9" width="6" height="6" rx="1"/>
            </svg>
          </button>
          <button className="nav-icon-btn" title="List view">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="2" y1="4" x2="14" y2="4"/>
              <line x1="2" y1="8" x2="14" y2="8"/>
              <line x1="2" y1="12" x2="14" y2="12"/>
            </svg>
          </button>
        </div>

        <div className="nav-divider"/>

        <button className="nav-icon-btn" title="Filter">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 3h12l-4.5 5.5V13l-3-1.5V8.5L2 3z"/>
          </svg>
        </button>
        <button className="nav-icon-btn" title="Search">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="6.5" cy="6.5" r="4"/>
            <line x1="10" y1="10" x2="14" y2="14"/>
          </svg>
        </button>

        <ThemeToggle />

        <div className="nav-divider"/>

        <button className="btn-new-issue" onClick={handleNewIssue}>
          + New Issue
        </button>

        <div className="nav-divider"/>

        {user && (
          <div className="nav-user">
            <div className="nav-user-avatar" title={user.name}>{initials}</div>
            <div className="nav-user-info">
              <span className="nav-user-name">{user.name}</span>
            </div>
            <button className="nav-logout-btn" onClick={logout} title="Sign out">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>
                <polyline points="11 11 14 8 11 5"/>
                <line x1="14" y1="8" x2="6" y2="8"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

// src/app/core/components/shell/shell.component.ts
import { Component, signal } from "@angular/core";
import { RouterOutlet, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-shell",
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="shell" [class.collapsed]="sidebarCollapsed()">
      <!-- ══════════ SIDEBAR ══════════ -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <div class="logo-mark">
            <svg viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="#3b82f6" />
              <path d="M10 26L18 10L26 26H10Z" fill="white" opacity="0.85" />
              <path d="M14 26L18 18L22 26H14Z" fill="white" />
            </svg>
          </div>
          <span class="logo-text">ApexBank</span>
        </div>

        <nav class="nav">
          <span class="nav-group-label">Menu</span>

          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path
                d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"
              />
            </svg>
            <span class="nav-label">Dashboard</span>
          </a>

          <a
            routerLink="/transactions"
            routerLinkActive="active"
            class="nav-link"
          >
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clip-rule="evenodd"
              />
            </svg>
            <span class="nav-label">Transactions</span>
          </a>
          <a
            routerLink="/accounts"
            routerLinkActive="active"
            class="nav-link"
          >
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm8.707 4.707a1 1 0 00-1.414-1.414L9 10.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clip-rule="evenodd"
              />
            </svg>
            <span class="nav-label">Accounts</span>
          </a>
          <a
            routerLink="/e-shop"
            routerLinkActive="active"
            class="nav-link"
          >
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path
                d="M16 6V4a4 4 0 00-8 0v2H5a1 1 0 000 2h1v7a2 2 0 002 2h4a2 2 0 002-2v-7h1a1 1 0 100-2h-3zM8 4a2 2 0 114 0v2H8V4zm6 10a1 1 0 11-2 0v-3a1 1 0 112 0v3z"
              />
            </svg>
            <span class="nav-label">E-Shop</span>
          </a>
        </nav>

        <div class="sidebar-bottom">
          <div class="user-card">
            <div class="user-avatar">JD</div>
            <div class="user-details">
              <span class="user-name">John Doe</span>
              <span class="user-tier">Premium</span>
            </div>
          </div>
        </div>
      </aside>

      <!-- ══════════ MAIN ══════════ -->
      <div class="main">
        <header class="topbar">
          <button
            class="menu-btn"
            (click)="toggleSidebar()"
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clip-rule="evenodd"
              />
            </svg>
          </button>

          <div class="topbar-search">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clip-rule="evenodd"
              />
            </svg>
            <input type="text" placeholder="Search…" />
          </div>

          <div class="topbar-right">
            <button class="icon-btn" aria-label="Notifications">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path
                  d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"
                />
              </svg>
              <span class="badge-dot"></span>
            </button>
            <div class="topbar-avatar">JD</div>
          </div>
        </header>

        <main class="content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        --sidebar-w: 220px;
        --sidebar-w-collapsed: 0px;
        --topbar-h: 60px;
        --bg: #0a0d14;
        --surface: #111520;
        --surface-2: #181d2e;
        --border: rgba(255, 255, 255, 0.07);
        --accent: #3b82f6;
        --accent-dim: rgba(59, 130, 246, 0.12);
        --text: #f1f5f9;
        --text-2: #94a3b8;
        --text-3: #475569;
        --green: #10b981;
        --red: #ef4444;
        --yellow: #f59e0b;
        display: block;
        height: 100vh;
        font-family: "Syne", sans-serif;
      }

      /* ── Shell Layout ── */
      .shell {
        display: flex;
        height: 100vh;
        overflow: hidden;
        background: var(--bg);
      }

      /* ── Sidebar ── */
      .sidebar {
        width: var(--sidebar-w);
        min-width: var(--sidebar-w);
        background: var(--surface);
        border-right: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        transition:
          width 0.25s ease,
          min-width 0.25s ease,
          opacity 0.25s ease;
        overflow: hidden;
        z-index: 30;
      }
      .shell.collapsed .sidebar {
        width: 0;
        min-width: 0;
        opacity: 0;
      }

      /* Logo */
      .sidebar-logo {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 22px 20px;
        border-bottom: 1px solid var(--border);
      }
      .logo-mark {
        width: 36px;
        height: 36px;
        flex-shrink: 0;
      }
      .logo-mark svg {
        width: 100%;
        height: 100%;
      }
      .logo-text {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text);
        white-space: nowrap;
        letter-spacing: -0.02em;
      }

      /* Nav */
      .nav {
        flex: 1;
        padding: 20px 12px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .nav-group-label {
        font-size: 0.6rem;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--text-3);
        padding: 0 8px 10px;
        white-space: nowrap;
      }
      .nav-link {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 8px;
        color: var(--text-2);
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
        transition: all 0.15s;
        white-space: nowrap;
        position: relative;
      }
      .nav-link:hover {
        background: var(--surface-2);
        color: var(--text);
      }
      .nav-link.active {
        background: var(--accent-dim);
        color: var(--accent);
      }
      .nav-link.active::before {
        content: "";
        position: absolute;
        left: 0;
        top: 8px;
        bottom: 8px;
        width: 3px;
        background: var(--accent);
        border-radius: 0 2px 2px 0;
      }
      .nav-icon {
        width: 17px;
        height: 17px;
        flex-shrink: 0;
      }

      /* User */
      .sidebar-bottom {
        padding: 12px;
        border-top: 1px solid var(--border);
      }
      .user-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s;
      }
      .user-card:hover {
        background: var(--surface-2);
      }
      .user-avatar {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--accent), #6366f1);
        color: white;
        font-size: 0.72rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .user-details {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .user-name {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .user-tier {
        font-size: 0.68rem;
        color: var(--accent);
        font-weight: 500;
      }

      /* ── Main ── */
      .main {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Topbar */
      .topbar {
        height: var(--topbar-h);
        background: var(--surface);
        border-bottom: 1px solid var(--border);
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 0 24px;
        flex-shrink: 0;
      }

      .menu-btn {
        width: 34px;
        height: 34px;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--text-2);
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition:
          background 0.15s,
          color 0.15s;
      }
      .menu-btn:hover {
        background: var(--surface-2);
        color: var(--text);
      }
      .menu-btn svg {
        width: 18px;
        height: 18px;
      }

      .topbar-search {
        flex: 1;
        max-width: 360px;
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 0 12px;
      }
      .topbar-search svg {
        width: 14px;
        height: 14px;
        color: var(--text-3);
        flex-shrink: 0;
      }
      .topbar-search input {
        flex: 1;
        background: none;
        border: none;
        outline: none;
        color: var(--text);
        font-family: "Syne", sans-serif;
        font-size: 0.83rem;
        padding: 8px 0;
      }
      .topbar-search input::placeholder {
        color: var(--text-3);
      }

      .topbar-right {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: auto;
      }
      .icon-btn {
        width: 34px;
        height: 34px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 8px;
        cursor: pointer;
        color: var(--text-2);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        transition: background 0.15s;
      }
      .icon-btn:hover {
        background: var(--border);
      }
      .icon-btn svg {
        width: 16px;
        height: 16px;
      }
      .badge-dot {
        position: absolute;
        top: 7px;
        right: 7px;
        width: 6px;
        height: 6px;
        background: var(--red);
        border-radius: 50%;
        border: 1.5px solid var(--surface);
      }
      .topbar-avatar {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--accent), #6366f1);
        color: white;
        font-size: 0.72rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      /* Content area */
      .content {
        flex: 1;
        overflow-y: auto;
        padding: 28px 28px;
        scrollbar-width: thin;
        scrollbar-color: var(--surface-2) transparent;
      }
      .content::-webkit-scrollbar {
        width: 4px;
      }
      .content::-webkit-scrollbar-track {
        background: transparent;
      }
      .content::-webkit-scrollbar-thumb {
        background: var(--surface-2);
        border-radius: 4px;
      }

      @media (max-width: 768px) {
        .content {
          padding: 20px 16px;
        }
      }
    `,
  ],
})
export class ShellComponent {
  sidebarCollapsed = signal(false);
  toggleSidebar() {
    this.sidebarCollapsed.update((v) => !v);
  }
}

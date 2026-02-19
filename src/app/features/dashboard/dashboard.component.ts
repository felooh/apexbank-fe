// src/app/features/dashboard/dashboard.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { Account, Transaction } from '../../shared/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, RouterLink],
  template: `
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Good morning, John 👋</h1>
        <p class="page-sub">Here's your financial overview for today.</p>
      </div>
      <button class="btn-primary">
        <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/></svg>
        New Transfer
      </button>
    </div>

    <!-- KPI Strip -->
    <div class="kpi-row">
      <div class="kpi kpi--blue">
        <div class="kpi-icon">
          <svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/><path fill-rule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clip-rule="evenodd"/></svg>
        </div>
        <div class="kpi-body">
          <span class="kpi-label">Total Balance</span>
          <span class="kpi-value">{{ data.totalBalance | currency }}</span>
          <span class="kpi-trend kpi-trend--up">↑ 2.4%</span>
        </div>
      </div>

      <div class="kpi kpi--green">
        <div class="kpi-icon">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
        </div>
        <div class="kpi-body">
          <span class="kpi-label">Monthly Income</span>
          <span class="kpi-value">{{ data.monthlyIncome | currency }}</span>
          <span class="kpi-trend kpi-trend--up">↑ $400</span>
        </div>
      </div>

      <div class="kpi kpi--red">
        <div class="kpi-icon">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clip-rule="evenodd"/></svg>
        </div>
        <div class="kpi-body">
          <span class="kpi-label">Monthly Spend</span>
          <span class="kpi-value">{{ data.monthlySpend | currency }}</span>
          <span class="kpi-trend kpi-trend--down">↑ 8.1%</span>
        </div>
      </div>

      <div class="kpi kpi--purple">
        <div class="kpi-icon">
          <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clip-rule="evenodd"/></svg>
        </div>
        <div class="kpi-body">
          <span class="kpi-label">Savings Rate</span>
          <span class="kpi-value">54.1%</span>
          <span class="kpi-trend kpi-trend--up">On track</span>
        </div>
      </div>
    </div>

    <!-- Two column grid -->
    <div class="grid">

      <!-- Accounts -->
      <section class="card">
        <div class="card-head">
          <h2 class="card-title">Accounts</h2>
          <span class="card-count">{{ data.accounts.length }}</span>
        </div>
        <div class="accounts-list">
          @for (acc of data.accounts; track acc.id) {
            <div class="account-row">
              <div class="account-dot" [style.background]="acc.color"></div>
              <div class="account-info">
                <span class="account-name">{{ acc.name }}</span>
                <span class="account-number">•••• {{ acc.number }}</span>
              </div>
              <div class="account-right">
                <span class="account-balance" [class.negative]="acc.balance < 0">
                  {{ acc.balance | currency }}
                </span>
                <span class="account-type">{{ acc.type }}</span>
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Recent Transactions -->
      <section class="card">
        <div class="card-head">
          <h2 class="card-title">Recent</h2>
          <a routerLink="/transactions" class="card-link">View all →</a>
        </div>
        <div class="tx-list">
          @for (tx of recentTransactions; track tx.id) {
            <div class="tx-row">
              <div class="tx-emoji">{{ getCategoryIcon(tx.category) }}</div>
              <div class="tx-info">
                <span class="tx-merchant">{{ tx.merchant }}</span>
                <span class="tx-date">{{ tx.date | date:'MMM d' }}</span>
              </div>
              <span class="tx-amount" [class.credit]="tx.type === 'credit'" [class.debit]="tx.type === 'debit'">
                {{ tx.type === 'credit' ? '+' : '-' }}{{ tx.amount | currency }}
              </span>
            </div>
          }
        </div>
      </section>

    </div>

    <!-- Spend breakdown -->
    <section class="card spend-card">
      <div class="card-head">
        <h2 class="card-title">Spend by Category</h2>
      </div>
      <div class="spend-grid">
        @for (cat of spendByCategory; track cat.name) {
          <div class="spend-item">
            <div class="spend-top">
              <span class="spend-label">{{ cat.name }}</span>
              <span class="spend-value">{{ cat.total | currency }}</span>
            </div>
            <div class="spend-bar-track">
              <div class="spend-bar-fill" [style.width.%]="cat.pct" [style.background]="cat.color"></div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    :host {
      --bg: #0a0d14;
      --surface: #111520;
      --surface-2: #181d2e;
      --border: rgba(255,255,255,0.07);
      --accent: #3b82f6;
      --text: #f1f5f9;
      --text-2: #94a3b8;
      --text-3: #475569;
      --green: #10b981;
      --red: #ef4444;
      --yellow: #f59e0b;
      --purple: #8b5cf6;
      display: block;
      font-family: 'Syne', sans-serif;
    }

    /* Page header */
    .page-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 24px;
      animation: fadeUp 0.3s ease both;
    }
    .page-title {
      font-size: 1.5rem; font-weight: 700; color: var(--text);
      letter-spacing: -0.02em;
    }
    .page-sub { font-size: 0.83rem; color: var(--text-3); margin-top: 3px; }

    .btn-primary {
      display: flex; align-items: center; gap: 6px;
      padding: 10px 18px; background: var(--accent); color: white;
      border: none; border-radius: 8px;
      font-family: 'Syne', sans-serif; font-size: 0.83rem; font-weight: 600;
      cursor: pointer; transition: opacity 0.15s, transform 0.1s;
      white-space: nowrap;
    }
    .btn-primary:hover { opacity: 0.88; }
    .btn-primary:active { transform: scale(0.97); }
    .btn-primary svg { width: 14px; height: 14px; }

    /* KPIs */
    .kpi-row {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 14px; margin-bottom: 20px;
    }
    .kpi {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
      display: flex; align-items: flex-start; gap: 14px;
      position: relative; overflow: hidden;
      animation: fadeUp 0.3s ease both;
      transition: border-color 0.2s;
    }
    .kpi:nth-child(1) { animation-delay: 0.05s; }
    .kpi:nth-child(2) { animation-delay: 0.10s; }
    .kpi:nth-child(3) { animation-delay: 0.15s; }
    .kpi:nth-child(4) { animation-delay: 0.20s; }
    .kpi:hover { border-color: rgba(255,255,255,0.14); }

    .kpi-icon {
      width: 38px; height: 38px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .kpi-icon svg { width: 18px; height: 18px; }

    .kpi--blue .kpi-icon { background: rgba(59,130,246,0.15); color: #3b82f6; }
    .kpi--green .kpi-icon { background: rgba(16,185,129,0.15); color: #10b981; }
    .kpi--red .kpi-icon { background: rgba(239,68,68,0.15); color: #ef4444; }
    .kpi--purple .kpi-icon { background: rgba(139,92,246,0.15); color: #8b5cf6; }

    .kpi-body { display: flex; flex-direction: column; gap: 2px; }
    .kpi-label { font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-3); }
    .kpi-value { font-size: 1.25rem; font-weight: 700; color: var(--text); letter-spacing: -0.02em; line-height: 1.3; }
    .kpi-trend { font-size: 0.72rem; font-weight: 500; }
    .kpi-trend--up { color: var(--green); }
    .kpi-trend--down { color: var(--red); }

    /* Grid */
    .grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 16px; margin-bottom: 16px; }

    /* Card */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      animation: fadeUp 0.3s 0.2s ease both;
    }
    .card-head {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--border);
    }
    .card-title { font-size: 0.875rem; font-weight: 600; color: var(--text); }
    .card-count {
      font-size: 0.72rem; font-weight: 700; padding: 2px 8px;
      background: var(--surface-2); color: var(--text-2); border-radius: 999px;
    }
    .card-link { font-size: 0.78rem; color: var(--accent); text-decoration: none; font-weight: 500; }
    .card-link:hover { opacity: 0.8; }

    /* Accounts */
    .accounts-list { padding: 8px 0; }
    .account-row {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 20px;
      transition: background 0.12s;
      cursor: pointer;
    }
    .account-row:hover { background: var(--surface-2); }
    .account-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
    .account-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .account-name { font-size: 0.83rem; font-weight: 600; color: var(--text); }
    .account-number { font-size: 0.72rem; color: var(--text-3); font-family: 'DM Mono', monospace; }
    .account-right { text-align: right; display: flex; flex-direction: column; gap: 2px; }
    .account-balance { font-size: 0.875rem; font-weight: 700; color: var(--text); }
    .account-balance.negative { color: var(--red); }
    .account-type { font-size: 0.68rem; color: var(--text-3); }

    /* Transactions */
    .tx-list { padding: 8px 0; }
    .tx-row {
      display: flex; align-items: center; gap: 12px;
      padding: 11px 20px;
      transition: background 0.12s; cursor: pointer;
    }
    .tx-row:hover { background: var(--surface-2); }
    .tx-emoji {
      width: 36px; height: 36px; border-radius: 9px;
      background: var(--surface-2); border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem; flex-shrink: 0;
    }
    .tx-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .tx-merchant { font-size: 0.83rem; font-weight: 600; color: var(--text); }
    .tx-date { font-size: 0.7rem; color: var(--text-3); }
    .tx-amount { font-size: 0.875rem; font-weight: 700; }
    .tx-amount.credit { color: var(--green); }
    .tx-amount.debit { color: var(--text); }

    /* Spend breakdown */
    .spend-card { animation-delay: 0.25s; }
    .spend-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 24px; padding: 20px;
    }
    .spend-item { display: flex; flex-direction: column; gap: 8px; }
    .spend-top { display: flex; justify-content: space-between; align-items: baseline; }
    .spend-label { font-size: 0.75rem; color: var(--text-2); font-weight: 500; }
    .spend-value { font-size: 0.82rem; font-weight: 700; color: var(--text); }
    .spend-bar-track {
      height: 5px; background: var(--surface-2); border-radius: 999px; overflow: hidden;
    }
    .spend-bar-fill {
      height: 100%; border-radius: 999px;
      transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 1100px) {
      .kpi-row { grid-template-columns: repeat(2, 1fr); }
      .grid { grid-template-columns: 1fr; }
      .spend-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 640px) {
      .page-header { flex-direction: column; gap: 14px; }
      .kpi-row { grid-template-columns: 1fr 1fr; }
      .spend-grid { grid-template-columns: 1fr 1fr; }
    }
  `],
})
export class DashboardComponent {
  data = inject(DataService);

  get recentTransactions() {
    return this.data.transactions.slice(0, 6);
  }

  get spendByCategory() {
    const debits = this.data.transactions.filter(t => t.type === 'debit');
    const totals: Record<string, number> = {};
    debits.forEach(t => { totals[t.category] = (totals[t.category] ?? 0) + t.amount; });
    const max = Math.max(...Object.values(totals));
    const colors: Record<string, string> = {
      Food: '#f59e0b', Shopping: '#3b82f6', Transport: '#8b5cf6',
      Utilities: '#10b981', Health: '#ef4444', Entertainment: '#ec4899',
    };
    return Object.entries(totals)
      .map(([name, total]) => ({ name, total, pct: Math.round((total / max) * 100), color: colors[name] ?? '#94a3b8' }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 4);
  }

  getCategoryIcon(category: string): string {
    const map: Record<string, string> = {
      Food: '🍽️', Shopping: '🛍️', Transport: '🚗',
      Utilities: '⚡', Health: '💊', Income: '💰',
      Entertainment: '🎬', Transfer: '🔁',
    };
    return map[category] ?? '💳';
  }
}

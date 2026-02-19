// src/app/features/transactions/transactions.component.ts
import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../core/services/data.service';
import { Transaction } from '../../shared/models';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, FormsModule],
  template: `
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Transactions</h1>
        <p class="page-sub">Complete history of your account activity.</p>
      </div>
      <button class="btn-outline">
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"/>
        </svg>
        Export CSV
      </button>
    </div>

    <!-- Filters -->
    <div class="filters">
      <div class="search-box">
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/>
        </svg>
        <input
          type="text"
          placeholder="Search merchant, category…"
          [(ngModel)]="searchQuery"
        />
      </div>
      <select [(ngModel)]="filterType">
        <option value="">All types</option>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>
      <select [(ngModel)]="filterCategory">
        <option value="">All categories</option>
        @for (c of categories; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>
      <select [(ngModel)]="filterStatus">
        <option value="">All status</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
        <option value="Failed">Failed</option>
      </select>
    </div>

    <!-- Summary pills -->
    <div class="summary-row">
      <div class="pill pill--green">
        <span>↑ In</span>
        <strong>{{ totalIn | currency }}</strong>
      </div>
      <div class="pill pill--red">
        <span>↓ Out</span>
        <strong>{{ totalOut | currency }}</strong>
      </div>
      <div class="pill pill--neutral">
        <span>Transactions</span>
        <strong>{{ filtered().length }}</strong>
      </div>
    </div>

    <!-- Table -->
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Merchant</th>
            <th>Category</th>
            <th>Account</th>
            <th>Status</th>
            <th class="right">Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (tx of filtered(); track tx.id) {
            <tr>
              <td class="date-cell">
                <span class="day">{{ tx.date | date:'d' }}</span>
                <span class="mon">{{ tx.date | date:'MMM' }}</span>
              </td>
              <td class="merchant-cell">
                <div class="merchant-icon">{{ getCategoryIcon(tx.category) }}</div>
                <div>
                  <div class="merchant-name">{{ tx.merchant }}</div>
                  <div class="merchant-desc">{{ tx.description }}</div>
                </div>
              </td>
              <td><span class="cat-badge">{{ tx.category }}</span></td>
              <td class="account-cell">{{ getAccountNumber(tx.accountId) }}</td>
              <td>
                <span class="status-badge" [class]="'status-' + tx.status.toLowerCase()">
                  {{ tx.status }}
                </span>
              </td>
              <td class="amount-cell" [class.amount-credit]="tx.type === 'credit'" [class.amount-debit]="tx.type === 'debit'">
                {{ tx.type === 'credit' ? '+' : '-' }}{{ tx.amount | currency }}
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="6" class="empty-row">
                <div class="empty-state">
                  <svg viewBox="0 0 48 48" fill="none" width="44" height="44">
                    <circle cx="24" cy="24" r="20" stroke="#1e2d4a" stroke-width="2"/>
                    <path d="M16 24h16M24 16v16" stroke="#2a3f5f" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <p>No transactions match your filters</p>
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    :host {
      --surface: #111520;
      --surface-2: #181d2e;
      --border: rgba(255,255,255,0.07);
      --accent: #3b82f6;
      --text: #f1f5f9;
      --text-2: #94a3b8;
      --text-3: #475569;
      --green: #10b981;
      --red: #ef4444;
      display: block;
      font-family: 'Syne', sans-serif;
    }

    .page-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 22px;
      animation: fadeUp 0.3s ease both;
    }
    .page-title { font-size: 1.5rem; font-weight: 700; color: var(--text); letter-spacing: -0.02em; }
    .page-sub { font-size: 0.83rem; color: var(--text-3); margin-top: 3px; }

    .btn-outline {
      display: flex; align-items: center; gap: 6px;
      padding: 9px 16px; background: transparent; color: var(--text-2);
      border: 1px solid var(--border); border-radius: 8px;
      font-family: 'Syne', sans-serif; font-size: 0.82rem; font-weight: 600;
      cursor: pointer; transition: all 0.15s; white-space: nowrap;
    }
    .btn-outline:hover { background: var(--surface); color: var(--text); }
    .btn-outline svg { width: 14px; height: 14px; }

    /* Filters */
    .filters {
      display: flex; gap: 10px; margin-bottom: 14px; flex-wrap: wrap;
      animation: fadeUp 0.3s 0.05s ease both;
    }
    .search-box {
      flex: 1; min-width: 200px;
      display: flex; align-items: center; gap: 8px;
      background: var(--surface); border: 1px solid var(--border); border-radius: 8px;
      padding: 0 12px;
    }
    .search-box svg { width: 14px; height: 14px; color: var(--text-3); flex-shrink: 0; }
    .search-box input {
      flex: 1; background: none; border: none; outline: none;
      color: var(--text); font-family: 'Syne', sans-serif; font-size: 0.83rem;
      padding: 9px 0;
    }
    .search-box input::placeholder { color: var(--text-3); }

    select {
      background: var(--surface); border: 1px solid var(--border); border-radius: 8px;
      color: var(--text-2); font-family: 'Syne', sans-serif; font-size: 0.82rem;
      padding: 9px 12px; outline: none; cursor: pointer; transition: border-color 0.15s;
    }
    select:focus { border-color: var(--accent); }

    /* Summary pills */
    .summary-row {
      display: flex; gap: 10px; margin-bottom: 16px; flex-wrap: wrap;
      animation: fadeUp 0.3s 0.1s ease both;
    }
    .pill {
      display: flex; align-items: center; gap: 8px;
      padding: 7px 14px; border-radius: 999px; border: 1px solid var(--border);
      font-size: 0.8rem;
    }
    .pill span { color: var(--text-3); }
    .pill strong { font-weight: 700; }
    .pill--green { background: rgba(16,185,129,0.08); }
    .pill--green strong { color: var(--green); }
    .pill--red { background: rgba(239,68,68,0.08); }
    .pill--red strong { color: var(--red); }
    .pill--neutral { background: var(--surface); }
    .pill--neutral strong { color: var(--text); }

    /* Table */
    .table-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      animation: fadeUp 0.3s 0.15s ease both;
    }

    table { width: 100%; border-collapse: collapse; }

    thead tr {
      background: var(--surface-2);
      border-bottom: 1px solid var(--border);
    }
    th {
      padding: 12px 16px; text-align: left;
      font-size: 0.65rem; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.1em; color: var(--text-3);
    }
    th.right { text-align: right; }

    tbody tr {
      border-bottom: 1px solid var(--border);
      transition: background 0.12s;
    }
    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: var(--surface-2); }

    td { padding: 13px 16px; vertical-align: middle; }

    /* Date */
    .date-cell { display: flex; flex-direction: column; align-items: center; width: 40px; }
    .day { font-size: 0.95rem; font-weight: 700; color: var(--text); line-height: 1; }
    .mon { font-size: 0.62rem; font-weight: 600; text-transform: uppercase; color: var(--text-3); }

    /* Merchant */
    .merchant-cell { display: flex; align-items: center; gap: 12px; min-width: 180px; }
    .merchant-icon {
      width: 34px; height: 34px; border-radius: 8px;
      background: var(--surface-2); border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      font-size: 0.95rem; flex-shrink: 0;
    }
    .merchant-name { font-size: 0.83rem; font-weight: 600; color: var(--text); }
    .merchant-desc { font-size: 0.7rem; color: var(--text-3); margin-top: 1px; }

    /* Category badge */
    .cat-badge {
      padding: 3px 9px; border-radius: 999px;
      background: var(--surface-2); color: var(--text-2);
      font-size: 0.7rem; font-weight: 500; white-space: nowrap;
      border: 1px solid var(--border);
    }

    /* Account */
    .account-cell { font-size: 0.78rem; color: var(--text-3); font-family: 'DM Mono', monospace; }

    /* Status */
    .status-badge {
      padding: 3px 9px; border-radius: 999px; font-size: 0.7rem; font-weight: 600;
    }
    .status-completed { background: rgba(16,185,129,0.12); color: #10b981; }
    .status-pending   { background: rgba(245,158,11,0.12); color: #f59e0b; }
    .status-failed    { background: rgba(239,68,68,0.12);  color: #ef4444; }

    /* Amount */
    .amount-cell { text-align: right; font-size: 0.875rem; font-weight: 700; }
    .amount-credit { color: #10b981; }
    .amount-debit  { color: var(--text); }

    /* Empty */
    .empty-row { padding: 0 !important; }
    .empty-state {
      display: flex; flex-direction: column; align-items: center;
      gap: 12px; padding: 52px;
      color: var(--text-3); font-size: 0.83rem;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 768px) {
      .account-cell { display: none; }
    }
  `],
})
export class TransactionsComponent {
  private data = inject(DataService);

  searchQuery = '';
  filterType = '';
  filterCategory = '';
  filterStatus = '';

  categories = ['Food', 'Shopping', 'Transport', 'Utilities', 'Health', 'Income', 'Entertainment', 'Transfer'];

  filtered = computed(() => {
    const q = this.searchQuery.toLowerCase();
    return this.data.transactions.filter(tx => {
      if (q && !tx.merchant.toLowerCase().includes(q) && !tx.category.toLowerCase().includes(q) && !tx.description.toLowerCase().includes(q)) return false;
      if (this.filterType && tx.type !== this.filterType) return false;
      if (this.filterCategory && tx.category !== this.filterCategory) return false;
      if (this.filterStatus && tx.status !== this.filterStatus) return false;
      return true;
    });
  });

  get totalIn() { return this.filtered().filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0); }
  get totalOut() { return this.filtered().filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0); }

  getAccountNumber(accountId: string): string {
    const acc = this.data.getAccount(accountId);
    return acc ? `•••• ${acc.number}` : '—';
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

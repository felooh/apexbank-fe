# ApexBank — Angular 17 Standalone Banking Dashboard

A clean, minimal Angular 17 standalone banking dashboard with dark theme.

## Features

- **Dashboard** — KPI cards, account overview, recent transactions, spend breakdown
- **Transactions** — Full transaction table with live search, type/category/status filters

## Architecture

```
src/
├── main.ts                          # Bootstrap (standalone)
├── app/
│   ├── app.component.ts             # Root: just <router-outlet>
│   ├── app.routes.ts                # Routes: ShellComponent wraps children
│   ├── core/
│   │   ├── components/shell/        # Sidebar + topbar + <router-outlet>
│   │   └── services/data.service.ts # All dummy data
│   ├── features/
│   │   ├── dashboard/               # Dashboard page
│   │   └── transactions/            # Transactions page
│   └── shared/
│       └── models/index.ts          # TypeScript interfaces
```

## How routing works

`ShellComponent` is a **layout route** — it renders the sidebar and topbar
persistently, and its `<router-outlet>` loads child pages:

```
/ (ShellComponent)
├── /dashboard     → DashboardComponent
└── /transactions  → TransactionsComponent
```

## Getting started

```bash
npm install
npm start
```

Open http://localhost:4200 — it redirects to `/dashboard` automatically.

## Adding a new page

1. Create `src/app/features/my-page/my-page.component.ts`
2. Add a route in `app.routes.ts` under the Shell's children
3. Add a nav link in `shell.component.ts`
# apexbank-fe

# Harness_Memory.md — Academica

> ### The Harness memory ritual (read this first)
>
> **To resume on any machine:** clone this repo, then tell your assistant:
> `Read Harness_Memory.md first, then resume where we left off.`
>
> **Before you stop working:** update *Status*, *Where we left off* and *Recent changes*,
> then commit and push.
>
> Keep this file current and short. Read it before the rest of the codebase.

## What this project is

**Academica** is a school management and finance platform by **STG Integrated**, shown
as the **AMIS edition** for the AMIS Group. It is a Vite/React frontend demo covering
school operations and, most recently, a full double-entry finance module.

Modules include enrollment, academics, results, parent portal, payroll, analytics,
finance and subscription billing. Finance now covers chart of accounts, fees,
transactions, journals, general ledger, trial balance, income and expenditure,
statement of financial position and cash movement.

Stack: React 18, Vite 5, TypeScript, shadcn/ui, Tailwind, TanStack Query, React Router.
The current build is frontend/demo-led; the Lovable backend was deferred.

## Status (last updated)

- **Updated:** 2026-12-31
- **Repo:** `C:\Harness\academica` — branch `main`, remote
  `git@github.com-personal:baanuwasiu/academica.git`.
- **Last feature commit:** `e43dd1a Finance module: double-entry books for the school`.
- **Git state:** clean, tracking `origin/main`. The production-finance check was moved
  to `C:\Harness\work\academica\prod-finance.mjs`.
- **Demo/brand:** AMIS edition; finance-led for the AMIS Group discussion.

## Where we left off

The latest work replaced the old single-page finance view with a double-entry finance
module and updated the dashboard, payroll and admin navigation to use it.

A production-build finance check was added at
`C:\Harness\work\academica\prod-finance.mjs` (importing the tracked `tools/cdp.mjs`).
The audit pack is in `audit/`; its README records the assessment state and the later
finance rebuild.

## Recent changes

```
e43dd1a Finance module: double-entry books for the school
58d467b Align results terms with 2025/2026 session; tidy demo tooling
2b1b4c5 AMIS edition: brand, parent portal demo, subscription billing
9e03f54 Added analytics & more modules
4d8e7c0 Changes
```

## Key files / map

- `src/finance/` — double-entry engine, seed data, store, types, dialogs and components.
- `src/pages/admin/FinanceModule.tsx` — finance module shell.
- `src/pages/admin/finance/` — Overview, Fees, Transactions, Journals, Ledger,
  Trial Balance and Reports tabs.
- `src/pages/admin/Payroll.tsx`, `Dashboard.tsx` — connected to the finance data.
- `src/pages/admin/` — rest of the admin modules; `src/pages/` — parent/public pages.
- `tools/` — CDP-based QA harness (`shots`, `flows`, `finance-check`, etc.).
- `audit/` — assessment report, backlog, demo script/leave-behind and the QA evidence.
- `.lovable/plan.md` — earlier Phase 2 frontend scaffold plan.

## Setup & commands

```powershell
npm install
npm run dev          # Vite
npm run build
npm run lint         # known to have pre-existing errors; check before treating as gate
```

The QA harness uses Chrome DevTools Protocol and the configured profile path under
`C:\Harness\work\academica\chrome-profile`. Temp files belong under
`C:\Harness\work\academica\tmp`.

## Work folder

`C:\Harness\work\academica` holds the AMIS/Academica screenshot run and log. Source QA
tooling remains in `tools/` and assessment scripts remain in `audit/`.

## Next actions

- [ ] Decide whether to fold the production-finance check into the tracked QA harness.
- [ ] Verify the finance module production build and flows end to end.
- [ ] Work the 40-item remediation backlog in `audit/Academica-Fix-Backlog.xlsx` when
      the hardening sprint starts.
- [ ] Consider where/when real auth and backend wiring should replace mock/local data.

## Known issues / caveats

- `audit/README.md` records that the finance findings in the assessment describe the
  earlier single-page build; the finance module has since been rebuilt. The audit
  evidence should not be read as a current finance verdict.
- The audit README and QA scripts previously assumed `C:\Harness\.tmp` and
  `C:\Harness\.chrome-academica`; those paths now point into `work/academica`.
- The app currently uses demo/local data; there is no production backend in this repo.

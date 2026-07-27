
# Academica — Phase 2 Frontend Scaffold

Goal: build out the management surface with mock data so the shape, flows and UX are locked before we turn on Lovable Cloud. Everything below is UI + client-side state only — no backend wiring yet.

## 1. Foundation: Session / Term context

A global academic session model that every module scopes to.

- New `SessionProvider` (React context) holding: `activeSession` (e.g. "2025/2026"), `activeTerm` ("First" | "Second" | "Third"), list of past sessions.
- New `SessionTermSwitcher` in `AdminHeader` (two compact dropdowns next to the settings gear) — changing values re-renders module data.
- All new pages read from this context; existing pages (Dashboard, Results, Finance) get a small "Viewing: 2025/2026 · First Term" badge.
- Settings gear menu gets a new item: **Sessions & Terms** → dialog to add/close a session, mark current term.

## 2. New sidebar structure

Grouped nav (still the same modern style):

```text
CORE
  Dashboard
  Enrollment
  Academics
  Attendance          (new)
  Timetable           (new)
  Results
  Examinations

OPERATIONS
  Admissions          (new)
  Finance
  Payroll             (new)
  Staff HR            (new)

SCHOOL LIFE
  Behavior & Health   (new)
  Transport & Hostel  (new)
  Communication       (new)

INSIGHTS
  Analytics           (new)
  Reports & Documents (new)

SYSTEM
  Users & Roles
```

Sidebar renders section labels as small uppercase muted headers between groups.

## 3. New pages (all mock-data driven)

### Attendance — `/admin/attendance`
- Tabs: **Daily Register**, **Analytics**.
- Daily Register: class picker → date picker → student list with Present/Absent/Late toggles, bulk "Mark all present", save button (local state).
- Analytics tab: attendance rate line chart, class comparison bar chart, chronic-absentee table.

### Timetable — `/admin/timetable`
- Grid view: rows = periods, cols = weekdays, cell = subject + teacher.
- Class selector at top; "Add Period" dialog.
- Conflict detection stub: highlights cell red if the same teacher appears in two classes at the same period (client-side check across mock data).

### Communication — `/admin/communication`
- Tabs: **Announcements**, **Messages**, **Templates**.
- Announcements: composer (title, body, audience: All / Class / Parents / Staff), list of past announcements with status badges.
- Messages: two-pane inbox layout (thread list + conversation view) with mock parent/staff threads.
- Templates: list of SMS/Email templates (Fees Due, Result Published, Absence Alert) with editor.

### Staff HR — `/admin/hr`
- Tabs: **Staff Directory**, **Leave Requests**, **Performance**.
- Directory: table with photo, name, role, department, qualification, join date; row action opens Staff profile dialog (tabs: Personal, Employment, Qualifications, Documents, Leave balance).
- Leave Requests: pending/approved/rejected tabs with approve/reject actions.
- Performance: simple review list (period, reviewer, rating, notes).

### Payroll — `/admin/payroll`
- Header: month/year selector, "Run Payroll" button.
- Table: staff, gross, allowances, deductions, net; row action → payslip preview dialog.
- Summary cards: total gross, total net, headcount paid.

### Admissions — `/admin/admissions`
- Kanban board: **Applied → Reviewed → Interview → Offer → Enrolled → Rejected**.
- Applicant card: name, class applying for, guardian, score. Click opens detail drawer.
- "New Application" button opens intake form; "Enroll" button on Offer stage moves record and creates a mock Enrollment row.

### Behavior & Health — `/admin/wellbeing`
- Tabs: **Behavior Log**, **Merit/Demerit**, **Clinic Visits**.
- Behavior Log: filterable table (date, student, category, severity, staff, notes) + "Log Incident" dialog.
- Merit/Demerit: student leaderboard with points totals.
- Clinic Visits: table of visits (student, complaint, treatment, date) + "New Visit" dialog.

### Transport & Hostel — `/admin/facilities`
- Tabs: **Routes**, **Bus Assignments**, **Hostels**.
- Routes: list of routes (name, stops, driver, capacity).
- Bus Assignments: student ↔ route matrix; capacity indicators.
- Hostels: hostel cards (name, warden, occupancy bar) → click opens room-allocation view.

### Analytics — `/admin/analytics`
- Global filters: session, term, class.
- Sections:
  - **Enrollment**: total & trend line, gender split donut, age distribution, new vs returning.
  - **Academics**: subject pass rate bar, top/bottom students table, term-over-term progression line, teacher effectiveness (avg score by teacher).
  - **Attendance**: rate over time, class comparison.
  - **Finance**: revenue vs expense area chart, fees collection gauge, outstanding aging (0-30/30-60/60+), expense category donut.
- All charts via `recharts` (already common in Lovable stacks — will add if not present) with mock data.
- Every card has a small "Export CSV" button (client-side CSV of the mock data).

### Reports & Documents — `/admin/reports`
- Tabs: **Report Cards**, **Receipts**, **ID Cards**, **Transcripts**, **Custom Reports**.
- Each tab shows a preview panel + template selector + "Generate PDF" button (stub → toast for now).
- Custom Reports: drag-free simple builder (choose data source → pick columns → filters → preview table → Export CSV).

### Dashboard upgrade — `/admin`
- Add 4 chart cards under the metrics: enrollment trend (line), fees collection rate (radial), attendance this week (bar), term profit vs prev (bar).
- "Attention Required" panel: pending leave approvals, unpublished results, overdue invoices — each linking to its module.

## 4. Header changes

- Add SessionTermSwitcher (two `<Select>`s) left of the gear.
- Gear menu additions: **School Profile**, **Grading Scale**, **Sessions & Terms**, **Branding**, **Notification Preferences** (each opens a dialog with mock form controls).

## 5. Tech notes (for the developer, not the user)

- Add `recharts` if missing.
- New folder structure:
  - `src/context/SessionContext.tsx`
  - `src/components/session/SessionTermSwitcher.tsx`
  - `src/components/attendance/*`, `src/components/timetable/*`, `src/components/communication/*`, `src/components/hr/*`, `src/components/payroll/*`, `src/components/admissions/*`, `src/components/wellbeing/*`, `src/components/facilities/*`, `src/components/analytics/*`, `src/components/reports/*`
  - `src/pages/admin/Attendance.tsx`, `Timetable.tsx`, `Communication.tsx`, `HR.tsx`, `Payroll.tsx`, `Admissions.tsx`, `Wellbeing.tsx`, `Facilities.tsx`, `Analytics.tsx`, `Reports.tsx`
- Register all new routes in `src/App.tsx`; add them to `AdminSidebar` with the grouped section headings.
- Mock data lives in `src/data/mock/*.ts` so it's trivial to replace with Lovable Cloud queries in the next phase.
- Currency stays `₦`; all sample names/addresses Nigerian; footer keeps "STG Integrated".
- No AI features this phase (per your answer).
- No backend calls, no `supabase--enable` yet.

## 6. What's explicitly out of scope for this phase

- Real auth, RLS, database, file uploads, PDF generation, payments — all deferred to the backend phase.
- Library module (not selected).
- Alumni & Asset registry (not selected).
- AI insights (deferred).

## 7. Suggested build order

1. SessionProvider + header switcher + sidebar regrouping.
2. Analytics + Dashboard upgrade (highest "wow" factor for demos).
3. Attendance + Timetable.
4. Admissions.
5. HR + Payroll.
6. Communication.
7. Behavior/Health + Transport/Hostel.
8. Reports & Documents.

Once you approve, I'll implement in that order, verifying build after each block.

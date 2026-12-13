# AutoLedger NLP

Personal finance management and spending-pattern analyzer.

## Current milestone: Frontend foundation

This starter includes:
- Dashboard with summary cards and interactive Chart.js charts
- Transactions page with search, category/type filters, add-transaction modal and CSV export
- Login and registration UI
- Responsive sidebar and mobile layout
- Sample data for frontend development

## Technology
- HTML5
- CSS3
- JavaScript
- Chart.js (charting library)
- PHP + MySQL-compatible database will be integrated in a later milestone

## Run locally
1. Extract the project folder into `C:\xampp\htdocs\AutoLedger-NLP`.
2. Start Apache from XAMPP Control Panel.
3. Open `http://localhost/AutoLedger-NLP/` in your browser.

You can also open `index.html` directly for a quick static preview, but using Apache is recommended as we move toward PHP integration.

## Important
All values and authentication flows are currently frontend demo data. The add-transaction form updates the current page session only; it does not save to a database. Login and registration are not connected to real authentication yet. Do not enter real financial or password information into this demo.

## Planned next steps
1. Refine UI and page structure
2. Build PHP authentication and secure sessions
3. Create database schema and connect MySQL/MariaDB
4. Persist transactions per user
5. Add analytics, budgets, savings goals and NLP assistant


## Phase 2 — PHP backend
See [README_PHASE_2.md](README_PHASE_2.md) for database setup, authentication and API instructions.

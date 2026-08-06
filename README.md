# PocketPlan — Personal Finance Transaction Tracker

A responsive React application for recording income and expenses, filtering financial activity, and viewing balance and category summaries. Data is saved locally in the browser.

## Features

- Add income and expense transactions
- Validate positive amounts, required fields, and dates
- Prevent an expense from exceeding the available balance
- Filter by type, category, and date range
- Calculate total income, total expenses, and remaining balance
- Group expense totals by category
- Delete transactions
- Preserve transactions with `localStorage`
- Memoize filters and calculations to avoid unnecessary work

## Tech stack

- React
- Vite
- JavaScript
- CSS
- Browser localStorage
- Netlify deployment configuration

## Run locally

1. Install Node.js.
2. Open this folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL shown by Vite.

## Production checks

- `npm run lint`
- `npm run build`
- `npm run preview`

## Netlify settings

The included `netlify.toml` sets the build command to `npm run build` and the publish directory to `dist`.

## Assumptions and trade-offs

- Expenses greater than the current balance are rejected to avoid a negative balance.
- Transactions are stored per browser and device. There is no account system or backend database.
- Dates use the user's selected calendar date and future-dated transactions are rejected.
- Category breakdown includes expenses only, because it represents spending.

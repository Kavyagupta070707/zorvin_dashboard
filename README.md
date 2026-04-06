# Finetrack Dashboard

Finetrack Dashboard is a modern finance UI built with React, Vite, and Tailwind CSS.
It helps visualize account health through summaries, a balance trend chart, spending insights,
and a searchable transaction ledger.

The app supports two roles:

- `viewer`: read-only access to all dashboard data
- `admin`: can create, edit, and delete transactions

## What This Project Does

This dashboard provides:

- Real-time financial summary cards (balance, income, expenses)
- Monthly balance trend visualization
- Insights panel for category and month-over-month spending analysis
- Transaction table with:
	- text search
	- category and type filters
	- sorting by date or amount
	- responsive desktop/mobile layout
- Spending breakdown with percentage progress bars
- Role-driven behavior for edit permissions

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 3
- ESLint 9

## Project Structure

```text
Finance/
	public/
	src/
		components/
			common/
				Dropdown.jsx
			dashboard/
				constants.js
				formatters.js
				ProgressRow.jsx
				SummaryCard.jsx
				TrendChart.jsx
			Cards.jsx
			Dashboard.jsx
			Header.jsx
			Sidebar.jsx
		App.css
		App.jsx
		index.css
		main.jsx
	eslint.config.js
	index.html
	package.json
	postcss.config.js
	tailwind.config.js
	vite.config.js
```

## Core Architecture

### 1) Root App Layout

`App.jsx` composes the page shell:

- Left sidebar navigation
- Top header with role selector
- Main dashboard content

The active role is stored in local component state and passed down to the dashboard.

### 2) Dashboard State and Derived Data

`Dashboard.jsx` is the main data orchestrator. It manages:

- transaction data (`transactions`)
- UI filters/search/sort
- add/edit form state
- role-based permissions

It uses `useMemo` to compute derived values efficiently:

- filtered and sorted transaction list
- expense breakdown by category
- monthly time series with running balance
- summary totals for income, expense, and net balance
- monthly comparison deltas and percentages

### 3) Reusable Presentation Components

- `SummaryCard.jsx`: top KPI blocks
- `TrendChart.jsx`: SVG area/line balance trend chart
- `ProgressRow.jsx`: spending category progress bars
- `Dropdown.jsx`: custom accessible dropdown behavior for filters and role
- `Cards.jsx`: generic card wrappers and utility blocks

### 4) Static Seed Data and Utilities

- `constants.js`: initial transaction list, default balance, sort options, empty form template
- `formatters.js`: currency/date/month formatting and date comparison helpers

## Data Model

Each transaction uses this shape:

```js
{
	id: number,
	date: 'YYYY-MM-DD',
	label: string,
	category: string,
	type: 'income' | 'expense',
	amount: number,
	icon: string,
	note: string
}
```

Other important constants:

- `startingBalance`: base account balance used for net calculations
- `emptyForm`: default values when creating or resetting transaction form

## Calculations and Behavior

### Balance and Summary

- `income` = sum of transactions with `type === 'income'`
- `expenses` = sum of transactions with `type === 'expense'`
- `balance` = `startingBalance + income - expenses`

### Monthly Trend

Transactions are grouped by `YYYY-MM`, then mapped into:

- monthly income
- monthly expense
- running balance

This is plotted as an SVG polyline and area fill in `TrendChart.jsx`.

### Filtering and Sorting

The transaction list supports:

- free-text search over label/category/note/type
- category filter
- type filter
- sort by newest, oldest, amount high, amount low

### Role Permissions

- `viewer`:
	- can view all analytics and transactions
	- cannot create, edit, or delete rows
- `admin`:
	- can open form and submit new transactions
	- can edit existing transactions
	- can delete existing transactions

## Styling System

The UI is styled with Tailwind utility classes plus custom tokens in `tailwind.config.js`:

- brand primary (`#299D91`)
- neutral gray scale
- semantic red/green status colors
- custom font families (`Inter`, `Poppins`)

Global styles in `index.css` include:

- baseline reset
- radial background accents
- typography defaults
- custom scrollbar appearance

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm 9+ (or compatible)

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

By default, Vite serves at:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Available Scripts

- `npm run dev`: start Vite dev server
- `npm run build`: create optimized production build
- `npm run preview`: preview built app locally
- `npm run lint`: run ESLint checks

## Customization Guide

### Update Seed Transactions

Edit `src/components/dashboard/constants.js`:

- add/remove default transactions
- change `startingBalance`
- adjust default form values

### Change Currency or Date Formatting

Edit `src/components/dashboard/formatters.js`:

- switch locale from `en-IN` to your target locale
- change currency code from `INR` to another currency
- adjust date style

### Add New Dashboard Modules

Typical path:

1. Add a new component under `src/components/dashboard/`
2. Compute required derived data in `Dashboard.jsx`
3. Render the component inside dashboard sections

## Notes and Current Scope

- Data is in-memory only (no backend or persistence layer)
- Refreshing the browser resets transactions to seed data
- Sidebar menu items are currently UI-only (no route navigation)

## Suggested Next Enhancements

- Persist transactions to local storage or API
- Add authentication and real user roles
- Add routing for sidebar modules
- Add unit/integration tests for calculations and role behavior
- Add CSV import/export for transaction history

## License

No license file is currently included in this repository.

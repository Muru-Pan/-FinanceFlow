# FinanceFlow

## Overview
FinanceFlow is a dark-themed finance dashboard built with React, Vite, Zustand, Recharts, and `localStorage` persistence. It includes a dashboard overview, transaction management, insights charts, and role-based UI for Admin and Viewer modes.

## Features
- Dashboard with total balance, income, expense cards, a 30-day balance trend chart, and current-month spending donut chart
- Transactions page with search, type/category/sort filters, CSV export, add/edit modal, and delete confirmation
- Insights page with top spending, monthly change, savings rate, average daily spend, monthly comparison bars, and category spending bars
- Zustand-powered state with mock seed data fallback and automatic `localStorage` syncing
- Admin / Viewer role switching from the navbar with read-only UI behavior for Viewer mode

## Tech Stack
- React
- Vite
- Zustand
- Recharts
- React Router DOM
- Lucide React

## Setup
```bash
npm install
npm run dev
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Build
```bash
npm run build
```

## Assumptions
- The app is fully client-side with no backend
- Transactions persist in browser `localStorage`
- Role switching is demo-only and intentionally resets on refresh
- Mock transactions cover January to March 2026

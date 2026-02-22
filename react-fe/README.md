# Transaction Dashboard — Frontend (React + TypeScript)

Frontend for the **Transaction Dashboard** (Tablelink study case). Built with React 19, TypeScript, Vite, Tailwind CSS, and Recharts.

## Requirements

- Node.js 22+ (recommended)
- Laravel backend running at `http://localhost:8000` (or set `VITE_API_URL` in `.env`)

## Installation

```bash
npm install
```

## Running

1. Start the Laravel backend:
   ```bash
   cd ../laravel-be && php artisan serve
   ```

2. Start the frontend dev server:
   ```bash
   npm run dev
   ```

   The app will be available at **http://localhost:5173**.

3. (Optional) If the backend runs at a different URL, create `.env`:
   ```
   VITE_API_URL=http://localhost:8000
   ```

   Or use the proxy: requests to `/api/*` are forwarded to the backend via `vite.config.ts`.

## Production build

```bash
npm run build
```

Output is in the `dist/` folder. Deploy to a static host or point Laravel to serve `dist/index.html` and assets if you want a single-domain SPA.

## Features

- **Dashboard filters:** period (daily/weekly/monthly), date range, item, user type (foreign/domestic).
- **Summary cards:** total transactions, total quantity, total value.
- **Line chart:** transaction trend by period (time-series).
- **Bar chart:** top items by transaction value.
- **Pie chart:** transaction distribution by user type (buyer).
- **Transactions table:** sort, pagination, search (buyer, seller, item).
- Loading state, error handling, number formatting (IDR), responsive layout.

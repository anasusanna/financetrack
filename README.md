
# Personal Finance Tracker (Malay/English)

A lightweight web app to track **daily income & expenses** and view a **monthly summary**. All data is stored **locally** in your browser (no account required). Includes bilingual UI (**Malay** / **English**) with a simple toggle.

## Features
- Add transactions (date, type, category, amount, method, note)
- Monthly summary: Income, Expense, Net, Savings Rate
- Language toggle: Malay (ms) / English (en)
- CSV export & import (for backup/restore)
- Local-only storage (no backend) – personal first

## Tech
- Next.js 14 (App Router), React 18
- TypeScript
- Tailwind CSS

## Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this folder to a **GitHub** repository.
2. Go to **vercel.com → New Project → Import** your repo.
3. Keep defaults and **Deploy**.
4. (Optional) Add a custom domain in Vercel settings.

## CSV Format
Header must be:
```
date,type,categoryId,amount,method,note
```
- `type` must be `Income` or `Expense`.
- `categoryId` values are defined in `lib/categories.ts`.

## Notes
- Data is stored in `localStorage` under key `pft-transactions-v1`.
- Language preference is stored under key `pft-lang`.

## Customize
- Edit categories in `lib/categories.ts`.
- Add charts or PWA later (e.g., next-pwa) if you want offline installability.

# HealthFlowIQ — RGV HIE Funding Analytics Dashboard

A professional analytics dashboard for Rio Grande Valley Health Information Exchange (RGV HIE) funding analysis, built with Next.js 14, TypeScript, Tailwind CSS, and Recharts.

## Quick Start

```bash
cd /Users/hulk/Documents/PROJECTS/HealthFlowIQ
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the login page.

**Demo credentials:** `admin` / `hie2026`

## Features

- **Authentication** — Session-based login with protected routes
- **Overview Dashboard** — KPI cards, donut charts, trend lines, comparison table, strategic insights
- **Funding Sources** — Deep-dive per-source cards with confidence badges
- **Trends & Projections** — Historical 2018–2023 + projected 2024–2030 with methodology notes

## Research Data Sources

All numbers in `lib/data.ts` are derived from public sources:

| Source | Used For |
|--------|----------|
| Texas HHSC HIE Program (2011 agreement) | RGV HIE state funding baseline |
| HHS TAGGS Database (EIN 36-4697880) | Federal grant verification |
| ONC FY2024 Budget Request ($103.6M) | Federal grant trajectory |
| Medicaid.gov: Federal Financial Participation | 90/10 match structure |
| HIMSS HIE Sustainability Transparency Report | National benchmark |
| eHealth Initiative HIE Sustainability Survey | National benchmark |
| Brookings Institution HIE Business Model Analysis | Revenue model |
| Civitas for Health: Methods States Use to Promote HIEs (2023) | State funding patterns |
| GAO-23-105540: Electronic Health Information Exchange | HIE adoption data |

> **Note:** RGV HIE-specific dollar amounts are **estimated** (marked as such in the data) due to limited public financial disclosure. IRS Form 990 filings (EIN 36-4697880) via GuideStar can provide verified figures.

## Project Structure

```
HealthFlowIQ/
├── app/
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Auth redirect
│   ├── globals.css              # Global styles
│   ├── login/page.tsx           # Login page
│   └── dashboard/
│       ├── page.tsx             # Main overview
│       ├── funding/page.tsx     # Funding deep-dive
│       └── trends/page.tsx      # Trends & projections
├── components/
│   ├── AuthGuard.tsx            # Route protection
│   ├── Sidebar.tsx              # Navigation sidebar
│   ├── KPICard.tsx              # Metric cards
│   ├── FundingChart.tsx         # Donut/pie charts
│   ├── TrendChart.tsx           # Line/area charts
│   └── DataTable.tsx            # Sortable table
├── lib/
│   ├── auth.ts                  # Auth helpers
│   └── data.ts                  # All research data (typed constants)
├── types/
│   └── hie.ts                   # TypeScript interfaces
└── .env.local                   # Credentials (gitignore in prod)
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** — strict mode
- **Tailwind CSS** — custom navy/teal theme
- **Recharts** — PieChart, ComposedChart, Line, Area
- **Color Scheme:** `#0a1628` navy · `#00b4d8` teal · white text

## Updating Data

Edit `lib/data.ts` to update funding figures. Each record includes a `dataConfidence` field:
- `verified` — confirmed in public filings
- `estimated` — derived from ranges / comparable orgs
- `projected` — forward-looking model

## Production Notes

- Replace `sessionStorage` in `lib/auth.ts` with a real auth provider (NextAuth, Clerk, etc.)
- Move credentials to server-side environment variables
- Add real API calls to replace static data constants

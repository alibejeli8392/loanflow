# LoanFlow — Fintech Analytics Dashboard

LoanFlow is a production-grade, full-stack analytics dashboard built to demonstrate
real-world fintech product engineering: live database integration, modular React
architecture, multi-page routing, and design-system consistency.

The project showcases end-to-end ownership — from SVG-based funnel visualization
and Recharts data storytelling to Supabase CRUD operations and Vercel deployment —
mirroring the quality bar expected in modern product engineering teams.

## Resume-Ready Highlights

- Built a full-stack React dashboard with live Supabase integration, featuring
  real-time read/write for loan applications, analytics data, and funnel metrics.
- Engineered a pure SVG funnel visualization from scratch, replacing clip-path
  limitations with precise polygon geometry and fully accessible text rendering.
- Implemented performance optimizations (React.memo, useCallback, useMemo,
  code-splitting with React.lazy) and a debounced search with custom useDebounce hook.
- Designed a multi-step application drawer with form validation, live state updates,
  and optimistic UI — reflecting production UX patterns used in fintech products.
- Structured the frontend for scale with centralized mock data, reusable chart
  components, shared design tokens, and consistent dark/light theming.

## Project Overview

LoanFlow is composed as a multi-page dashboard with distinct analytics surfaces:

- **Overview** — Real-time KPIs, revenue trend chart, recent activity feed, quick stats
- **Funnel Analytics** — SVG conversion funnel, daily visitors area chart, loan purpose donut
- **Traffic** — Source breakdown, device distribution, referral table with trends
- **Applications** — Full CRUD table with search, status filters, CSV export, multi-step drawer
- **Application Detail** — Timeline, credit score gauge, activity log, notes system
- **Reports** — Monthly revenue bars, loan performance trends, conversion line charts

All content, chart data, and period-based analytics are centralized in
`src/data/mockData.js` and `src/lib/supabase.js` for clean separation of concerns.

## Tech Stack

| Category       | Technology                                      |
|----------------|-------------------------------------------------|
| Framework      | React 18 + Vite                                 |
| Styling        | Tailwind CSS + CSS custom properties            |
| Charts         | Recharts (Area, Bar, Pie, Radial, Line)         |
| Backend        | Supabase (PostgreSQL + REST API)                |
| Icons          | Lucide React                                    |
| Deployment     | Vercel                                          |
| Font           | Inter via Google Fonts                          |

## Key Features

**Live Supabase Integration**
Real PostgreSQL backend with live read/write. Applications submitted via the
multi-step drawer are instantly persisted and reflected in the table — no page reload.

**Pure SVG Funnel Visualization**
Custom-built funnel using SVG polygon geometry. Each trapezoid is mathematically
calculated to narrow proportionally, with all text and badges rendered outside
clip paths to guarantee visibility across all viewport sizes.

**Multi-Step Application Drawer**
3-step slide-in drawer with animated progress bar, purpose selector cards,
quick-amount pills, estimated monthly payment calculator, and a review summary
before submission.

**Period-Aware Analytics**
All KPI cards, charts, and funnel data respond to 7D / 14D / 30D / 90D
filter pills — data fetched from Supabase per period and propagated globally
via shared state.

**Dark Mode System**
Full dark/light toggle with smooth transitions. Theme preference applied
consistently across all pages, charts, tables, and drawer components.

**Performance Optimizations**
- React.memo on all pure presentational components
- useCallback on all prop-passed event handlers
- useMemo on filtered data derivations
- React.lazy + Suspense for page-level code splitting
- debounced search input (300ms) via custom useDebounce hook
- Recharts tree-shaken via rollup manualChunks

**Responsive Layout**
Desktop: fixed 200px sidebar. Tablet: icon-only 64px sidebar with tooltips.
Mobile: hamburger-triggered overlay drawer with backdrop dismiss.

**CSV Export**
Export filtered application data or chart datasets as timestamped CSV files
with one click — including headers, formatted values, and current filter state.

## Project Structure

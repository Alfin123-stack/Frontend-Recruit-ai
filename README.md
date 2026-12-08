# RecruitAI (frontend)

AI-powered recruitment platform: candidates analyze their CV, match with jobs and apply; HR runs the whole pipeline
(shortlist → interview → evaluation → offer letter → onboarding).

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind v4 · Supabase (auth/storage) · Express backend (AI, applications, notifications).

## Getting started
```bash
cp .env.example .env.local   # fill in the values
npm install
npm run dev
```
Production build: `npm run build && npm start`.

## Responsive design
- Mobile-first; dashboards use an off-canvas sidebar drawer below 1024px.
- Modals become bottom sheets below 640px (`data-sheet` overlays + `ui/dialog.tsx`).
- Dashboard tables render as cards below `md` (`CandidatesTable`, `DashboardJobGroupTable`).
- `dvh` units, `viewport-fit=cover`, 16px inputs and 44px touch targets on touch devices (see `app/globals.css`).
- ESLint forbids `h-screen` / `min-h-screen` / `max-h-screen` (use the `dvh` variants).

## SEO
- `metadataBase` + canonical per public page, `sitemap.xml`, `robots.txt`, web manifest, Open Graph image.
- JSON-LD: `Organization`/`WebSite` (landing), `Article` + `BreadcrumbList` (blog), `JobPosting` (job detail, with `baseSalary` when the salary text can be parsed — see `lib/seo/salary.ts`), `Organization` (company).
- `noindex` for dashboard, auth, onboarding, offer-response, profile and notifications.
- Set `NEXT_PUBLIC_SITE_URL` to the production origin before deploying.

## Performance
- `framer-motion` runs through `LazyMotion` (`components/MotionProvider.tsx`).
- Tiptap, Recharts, the chatbot widget and the dashboard tour are loaded with `next/dynamic`; PDF libraries load on demand.
- Lighthouse CI: `lighthouserc.json` + `.github/workflows/lighthouse.yml` (SEO and Accessibility ≥ 95).

## Quality tools
```bash
python3 scripts/ui-audit/mock-server.py &          # mock Supabase + backend
npm run build && npx next start -p 3111
python3 scripts/ui-audit/responsive.py public "/,jobs,companies,blog,login,register" anon
python3 scripts/ui-audit/responsive.py hr "hr,hr/jobs,hr/candidates,hr/interviews,hr/calendar,hr/analytics"
python3 scripts/ui-audit/responsive.py candidate "candidate,candidate/applications,candidate/matches,candidate/saved,candidate/calendar"
```
See `scripts/ui-audit/README.md` for the contrast/theme audit.

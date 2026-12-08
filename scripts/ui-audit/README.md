# UI audit (contrast, theme, skeleton)

This tool opens the real pages with a mock session and backend, then checks:
- text with contrast below 4.5:1 (3:1 for large text),
- large blocks that don't match the theme (light in dark / dark in light),
- text elements stuck transparent (the reveal animation never finished).

## Running
```bash
pip install playwright && playwright install chromium
python3 scripts/ui-audit/mock-server.py &
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=dummy \
NEXT_PUBLIC_API_URL=http://localhost:5000 npm run dev -- -p 3111
python3 scripts/ui-audit/audit.py hr "hr,hr/jobs,hr/candidates,hr/analytics" dark
python3 scripts/ui-audit/audit.py candidate "candidate,candidate/matches" light
python3 scripts/ui-audit/audit.py public "jobs,companies,blog,register" dark anon
```
Screenshots are saved in `ui-audit-out/`.

## Sample data
The mock server returns empty lists. To test states with data, put real JSON responses
in `scripts/ui-audit/fixtures/` named after the path, e.g. `api_applications_hr.json` for `GET /api/applications/hr`.

## Notes
- The dashboard tour is disabled via localStorage so it doesn't cover the page.
- Elements that are still animating when measured can produce false contrast readings; rerun with a longer delay if needed.
- Disabled buttons (low opacity) and decorative emoji are intentionally not counted as issues.

## Responsive & SEO
```bash
python3 scripts/ui-audit/responsive.py public "/,jobs,companies,blog,login,register" anon
python3 scripts/ui-audit/responsive.py hr "hr,hr/jobs,hr/candidates,hr/interviews,hr/calendar"
```
Target: zero overflow at all widths, zero targets < 24px, primary targets ≥ 44px on touch screens, inputs ≥ 16px.
Validate structured data with the Google Rich Results Test (JobPosting, Article, Organization) and measure Core Web Vitals with Lighthouse.

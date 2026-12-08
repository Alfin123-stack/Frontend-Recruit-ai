"""Checks that every internal link on the landing page, navbar, and footer resolves (HTTP < 400).
Usage: python3 scripts/ui-audit/links.py [base_url]   (requires a running dev server and `pip install playwright`)"""
import sys
from playwright.sync_api import sync_playwright
base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3111"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto(base, wait_until="domcontentloaded", timeout=90000); pg.wait_for_timeout(3000)
    hrefs = sorted({h.split("#")[0] for h in pg.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))") if h and h.startswith("/") and not h.startswith("//")})
    bad = 0
    for h in hrefs:
        r = pg.request.get(base + h)
        ok = r.status < 400 or (r.status in (301, 302, 303, 307, 308))
        print(("OK  " if ok else "FAIL"), r.status, h); bad += 0 if ok else 1
    b.close()
sys.exit(1 if bad else 0)

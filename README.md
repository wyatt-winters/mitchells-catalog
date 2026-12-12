# Mitchell's Furniture catalog (static)

Everything the catalog on mitchellsfurniture.com needs is a plain file in this repo, served by GitHub Pages (main) with jsDelivr as an automatic backup.
No database is called when a shopper uses the catalog — search, filters, sort and product pages all run in the browser.

- `catalog.js` — the embed. Each GHL catalog page has: `<div data-mf-catalog data-category="..."></div><script src="https://<host>/catalog.js"></script>`
- `data/` — built product files. `logos/` — brand logos.
- Nightly job (`.github/workflows/refresh.yml`) pulls the product list from Supabase and rebuilds `data/`.
  If Supabase is down, the job just fails and yesterday's catalog stays live. If the export looks wrong (shrinks >15%), it refuses to publish.
- Run it by hand: Actions → Refresh catalog data → Run workflow.

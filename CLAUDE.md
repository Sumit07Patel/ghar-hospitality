# Ghar Hospitality (pg-surat)

Client site for **Ghar Hospitality**, a firm running 3 PGs in Surat: Vistara Living (Adajan Char Rasta), Apna Ghar PG (Gujarat Gas Circle), Vardan Living Girls PG (Adajan). Goal: calls and WhatsApp enquiries.
Repo `Sumit07Patel/ghar-hospitality`. Static site for Cloudflare Pages at https://gharhospitality.in. No build on the host; one Node script prerenders the pages.

## Files
- `data.js`: **all content lives here** (firm, PGs, facilities). Empty `""` values are hidden by the site.
  Optional per-PG `seoTitle` / `seoDescription` override the generated ones.
- `app.js`: `homeHTML()` / `pgHTML(pg)` build the markup. On prerendered pages it only binds behaviour.
- `tools/prerender.mjs`: **run `node tools/prerender.mjs` after editing `data.js` or `app.js`, and commit the output.**
  It writes `index.html`, `<pg-id>/index.html` (clean URLs like `/vardan-living/`), `sitemap.xml` and `robots.txt`.
  It also sets the per-page title, description, canonical, OG tags and JSON-LD (Organization / LodgingBusiness).
  Don't hand-edit those generated files.
- `pg.html`: noindex redirect stub so old `pg.html?id=…` links still work.
- URLs in `app.js` are root-absolute (`/Images/…`, `/<id>/`), so pages work only when served from the repo root, not over `file://`.
- JSON-LD deliberately leaves out price, rating/reviews and PIN code (owner rules / not confirmed yet).
- `styles.css`: porcelain bg, graphite ink, emerald accent `#0F7A66`; Cormorant Garamond + Plus Jakarta Sans.
  (Client brand, so Sumit's matte-dark portfolio palette does not apply.)
- `coming-soon/index.html`: standalone holding page for the client's domain while the full site isn't ready.
  Self-contained (inline CSS). `noindex`, so it stays out of search. Contact buttons fill from the `CONTACT` block at the bottom; empty = hidden.
- `owner-questions.md`: owner's answers and open questions. Git-ignored (private); read it first.

## Run
Preview server `girls-pg` in `D:\Claude\.claude\launch.json` → http://localhost:8004 (coming soon at `/coming-soon/`).

## Rules from the owner
- Never show: bed count/occupancy, registrations, rent, deposit, notice period, minimum stay, electricity or other
  charges, vacancy, food, rules, joining steps. Pricing is always "Call for room options & pricing".
- Only Vardan Living (Adajan) is confirmed as a girls' PG. Vistara and Apna Ghar: students and working professionals.
- 2026-12-02: owner's broadcast listed rent and a 'food not compulsory' note. Sumit decided: still don't show rent or food.

## Contact and forms
- Phone/WhatsApp +91 97267 80061, Instagram @gharhospitality (in `data.js` FIRM and the coming-soon `CONTACT` block).
- "Book a visit" buttons jump to the `#enquire` form, which posts to formsubmit.co (`FIRM.visitEmail` = booking@gharhospitality.in, GoDaddy mail, DNS in Cloudflare). FormSubmit needs a one-time activation click per address.
- WhatsApp links/chips open the client's chat with a short pre-typed message.
- Photos: `Images/Vistara/*`, `Images/ApnaGhar/*`. `Images/Vardan/*` (room, shared room, balcony, kitchen; no building front yet).

## Status (2026-12-02)
- Branch `coming-soon-page`: coming-soon page built and checked on desktop + 375 px. Not committed yet.
- Branch `client-details`: new PGs, photos, contact, email visit form. Not committed yet.
- Waiting on client: email, Facebook, logo, full addresses for Vistara/Apna Ghar, Google Maps/reviews links,
  PIN code (395009 vs 395017), other two PGs' details, domain host setup.

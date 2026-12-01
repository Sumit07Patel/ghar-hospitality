# Ghar Hospitality (pg-surat)

Client site for **Ghar Hospitality**, a firm running 3 PGs in Surat: Vistara Living (Adajan Char Rasta), Apna Ghar PG (Gujarat Gas Circle), Vardan Living Girls PG (Adajan). Goal: calls and WhatsApp enquiries.
Repo `Sumit07Patel/ghar-hospitality`. Static site, no build step.

## Files
- `index.html` / `pg.html`: home and per-PG page, rendered by `app.js` from `data.js`.
- `data.js`: **all content lives here** (firm, PGs, facilities). Empty `""` values are hidden by the site.
- `styles.css`: porcelain bg, graphite ink, emerald accent `#0F7A66`; Cormorant Garamond + Plus Jakarta Sans.
  (Client brand, so Sumit's matte-dark portfolio palette does not apply.)
- `coming-soon/index.html`: standalone holding page for the client's domain while the full site isn't ready.
  Self-contained (inline CSS). Contact buttons fill from the `CONTACT` block at the bottom; empty = hidden.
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
- Photos: `Images/Vistara/*`, `Images/ApnaGhar/*`. Vardan has none yet.

## Status (2026-12-02)
- Branch `coming-soon-page`: coming-soon page built and checked on desktop + 375 px. Not committed yet.
- Branch `client-details`: new PGs, photos, contact, email visit form. Not committed yet.
- Waiting on client: email, Facebook, logo, Vardan photos, full addresses for Vistara/Apna Ghar, Google Maps/reviews links,
  PIN code (395009 vs 395017), other two PGs' details, domain host setup.

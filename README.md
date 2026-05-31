# KOI Café & Restaurant — spec redesign (návrh nového webu)

Unsolicited concept redesign of https://koi-cafe-restaurant.webnode.cz/
built to pitch a new website to the owner. Built on the reusable café template.

## What this demonstrates vs. their current site
- Works on mobile (their current site forces a 1100px desktop width).
- Real on-page menu categories instead of a dead "download PDF" link.
- Clear opening hours + the weather caveat shown nicely, not buried in text.
- Click-to-call both phone numbers; embedded map.
- Modern, calm koi/water design with animated layered hero.
- Fast, no Webnode ads in the footer.

## Video background
Hero uses a compressed koi video (`assets/video/koi-hero.mp4`, ~0.8 MB, muted/looping/autoplay)
with a poster fallback. A second pond video sits in the gallery. Both pause automatically
for visitors who prefer reduced motion. Source clips were re-encoded for web (H.264, faststart).

## Files
- `index.html` — the site (links to assets/)
- `assets/styles.css`, `assets/main.js`
- A single self-contained `koi-cafe-DEMO.html` (in outputs) is best for showing the owner.

## Before showing live / deploying
- Photos are Unsplash placeholders. Swap for KOI's real photos (they have a gallery
  on their current site + ogatakoi.cz). Run an image optimizer, keep width/height attrs.
- Confirm hours, phones, and address against the owner.
- The footer carries a disclaimer that this is a proposal, not the official site.

## Suggested pitch bundle (per the strategy)
Website + Google Business Profile / Firmy.cz / Mapy.cz setup + monthly správa (500–1500 Kč/měs).

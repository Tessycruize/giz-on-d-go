# GIZ ON D GO

Mobile-first Nigerian street-food ordering website for **GIZ ON D GO** — peppered chicken gizzard served in portions (Mini, Regular, Big Boy, Party Tray), spotlighting **GIZDODO** (gizzard + fried ripe plantain in scotch-bonnet pepper sauce), with live Naira pricing, offline PWA caching, and WhatsApp ordering.

## Highlights
- **Signature Hero & Spotlight:** GIZDODO front and center, with 1-tap Regular quick-add and customisation.
- **Full Menu & Squad Bundles:** GIZDODO, Peppered Giz, Suya Giz Sticks, Giz Jollof Combo, plus same-day Duo & Squad Hangout bundles.
- **Pack Builder:** Dish, portion size, heat level (Mild / Normal / Wahala), tabbed add-ons (Sides & Proteins, Chilled Drinks, Party Extras), kitchen note, and bulk quantities up to 999.
- **WhatsApp Checkout & Lagos Ops:** Sends a formatted order with transfer narration ref (`#GIZ-XXXX`) directly to **+2349078155591** (`https://wa.me/2349078155591`), with zone-based Lagos delivery estimates & ETAs, fulfillment-aware payment rules (prepaid bank transfer for delivery/bulk; POS & cash for pickup), pre-close delivery cutoff, delivery-discount progress nudge, in-cart quick upsells, and a copyable order fallback.
- **Mobile-Data Friendly PWA:** Responsive `480w`/`800w` WebP food photos with JPEG fallbacks, `manifest.webmanifest`, PNG app icons, and a cache-first `sw.js` Service Worker.

## Project Structure
- `index.html` — Page structure, SEO/Open Graph metadata, `Restaurant` + `Menu` JSON-LD, menu, squad bundles, pack builder, bulk catering band, FAQ, and cart drawer.
- `index.css` — Dark charcoal grill design system with plantain-gold (`#F2B33D`) and pepper-red (`#D7362A`) accents, WCAG 2.1 AA contrast, and responsive layouts (`320px–1440px`).
- `app.js` — Menu data, pricing & business settings (`CONFIG`), stockout flags, pack builder, `localStorage` persistence, and WhatsApp order formatting.
- `assets/` — Dish photography (`.jpg` originals + `-480.webp` and `-800.webp` responsive variants) and PNG app icons (`apple-touch-icon.png`, `icon-512.png`).
- `manifest.webmanifest` & `sw.js` — Installable PWA metadata and cache-first app-shell Service Worker.

---

## Kitchen Owner Ops Guide

You can manage day-to-day menu prices, stockouts, delivery fees, and business details without touching any layout code — almost everything lives at the top of **`app.js`**.

> **Important after any edit:** Bump `CACHE_NAME` in `sw.js` (e.g. `"giz-on-d-go-v2"` → `"giz-on-d-go-v3"`) so repeat customers on mobile immediately receive your updated prices, stock status, or photos.

### 1. Update Business Settings (`CONFIG` in `app.js`)
Open `app.js` and edit the `CONFIG` object at the top:
- **`whatsappNumber` & `displayPhone`** — Set `whatsappNumber` to digits only in international format (e.g. `"2349078155591"`) and `displayPhone` to the formatted number (`"+2349078155591"`). If you change the number, also update the static phone/WhatsApp text in `index.html` (`telephone` in JSON-LD, footer, FAQ, and checkout note).
- **`pickupHub`** — Update `area` (e.g. `"Yaba, Lagos Mainland"`) and `note` (your street/landmark and Google Maps pin link) once your permanent pickup address is ready for public display.
- **`socials`** — Paste your live profile URLs into `instagram` and `tiktok` (e.g. `"https://instagram.com/gizondgo"`). Leave either field empty (`""`) to keep it hidden so customers never hit a dead link.
- **`siteUrl`** — Set this to your live deployment URL (used for share previews and SEO). See [Switching to a Custom Domain](#5-switch-to-a-custom-domain) below.
- **Delivery discount threshold & amount** — Adjust the food-subtotal threshold (default `₦15,000`) and delivery discount (default `₦500` off) in `CONFIG` to match your current rider margins.
- **Pre-close delivery cutoff** — Adjust the delivery cutoff minutes before closing (default `45` minutes before 9pm Mon–Sat / 8pm Sun) in `CONFIG` so late orders switch cleanly to pickup/pre-order when Lagos dispatch riders wind down.

### 2. Edit Naira Prices (`DISHES`, `ADDONS`, `DELIVERY_ZONES` in `app.js`)
- **Dish prices:** In `DISHES`, change the numbers inside `prices: { mini, regular, bigboy, party }` (plain whole numbers in Naira, no commas or `₦` symbol — e.g. `4500`). Remember to also update any static menu-card price labels or `MenuItem` JSON-LD prices in `index.html` if they display hard-coded numbers.
- **Add-on prices:** In `ADDONS`, edit the `price` number for any side, drink, or party extra.
- **Squad bundles:** Update bundle prices and savings callouts in the bundles config in `app.js` (and matching copy in `index.html` if shown statically).
- **Lagos delivery zones & ETAs:** In `DELIVERY_ZONES`, update `fee` (in Naira, or `null` for "Confirm on chat") and `eta` (e.g. `"35–50 mins"`, `"60–90 mins"`) whenever dispatch rider rates shift.

### 3. Pause Sold-Out Dishes or Add-Ons (`soldOut` toggle)
When ripe plantain, zobo, suya sticks, or any item sells out during rush hour:
1. Open `app.js`.
2. Find the item inside `DISHES` or `ADDONS`.
3. Change `soldOut: false` to `soldOut: true` (and set it back to `false` once restocked).
4. Bump `CACHE_NAME` in `sw.js` and redeploy.

The site automatically disables that dish or add-on with a clear "Sold out" state so customers don't order unavailable items on WhatsApp.

### 4. Swap In Real Kitchen & Food Photos
Each photo uses three files in `assets/`: a `.jpg` fallback plus `-800.webp` and `-480.webp` for fast Lagos mobile loading.

**Main dish photos:**
- `gizdodo` → `assets/gizdodo.{jpg,-800.webp,-480.webp}` (4:3 landscape, e.g. `1100×825`)
- `peppered-gizzard` → `assets/peppered-gizzard.{jpg,-800.webp,-480.webp}` (1:1 square)
- `suya-giz-sticks` → `assets/suya-giz-sticks.{jpg,-800.webp,-480.webp}` (1:1 square)
- `giz-jollof-combo` → `assets/giz-jollof-combo.{jpg,-800.webp,-480.webp}` (1:1 square)

**Portion-pack & Suya stick-count guide photos (all 4:3 — `800×600` `.jpg`/`-800.webp` and `480×360` `-480.webp`):**
- Food pack containers (`500ml`, `750ml`, `1L`, `4L`): `assets/pack-mini`, `assets/pack-regular`, `assets/pack-bigboy`, `assets/pack-party`
- Suya Giz stick counts (`2`, `4`, `7`, `25` sticks): `assets/suya-mini`, `assets/suya-regular`, `assets/suya-bigboy`, `assets/suya-party`

To replace any photo and regenerate optimized WebP variants locally:
```bash
python3 -c '
from PIL import Image
stems = [
    "gizdodo", "peppered-gizzard", "suya-giz-sticks", "giz-jollof-combo",
    "pack-mini", "pack-regular", "pack-bigboy", "pack-party",
    "suya-mini", "suya-regular", "suya-bigboy", "suya-party",
]
for stem in stems:
    im = Image.open(f"assets/{stem}.jpg").convert("RGB")
    w, h = im.size
    for tw in (480, 800):
        im.resize((tw, round(h * tw / w)), Image.Resampling.LANCZOS).save(
            f"assets/{stem}-{tw}.webp", format="WEBP", quality=78, method=6
        )
'
```
Then bump `CACHE_NAME` in `sw.js` (e.g. `"giz-on-d-go-v3"` → `"giz-on-d-go-v4"`) so browsers fetch the new photos.

### 5. Switch to a Custom Domain
When moving from GitHub Pages (`https://tessycruize.github.io/giz-on-d-go`) to a custom domain (e.g. `https://gizondgo.com`):
1. Update `CONFIG.siteUrl` in `app.js`.
2. Replace `https://tessycruize.github.io/giz-on-d-go` in `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, and the `Restaurant` JSON-LD `url`/`image`/`hasMenu` fields) so WhatsApp link previews display your dish photo cleanly.
3. Bump `CACHE_NAME` in `sw.js` and redeploy.

---

## Import into Google AI Studio
1. Open **Google AI Studio** → **Build**.
2. Click **`+`** → **Import from GitHub** and select this repository (`giz-on-d-go`).
3. Keep iterating in AI Studio Build or deploy to a live URL.

## Run Locally
```bash
python3 -m http.server 5173
```
Then open `http://localhost:5173`.

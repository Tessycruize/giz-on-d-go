# GIZ ON D GO

Mobile-first Nigerian street-food ordering website for **GIZ ON D GO** — peppered chicken gizzard served in portions (Mini, Regular, Big Boy, Party Tray), spotlighting **GIZDODO** (gizzard + fried ripe plantain in scotch-bonnet pepper sauce), with live Naira pricing and WhatsApp ordering.

## Highlights
- **Signature Hero & Spotlight:** GIZDODO front and center, with 1-tap Quick Add and customisation.
- **Full Menu:** GIZDODO, Peppered Giz, Suya Giz Sticks, and Giz Jollof Combo.
- **Pack Builder:** Dish, portion size, heat level (Mild / Normal / Wahala), grouped add-ons (Sides & Proteins + Chilled Drinks), kitchen note, and bulk quantities up to 999.
- **WhatsApp Checkout:** Sends a pre-formatted order directly to **+2349078155591** (`https://wa.me/2349078155591`) with pickup/delivery toggle, saved customer details, and a copyable order fallback.

## Project Structure
- `index.html` — Page structure, SEO metadata, `Restaurant` JSON-LD, menu, pack builder, reviews, FAQ, and cart drawer.
- `index.css` — Dark charcoal grill design system with plantain-gold (`#F2B33D`) and pepper-red (`#D7362A`) accents.
- `app.js` — Menu data, pricing config (`CONFIG`), pack builder, `localStorage` persistence, and WhatsApp order formatting.
- `assets/` — Food photography for all four menu dishes.

## Import into Google AI Studio
1. Open **Google AI Studio** → **Build**.
2. Click **`+`** → **Import from GitHub** and select this repository (`giz-on-d-go`).
3. Keep iterating in AI Studio Build or deploy to a live URL.

## Run Locally
```bash
python3 -m http.server 5173
```
Then open `http://localhost:5173`.

# DESIGN.md — Cabinet Dr Sanae Melaim (Fès)

Design system reference for the multi-page static website of **Dr Sanae Melaim — Gynécologue Obstétricienne** (Ville Nouvelle, Fès). Informed by editorial wellness calm (inspired by Oura's warm-surface editorial-serif + quiet-sans pairing) while faithfully preserving the clinic's signature prune, powder-rose, warm ivory, and champagne-gold brand identity.

## 1. Visual Theme & Atmosphere

- **Mode:** Persuade + Read (warm, clinical trust, confidentiality, serene medical elegance).
- **Surface rhythm:** Crisp silk-ivory canvas (`#fffdfe`) alternating with soft powder-rose tints (`#f6edf2`, `#f8f1f5`) and deep prune (`#6f274c`) reserved for high-intent actions and specialty cards.
- **Photography-led:** Real cabinet photographs lead the hero, 3D coverflow gallery, and booking split. No stock illustrations, no captions under images, no decorative gradients behind text.

## 2. Color Palette & Roles

| Role | Hex | Usage |
|---|---|---|
| Primary Prune (`--sage-primary`) | `#6f274c` | Primary CTAs, display headings, active navigation, specialty tiles |
| Prune Hover (`--sage-hover`) | `#581d3c` | Hover/active states on primary controls |
| Rose Muted (`--terra-deep`) | `#8f435d` | Editorial subtitle accent, pull quotes, secondary links (AA contrast ≥ 4.5:1 on ivory) |
| Champagne Gold (`--gold-primary`) | `#c5a267` | Hairline borders, focus rings, active card frames, signature rules |
| Silk White (`--bg-white`) | `#fffdfe` | Primary page canvas |
| Powder Cream (`--bg-cream`) | `#f5e9ee` | Hero wash and subtle section contrast |
| Primary Ink (`--ink-primary`) | `#26141f` | Body copy, card headings |
| Secondary Ink (`--ink-secondary`) | `#53414c` | Supporting copy, subtitles, metadata (upgraded for strong WCAG AA contrast) |
| Urgent Ink (`--urgent-ink`) | `#8a2336` | Medical emergency banner and 141/15 callouts |
| Urgent Surface (`--urgent-bg`) | `#fdf3f4` | Emergency guidance card background |

## 3. Typography Rules

- **Display / Editorial Serif (`--font-serif`):** `Cormorant Garamond`, Georgia, serif — used consistently across all `h1` hero titles, editorial `h2` section titles, and doctor quotes across all 5 pages.
- **Body / UI Sans (`--font-sans`):** `DM Sans`, system sans — crisp, warm, legible humanist grotesque for body copy, navigation, forms, and buttons.
- **Arabic RTL (`--font-arabic`):** `Cairo`, Tahoma, sans-serif — applied automatically when `html[dir="rtl"]`.
- **Numerals:** `font-variant-numeric: tabular-nums` on opening hours, phone numbers, and clinic metrics.
- **Heading hierarchy:** Strict outline (`h1` → `h2` → `h3`), zero skipped levels, zero tracked-caps kickers above headings.

## 4. Depth, Borders & Browser Surfaces

- **Elevation:** Neutral warm-charcoal drop shadows (`rgba(26, 18, 22, 0.05–0.16)`) with vertical offset and soft blur. Zero colored chromatic glow halos.
- **Containers:** Full hairline borders (`1px solid`), never single-sided 4px accent bars on rounded boxes.
- **Browser surfaces:** Themed `::selection`, `caret-color`, refined `text-underline-offset`, custom focus ring (`2px solid var(--gold-primary)`), and subtle themed scrollbar.

## 5. Motion & 3D Gallery Craft

- **Visible by default:** Content never sits trapped at `opacity: 0`. Progressive entrance animations ease smoothly from a visible state and honor `prefers-reduced-motion: reduce`.
- **3D Cabinet Coverflow:** Preserves calibrated perspective depth (`perspective: 1350px`), smooth spring cubic-bezier transitions, keyboard Left/Right navigation, pause on hover/focus, and reduced-motion flat fallback.

## 6. Guardrails (Do's & Don'ts)

- **Do:** Keep equal container edges (`min(100% - 40px, 1180px)`), `min-width: 0` on all grid children to prevent mobile overflow, high-priority hero image loading, and full FR / EN / AR (RTL) parity.
- **Don't:** Use overused AI fonts (`Plus Jakarta Sans`, `Inter`), tracked-caps eyebrows above headings, stacked 56px icon-tile templates above card titles, colored dark glows, or single-side accent bars on rounded boxes.

# Liz Hair and Beauty Salon — Next.js

Next.js 15 (App Router) + TypeScript + Framer Motion + next-themes.
No Tailwind: the design system lives in `app/globals.css` as CSS custom
properties, so the light/dark palettes are two token blocks rather than
hundreds of utility classes.

## Run it

```bash
npm install
npm run dev
```

## Where things are

| Path | What it holds |
|---|---|
| `app/globals.css` | The whole design system. Tokens at the top: radii, an 8px spacing scale, and the light + `[data-theme="dark"]` palettes. |
| `lib/site.ts` | Liz's address, phone, WhatsApp number, hours, Google rating, reviews and map query. Change salon details here, not in components. |
| `lib/treatments.ts` | Liz's service groups and quote rows. |
| `lib/motion.ts` | Framer Motion variants — shared easing and stagger timing. |
| `components/` | One component per section. |
| `public/logo.png` | Liz's wordmark, used as a **CSS mask** so it recolours per theme. |
| `public/images/` | Liz salon imagery used by the hero, editorial, gallery and appointment sections. |

## Booking

Every booking control uses `components/BookButton.tsx` and opens
`components/BookingModal.tsx`. The modal collects the requested service,
date, time and contact details, then prepares a WhatsApp message to Liz.
No appointment is treated as confirmed until Liz replies.

## Theming

`next-themes` is configured with `attribute="data-theme"`, which matches the
`[data-theme="dark"]` block in the CSS. It injects its own blocking script,
so dark mode does not flash the wrong colour scheme on load.

## Notes

- Ambient CSS animations stay in CSS; Framer Motion handles the intro sequence
  and scroll reveals.
- `prefers-reduced-motion` is respected throughout.
- Google Maps facts used in the site include Liz's address, phone number,
  opening hours, 5.0 rating and 172 public reviews.

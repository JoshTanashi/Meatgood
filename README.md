# Meat Good website

Fast, mobile-first site for Meat Good (Freezeland Foods): Ga-Rankuwa Cash N Carry and Cosmo City.
React + Vite + React Router, prerendered to static HTML per route, deployed on Vercel.

```bash
npm install
npm run dev          # local dev server
npm run build        # client build + server render of every route into dist/
npm run serve        # serve dist/ like Vercel does (clean URLs, real 404, brotli)
npm run images       # rebuild WebP sets in public/images from the photos in assets/
npm run film         # rebuild the brand-film videos and stills in public/film from assets/film (needs ffmpeg)
```

## How it's put together

| Where | What |
| --- | --- |
| `src/data/*.json` | All content: products, brands, collections, recipes, departments, factory steps, values, stores, site settings |
| `src/pages/` | One file per route (see the table in the handover) |
| `src/components/` | Header (logo brand dropdown + mobile drawer), footer, WhatsApp button, cards, forms |
| `src/styles/main.css` | Tokens, brand themes, arched frames, stamps, price tags, receipts. Plain CSS, no UI kit |
| `src/components/home/` | Homepage pieces: `FilmStage` (stop-and-go brand film), `Spacer` (cheese, juice, sauce edges), `Grill` (footer grill) |
| `scripts/prerender.mjs` | Renders each route to `dist/<route>.html` with its own title, description, Open Graph tags and schema.org JSON-LD; writes `sitemap.xml`, `robots.txt`, `404.html` |
| `supabase/migrations/001_cms.sql` | Tables, security rules and storage bucket for the staff admin |

**Theming.** `data-brand` sits on `<html>` (not `<body>`), so a small inline script can apply the visitor's last brand before first paint with no colour flash. Brand and product pages carry their own brand. Colours wash over 0.8s.

**Look and motion.** Warm cream paper with light grain, no full-width colour bands. Photos and scenes sit in arched windows with round stamps; collections are price tags, stores are receipts, and Fraunces italic is the accent type. Motion is deliberately minimal: no entrance or page animations, only short hover lifts, the brand colour change and drawer/popover fades. `prefers-reduced-motion` turns those off too.

**Homepage (HOMEPAGE.md, v3).** The homepage is in a cinematic style of its own: a dark full-screen hero with the nav floating over it, a proof strip, then the **brand film**. The film is stop-and-go, not scroll-scrubbed. A sticky native video of the meal being built (toast, polony and Russian, cheese, sauce, top toast, splash) sits pinned in place, on the right on desktop and at the top on phones, with no spin and no travel. When a brand's section reaches mid-screen, the video plays that brand's part at normal speed and then holds on the finished layer. Scrolling back jumps straight to that brand's finished frame. The colour field behind the meal changes per brand, and each brand's text scrolls past on the left. Juiceland is not in the film.
- Brand parts (seconds): Meat Good 0-5, Mr Cheeze 5-10, Master Sauce 10-15, finale 15-28. Keyframes are forced at each boundary so seeks are instant.
- Phones get a 540px video (about 1 MB). Desktop gets 960px (about 3.5 MB). MP4 (H.264) is used, with WebM (VP9) as a fallback.
- The video loads only after the page has loaded, once the film is within a screen.
- With Save-Data on, still images are swapped in instead of the video.
- With reduced motion on, each brand jumps to its finished frame with no playback.

After the film come the client's spacers (cheese drip, juice wave, sauce splash), the three audience cards, the recipe collage and the red "Come Hungry" close. A burn gradient then leads into the grill footer, where the meats drop onto the grate as you scroll.
The film sources are archived in `assets/film/` (see `SOURCE.md`). They are AI-generated stand-ins and need client sign-off or a reshoot before launch.

**First visit.** The "What would you like today?" chooser opens over the home page, which still paints at once and stays visible to search engines. `/welcome` is also a page of its own ("Start again" in the logo menu).

**No prices.** Products have a `price: null` slot. If the client picks online ordering (Option B), add price, stock, a cart and PayFast checkout on top of the bulk order builder.

## Environment variables (Vercel → Settings → Environment Variables)

See `.env.example`. Without them the site still works: flyer and hours show honest "to confirm" placeholders, and forms show "not switched on yet".

| Variable | Used for |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Weekly flyer, store hours and WhatsApp number, edited by staff at `/admin` |
| `VITE_FORMSPREE_ENDPOINT` | Contact, franchise and specials opt-in forms (one Formspree form; each message says which form it came from) |

## Staff admin (Supabase, free tier)

1. Create a Supabase project. In **SQL editor**, run `supabase/migrations/001_cms.sql`.
2. **Authentication → Providers → Email**: turn off "Allow new users to sign up".
3. **Authentication → Users → Add user**: one email and password per staff member.
4. Put the project URL and anon key in Vercel, then redeploy.
5. Staff go to `/admin` on their phone and sign in. From there they can:
   - **upload the weekly flyer** (a phone photo is fine; it's shrunk to WebP before upload), pick the store and set **valid until**. After that date the specials page labels the flyer "Ended".
   - **edit opening hours** per store. Hours show on the store cards on Home and Stores straight away.
   - **set the WhatsApp number.** Every WhatsApp button uses it. Until it's set, the buttons open WhatsApp with the message filled in and let the person pick the contact.

## Deploy

Import the repo in Vercel. `vercel.json` sets the build, clean URLs and cache headers. Point `www.meatgood.co.za` at it.

## Checked before handover

- Every route at 360px and 1440px: no horizontal scroll, no console errors, prerendered HTML hydrates cleanly.
- Brand switching from the logo dropdown and the welcome chooser re-themes the whole site.
- The bulk order survives a reload and opens `wa.me` with the order filled in.
- Reduced motion: no running animations.
- Lighthouse mobile (local, brotli like Vercel): performance 96–98, accessibility, best practices and SEO 100.
- JS + CSS on first load: about 107 KB compressed (budget 300 KB). The admin and Supabase load only on `/admin`.

## Before launch (client)

See `PHOTOS-NEEDED.md` for photos. Still open from the handover: store name (Savemor?), hours (enter in `/admin`), WhatsApp number (enter in `/admin`), which email to publish, logo files and exact brand hexes (the four accents in `src/styles/main.css` and `src/data/brands.json` are placeholders), prices yes or no, Bonsella, Pensioner Wednesdays and stokvel details, the Cosmo City Xpress offering, and certifications for Food safety.

Also confirm with the client:

- The packaging says **"Master Sauces"**, but the handover says "Master Sauce". The site uses the handover spelling.
- The repo has a **"Master Spread"** tub photo (`assets/WhatsApp 5.jpeg`). It isn't in the catalogue. Should it be added?

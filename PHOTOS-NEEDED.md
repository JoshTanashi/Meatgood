# Photos needed

Until real photos arrive, every slot below shows a drawn SVG illustration. The illustrations load instantly and stay on as the fallback.
To add a photo: put the original in `assets/`, add a line to `scripts/images.mjs`, run `npm run images`, then set `image` on the product in `src/data/products.json` (or `hero`/`card` on the brand in `brands.json`).

## Already in use (from the repo)

| Photo | Used for |
| --- | --- |
| `logomeatgood.png` | Header, footer, welcome, favicon, share image |
| `WhatsApp 3.jpeg`: Mr Cheeze slices 24 pack | Processed Cheddar Slices packshot, Mr Cheeze brand hero |
| `WhatsApp 4.jpeg`: Mr Cheeze cheddar cheese spread | Cheese Spread packshot |
| `BCO….png`: Mr Cheeze neon sign | Mr Cheeze brand card on Home |
| `WhatsApp sauce.jpeg`: Master Sauces BBQ, chilli, pink | Master Sauce brand hero and card |
| `bonsella_card-1024x180.png` | Bonsella card on Specials |

Processed but not shown yet: `WhatsApp 1.jpeg` (Master Sauces banner) and `WhatsApp 2.jpeg` (5L sauce bottles). Their labels are too small to match each one to a product. Use them once the client confirms which sauces they show.
Not used: `WhatsApp 5.jpeg` (Master Spread is not in the catalogue), and the three stock photos (macaroni, olive pizza, tomato soup), which are off-brand.

## AI stand-ins (Higgsfield, December 2026)

These are generated food photos with no labels, packaging, people or real places. Sources are in `assets/ai/`. Replace any of them with a real photo of the same name and run `npm run images`.

| Image | Used for |
| --- | --- |
| `hero-board` | Homepage hero (desktop) |
| `hero-mobile` | Homepage hero (phones, portrait) |
| `pick-meat`, `pick-cheese`, `pick-sauce` | Brand cards on the welcome picker (Juiceland is not offered there) |
| `meat-good-russians` | Meat Good brand hero |
| `smokehouse`, `polony-slicing` | "From our factory" collage on Home |
| `card-home`, `card-takeaway`, `card-events` | The three audience cards on Home |
| `recipe-kota`, `recipe-braai-burgers`, `recipe-vienna-toastie`, `recipe-pap-russians` | Recipe pages and recipe list |
| `platter` | Our story hero |
| `takeaway` | Take Away hero |

The smokehouse shot is illustrative only. Swap it for a real factory photo before launch.

## Still needed

**Products: packshots on a plain background, square or 4:3, at least 1200px**
- Meat Good: Smoked Russians, Smoked Viennas, French Polony, Garlic Polony, Chicken Polony, Liver Polony, Russian Polony, Mongola, Burger Loaf, Ham, Wors
- Mr Cheeze: Processed Cheddar Single Pack
- Juiceland: Mango, Mango Orange, Guava and Tropical 5L
- Master Sauce: Dip Some More, Burger Sauce, Extra Hot Chilli, Mayo, BBQ, Pink, Tomato, Sweet Chilli, White Vinegar, Master Pan Oil 20L

**Brand heroes (5:4):** Meat Good (Russians coming out of the smoker) and Juiceland (5L bottles).

**Hero video:** a 6s muted loop (polony being sliced, Russians out of the smoker), at most 1.5 MB, MP4 + WebM, plus a poster JPG. Set `heroVideo` in `src/data/site.json` to `{ "poster", "mp4", "webm", "alt" }`. It only autoplays on Wi-Fi or a fast connection without Data Saver; everyone else gets the poster and a play button.

**Stores:** shopfronts for Ga-Rankuwa and Cosmo City.
**In store:** butchery, bakery, groceries, fruit and veg, liquor store, take away counter.
**Factory:** one photo per step (8). The 2018 site has photo sets for these; see the research portfolio asset list.
**Our story:** the family, the founding year, an old store photo if one exists.

**Brand film (homepage):** the current film in `assets/film/` is AI-generated (Higgsfield) and stands in for real product. Before launch, the client should either sign it off or book a reshoot. A reshoot needs a square 1:1 locked-off shot on a black backdrop, with the same build order: toast, polony and Russian, cheese, sauce, top toast, splash. Drop the clips into `assets/film/clips/` and run `npm run film`.

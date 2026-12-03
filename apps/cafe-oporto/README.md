# Café O’Porto: website concept

A concept website for Café O’Porto, 62A Golborne Road, London W10 5PS, made by Diluted Stories.
It is served at <https://dilutedstories.com/projects/cafe-oporto/> and marked as a concept on every
page. The café's current official site is <https://www.xn--cafoporto-d4a.com/home> (caféoporto.com).

## Commands

Run these from this folder:

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run check && npm run build
```

## Where to change things

| To change | Edit |
| --- | --- |
| Address, phone, email, social links, opening hours | `src/data/site.ts` |
| Anything on the menu, including prices and deals | `src/data/menu.ts` |
| Page wording | `src/pages/` |
| Colours, type and layout | `src/styles/global.css` |
| Photos | `src/assets/photos/` |
| Logo (vector, traced from their boat artwork and poster lettering) | `public/brand/` |
| Painted drawings (dishes, drinks, boat on the Douro) | `src/components/art/ink/` |
| The chalk sign | `src/assets/sign/`, `src/components/art/ink/Sign.astro` |
| The clickable pastel de nata and its wording | `src/components/art/NataDiagram.astro` |
| Coffee cups, jacket potato and street map drawings | `src/components/art/` |
| The painted texture used on drawings | `src/components/PaintDefs.astro` |
| Handwritten notes with arrows | `src/components/Note.astro`, `src/lib/arrow.ts` |
| The tile border between sections | `src/assets/tiles/border.svg` |
| The moving tile panel | `src/components/LivingMural.astro`, `src/scripts/mural.ts`, `src/assets/mural/` |

## Design rules

- Colours come from the café's own tile panel (wine, terracotta, ochre, sage, sail cream, wood),
  with the navy of the logo. They are set at the top of `src/styles/global.css`.
- Drawings are painted in those colours with a brown line, on a patch of glazed tiles with a wooden
  edge. The only movement is gentle: steam, the boat and the river. Nothing draws itself in.
- Handwriting (Caveat) is only for notes with arrows and the map. Everything else is Fraunces and
  Figtree. The words on the chalk sign are the café's own lettering, not a font.
- Each page gives the address and opening hours once. They are in the footer, except on the Visit
  page, which gives them in full and has a short footer.

## What's on the site

- **Home:** the counter, today's deals with a painting each (the one being served is marked), a
  pastel de nata taken apart into five parts you can choose, with a short history, dishes from the
  menu, the tile panel brought to life and the café's chalk sign.
- **Menu:** the full menu as real text, searchable and readable on a phone, in place of one picture.
  Includes a coffee guide, a jacket potato builder and a print button.
- **Our café:** their story and a painting of a rabelo sailing from the vineyards to Porto.
- **Visit:** address, hours, a painted sketch map, directions, phone, email and socials.

The "open now" line and marked deal use London time and the hours in `site.ts`. They do not
know about bank holidays.

## Where the facts and pictures came from

- Words, hours, contact details and menu: caféoporto.com, December 2026.
- Logo and photos: downloaded from caféoporto.com. The counter photo, the photo of the tile panel
  and the menu poster were supplied directly for this project.
- All the dish, drink, map and river drawings were painted for this site as SVG, and the tile border
  is redrawn from their panel.
- The chalk sign's lettering, laurel and cup are traced from the photo of the café's pavement sign on
  caféoporto.com, with the perspective straightened. A sliver at the top of the "W" and two faint
  spots by the cup were filled in. The wooden stand is drawn.
- The moving panel is the supplied photo. `backdrop.jpg` is that photo with the boat and one gull
  painted out, and `mask.png` marks the boat (red), river (green) and gull (blue). The panel is signed
  "Da Corte".
- Pastel de nata history: the widely told account (Jerónimos Monastery, Belém; recipe passed to a
  nearby sugar refinery after 1834; Fábrica de Pastéis de Belém opened 1837), as given by
  [Wikipedia](https://en.wikipedia.org/wiki/Pastel_de_nata) and the
  [Irish Times](https://www.irishtimes.com/life-and-style/food-and-drink/who-invented-the-portuguese-custard-tart-1.3561637).
  The egg-white starching explanation is tradition, and the page words it that way.
- Food hygiene rating of 5, inspected 17 March 2025: the Food Standards Agency's ratings service.
- "we prefer Oporto's crisp layers of pastry": Time Out London's listing, dated 2013.

## Compared with other local cafés

Looked at in December 2026: the websites of Santa Nata, Lowry & Baker, Golborne Deli and Flying Horse
Coffee. Santa Nata leads with its story and ordering; Lowry & Baker with a short menu and hours;
Golborne Deli and Flying Horse Coffee with online shops. This site keeps to what a small café needs:
menu, hours, how to get there and what it is like inside. No online ordering or table booking.

## Left out on purpose

The current home page shows three five-star quotes ("Emma R.", "James L.", "Sophie T.") and a 4.7
Google score. They are not repeated here: we could not trace them, and publishing reviews that are not
real is unlawful in the UK. Add genuine ones, with permission, if the owners can show their source.

## To confirm with the owners before launch

1. They are happy for the logo and photos to be used, and the two staff in the counter photo agree.
   Whoever took the photo of the tile panel, and ideally the artist who signed it, are happy for it to
   be shown moving.
2. Every price, the deal times, and whether the Turkish sandwich and jacket potato deals include a
   medium coffee or a soft drink (the poster says both). The jacket potato deal at £7.50 is also the
   price of a potato with one filling and four toppings.
3. The allergen list. Their poster leaves out fish and soya although the menu has tuna, salmon and
   soya milk; those two were added here. They should check all 14 allergens listed in UK law.
4. The coffee and pastel de nata drawings and descriptions match what they serve. The page does not
   claim the tarts are baked on the premises.
5. The "no WiFi" sign still reflects the café.
6. Opening hours, including bank holidays.

## Going live on their own domain

1. In `astro.config.mjs`, set `site` to their domain and remove `base`.
2. In `src/data/site.ts`, set `concept: false` (removes the concept bar and the "Demo by Diluted
   Stories" footer line, allows search engines and adds the business details search engines read).
3. Redirect the old addresses: `/home` to `/`, `/about-cafe-oporto` to `/our-cafe/`,
   `/contact-us` to `/visit/`. `/menu` stays as it is.

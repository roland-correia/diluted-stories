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
| Drawings made for this site (custard tart, coffee cups, jacket potato, street map) | `src/components/art/` |
| Drawings from their menu poster | `src/assets/art/` |

## The look

The design follows the café's own printed menu poster: navy on cream with copper, the script name,
condensed headings between leaf sprigs, notched frames, dotted price leaders, the navy ribbon and the
flowering corners. The corners and sprigs are redrawn as vectors (`src/components/Corners.astro`,
`Sprig.astro`). The notched frames are in `src/styles/global.css`.

## What's on the site

- **Home:** the name and counter in a poster frame, the three offers (the one being served is
  highlighted), serving times, coffee, pastries and cakes, the pastel de nata, dishes from the menu, the
  seating area, a photo gallery, the pavement sign and how to visit.
- **Menu:** the printed menu as real text in the same layout and order, searchable and readable on a
  phone. Includes a jacket potato builder, a coffee guide and a print button (two pages).
- **Our café:** their story, the tile mural, a few words from the menu and the dining room.
- **Visit:** hours, a sketch map, directions, phone, email, socials and common questions.

The "open now" line and highlighted offer use London time and the hours in `site.ts`. They do not
know about bank holidays.

## Where the facts and pictures came from

- Words, hours, contact details and menu: caféoporto.com, December 2026. Headline phrases on the home
  page ("More than just a café", "A local café you can rely on", the three counter cards) are from
  graphics on that site.
- Photos: eighteen downloaded from caféoporto.com. Two further photos (the counter and the seating
  area) and the menu poster were supplied directly for this project.
- Logo: traced from the café's boat artwork; the name is traced from the title on the menu poster,
  with an accent added to "Café". Files are in `public/brand/`.
- The food and drink drawings are cut from that poster, in `src/assets/art/`.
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

1. They are happy for the redrawn logo, photos and poster drawings to be used, and the people who can
   be recognised in the counter photos agree.
   Also which phone number is right: the contact page says 020 8968 8839 (used here), the header
   picture on the current site says 020 8968 2420.
2. Every price, the deal times, and whether the Turkish sandwich and jacket potato deals include a
   medium coffee or a soft drink (the poster says both). The jacket potato deal at £7.50 is also the
   price of a potato with one filling and four toppings.
3. The allergen list. Their poster leaves out fish and soya although the menu has tuna, salmon and
   soya milk; those two were added here. They should check all 14 allergens listed in UK law.
4. The coffee drawings and descriptions match how they make each drink.
5. The "no WiFi" sign still reflects the café.
6. Opening hours, including bank holidays.

## Going live on their own domain

1. In `astro.config.mjs`, set `site` to their domain and remove `base`.
2. In `src/data/site.ts`, set `concept: false` (removes the concept bar, allows search engines and
   adds the business details search engines read).
3. Redirect the old addresses: `/home` to `/`, `/about-cafe-oporto` to `/our-cafe/`,
   `/contact-us` to `/visit/`. `/menu` stays as it is.

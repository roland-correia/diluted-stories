# ALG Contractors: website redesign

A redesign of [alg-contractors.co.uk](https://alg-contractors.co.uk/), served at
`dilutedstories.com/projects/alg-contractors/`. Built with [Astro](https://astro.build).

It is a **concept** until ALG approves it: every page shows a notice saying so and asks search engines
not to index it.

## Run it

```bash
npm install     # once
npm run dev     # http://localhost:4321/projects/alg-contractors/
npm run check   # type check
npm run build   # builds into dist/
```

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, address, hours, founder | `src/data/site.ts` |
| Roofing services, interior/exterior list, process steps | `src/data/services.ts` |
| Photos and their captions | `src/data/photos.ts` and `src/assets/photos/` |
| Page wording | `src/pages/` |
| Colours, type, layout | `src/styles/global.css` |
| Menu | `src/data/site.ts` (`nav`) |
| Which logo the site uses | `logo` in `src/data/site.ts`: `roofline`, `hexagon` or `frame` |
| Logo option wording | `src/data/logos.ts` |

Pages: Home, Services (and one page per roofing system), Work, About, Contact, 404, and Logo options
(`/brand/`, the client presentation of the redesigned logo).

The contact form sends nothing itself and stores nothing: it opens WhatsApp or the visitor's email app
with the message filled in. The site sets no cookies and loads nothing from other companies.

## Logo options

Three directions, with the recommended one (A, Roofline) currently applied to the demo:

| Option | Folder in `public/brand/` |
| --- | --- |
| A: Roofline | `roofline/` |
| B: Hexagon, rebuilt | `hexagon/` |
| C: Open doorway | `frame/` |

Each folder holds stacked and horizontal logos (colour, reversed, black, white) as SVG, icons, and PNG
copies. The lettering is converted to shapes, so no font is needed. Colours: coral `#f25743`, deep coral
`#bd3522`, navy `#1e1e2a`.

## Where the content came from

All business facts, the three project photos and the old logo (`src/assets/logo-white.png`) come from the current ALG website
(captured December 2026). Its testimonials, team list, project counts, awards and a Florence office are
unfinished theme demo content and were **not** carried over.

## To confirm with ALG before launch

1. **Permission** to use their name, logo and photos, including publishing this concept.
2. **Opening hours.** Their site shows three versions: Mon-Sat 9:00-19:30 (header), Mon-Fri 9:00-19:30 and
   Sat 10:00-16:00 (contact page, used here), Mon-Fri 9:00-18:00 (footer).
3. **Experience.** "More than four decades" (used here) versus "serving the greater London area since 2004".
4. **Phone numbers.** Reception 07575 767566 and emergency 07828 810186, both from their chat widget.
5. **Address.** Their footer adds "Flat 120, Trellick Tower"; only 5 Golborne Road, W10 5PZ is shown here.
6. **Claims left out** until confirmed: fully insured, accredited, guaranteed, trained workers.
7. **Roofing descriptions** in `src/data/services.ts` are general explanations of each roofing type written
   for the redesign; their own service pages hold only filler text.
8. **Photos**: confirm they show ALG's own work, and send more (especially roofing, before and after).
9. **Real testimonials**, if they have them.
10. **Logo**: which option, the exact wording under it, and a trade mark search before anything is printed.

## Going live on their domain

1. In `astro.config.mjs` set `site: 'https://alg-contractors.co.uk'` and remove `base`.
2. In `src/data/site.ts` set `concept: false` (removes the notice, allows search indexing and adds
   business details for search engines).
3. Set `logo` to the chosen option, then delete `src/pages/brand.astro`, `src/data/logos.ts`,
   `src/assets/logo-white.png`, the unused folders in `public/brand/` and the "Logo options" link in
   `src/components/ConceptBar.astro` (and move the `LogoName` type into `src/data/site.ts`).
4. Redirect old addresses that matter (`/about-us/`, `/our-services/`, `/contact-02/`, `/booking-form/`,
   `/services/<name>/`).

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
| Roof diagrams and the comparison table | `layers` and `guide` in `src/data/services.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Cost factors and approvals guidance | `src/data/planning.ts` |
| Illustrations (house, map, chimney, terrace, small drawings) | `src/components/art/` |
| Logo files | `public/brand/` |

Pages: Home, Services (with a comparison table, and one page per roofing system with its own diagram),
Work, Planning (cost factors, project planner, approvals, questions), About, Contact, 404, and New logo
(`/brand/`, a presentation page for ALG).

The contact form and the project planner send nothing themselves and store nothing: they open WhatsApp
or the visitor's email app with the message filled in. The site sets no cookies and loads nothing from
other companies. All artwork is drawn for this site as SVG.

## Logo

"Roofline": the A is a gable roof with a window. `public/brand/` holds stacked and horizontal logos
(colour, reversed, black, white) as SVG, icons, and PNG copies. The lettering is converted to shapes, so
no font is needed. Colours: coral `#f25743`, deep coral `#bd3522`, navy `#1e1e2a`.

## Benchmark

In December 2026 the design was compared with other London firms' websites (Plus Rooms, Good Design &
Build, Hampstead Renovations, MET-TEC Roofing, EMC Roofing). Taken from the comparison, with our own
wording and artwork: a service diagram, a page per roofing system showing its build-up, a comparison
table, a cost and approvals guide with a planner, an area section, questions and answers, and a request
form on the home page. Those firms also show reviews, accreditations, insurance cover, warranties and
named case studies. ALG's pages do not substantiate any of these, so none are claimed.

## Where the content came from

All business facts, the three project photos and the old logo (`src/assets/logo-white.png`) come from the current ALG website
(captured December 2026). Its testimonials, team list, project counts, awards and a Florence office are
unfinished theme demo content and were **not** carried over.

## Confirmed by ALG (December 2026)

- Logo: Roofline.
- Working hours: 8:00am to 7:00pm.
- Experience: "more than four decades" (not "since 2004").

## To confirm with ALG before launch

1. **Permission** to use their name and photos, including publishing this concept.
2. **Working days.** Shown as Monday to Saturday, following the header of their old site.
3. **Phone numbers.** Reception 07575 767566 and emergency 07828 810186, both from their chat widget.
4. **Address.** Their footer adds "Flat 120, Trellick Tower"; only 5 Golborne Road, W10 5PZ is shown here.
5. **Claims left out** until confirmed: fully insured, accredited, guaranteed, trained workers.
6. **Roofing text and diagrams** (`src/data/services.ts`, `src/components/art/`) are general explanations
   written and drawn for the redesign. Check the layers match how ALG builds roofs.
7. **Planning and approvals guidance** (`src/data/planning.ts`, `src/data/faqs.ts`) is general UK
   guidance; ALG should be happy to stand behind it.
8. **Photos**: confirm they show ALG's own work, and send more (especially roofing, before and after).
9. **Real testimonials, accreditations and insurance details**, if they have them.

## Going live on their domain

1. In `astro.config.mjs` set `site: 'https://alg-contractors.co.uk'` and remove `base`.
2. In `src/data/site.ts` set `concept: false` (removes the notice, allows search indexing and adds
   business details for search engines).
3. Delete `src/pages/brand.astro`, `src/assets/logo-white.png` and the "New logo" link in
   `src/components/ConceptBar.astro`.
4. Redirect old addresses that matter (`/about-us/`, `/our-services/`, `/contact-02/`, `/booking-form/`,
   `/services/<name>/`).

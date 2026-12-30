# DROPS Waterproofing Solution — website

Business website for DROPS Waterproofing Solution (Horus Enterprise), Surat.
Built with Next.js 16 (App Router, TypeScript), Tailwind CSS v4 and lucide-react icons.

## Run it

```bash
cd drops-website
npm install          # first time only
npm run dev          # development server → http://localhost:3000
```

Production build:

```bash
npm run build
npm start            # serves the production build on http://localhost:3000
```

Checks: `npm run lint` and `npx tsc --noEmit`.

Environment variables are optional — copy `.env.example` to `.env.local` to change the
site URL, WhatsApp number or add a Google Maps embed. None of them are secrets.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, quick inspection form, 6 services, common problems, 5-step process, recent projects, CTA |
| `/services` | All six services as alternating image/text rows |
| `/services/[slug]` | One template for all six services: system steps, benefits, estimate calculator, FAQs |
| `/projects` | Before/after gallery with working filters |
| `/process` | The 5-step process in detail |
| `/about` | Company story, metrics, process |
| `/contact` | Inspection booking form, contact card, map link, WhatsApp/Call |
| `/privacy`, `/terms` | Basic notices (review before launch) |

Also: `sitemap.xml`, `robots.txt`, a 404 page, an error page, LocalBusiness structured data,
and a fixed WhatsApp/Call bar on phones.

## Where to edit content

Everything visitors read lives in `src/data/`:

- `site.ts`: phone, email, address, WhatsApp number, metrics (each can be hidden with `show: false`), hero text, navigation, form options
- `services.ts`: the six services, their steps, benefits, FAQs and calculator settings
- `projects.ts`: project records and filter categories
- `process.ts`: the 5 steps

Design tokens (colours, radii, shadows, font) are in `src/app/globals.css` under `@theme`.

## How the forms work (no backend yet)

There is no server or database. When a visitor submits a form, the site builds a
prefilled WhatsApp message to the business number and opens WhatsApp. The visitor
then presses **Send**. An email option is also offered.

- **Photos cannot be attached automatically.** Visitors are told to attach them in the WhatsApp chat.
- Every form calls `submitEnquiry()` in `src/lib/enquiry.ts`. To add a real backend later
  (email service, CRM, database), change that one function to POST to an API route.

## Images to replace

The current photos and logo were extracted from the design PDF. They are **representative
images only, not DROPS work**, and are 800×600 (fine for cards, a bit soft for the large hero).
Replace each file in `public/images/` with a real photo **using the same filename**:

| File | Used for |
| --- | --- |
| `hero-terrace-waterproofing.jpg` | Home hero (ideally ≥ 1600 px wide) |
| `service-injection-grouting.jpg` | Injection grouting card & page |
| `service-terrace-waterproofing.jpg` | Terrace card & page |
| `service-basement-waterproofing.jpg` | Basement card & page |
| `service-water-tank-coating.jpg` | Water tank card & page |
| `service-pu-epoxy-coatings.jpg` | Epoxy coatings card & page |
| `service-all-waterproofing.jpg` | "All types" card & page |
| `problems-wall-crack.jpg` | "Seeing these signs" section |
| `about-team-at-work.jpg` | About page |
| `project-recent-terrace-tower.jpg`, `project-recent-warehouse-epoxy.jpg`, `project-recent-potable-tanks.jpg` | Home "Recent projects" |
| `project-terrace-before.jpg` / `-after.jpg` | Projects: Vesu G+4 terrace |
| `project-basement-before.jpg` / `-after.jpg` | Projects: Adajan basement |
| `project-podium-before.jpg` / `-after.jpg` | Projects: Pal podium |
| `project-tanks-before.jpg` / `-after.jpg` | Projects: Dindoli tanks |
| `logo-mark.png`, `logo-full.png` | Header/footer logo and contact card (a transparent PNG or SVG would look sharper) |
| `src/app/icon.png`, `src/app/apple-icon.png` | Browser tab / home-screen icon |

Once real photos are in, set `sampleImages: false` in `src/data/projects.ts`. This removes
the "representative images" notes.

## Verify before publishing

- [ ] Metrics: 500+ sites, 10 yr warranty, 24 h site visit (`src/data/site.ts`)
- [ ] Warranty footnote wording and "Up to 10 years*" on the terrace page
- [ ] WhatsApp number (currently the same as the phone: 919726551165)
- [ ] Project details: Vesu 6,200 / 8,500 sq ft, Sachin GIDC 22,000 sq ft, Adajan, Pal, Dindoli 6 tanks
- [ ] System steps, benefits and FAQs for every service except terrace. These are placeholders
      marked `REVIEW` in `services.ts`, and the site labels them "Typical steps".
- [ ] "Products from leading brands" claim on the services page
- [ ] Privacy and Terms text
- [ ] Indicative rates: leave `ratePerSqFt: null` unless you want a price shown. The calculator then says "Rate shared after site inspection".
- [ ] Footer year is fixed at 2026 in `src/components/layout/Footer.tsx`

## Known limitations

- Form delivery depends on the visitor pressing Send in WhatsApp or their email app.
- The map is an address card with an "Open in Google Maps" link. For an embedded map, set `NEXT_PUBLIC_MAP_EMBED_URL`.
- Unknown `/services/...` URLs return a real 404 through `src/proxy.ts`.

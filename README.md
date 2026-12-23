# Guru Motors & Tyres — redesign concept

Next.js 16 App Router concept site for Guru Motors & Tyres. The first pass establishes the page structure, visual system, responsive layouts, animation, and a service enquiry flow. See [SITE_RESEARCH.md](SITE_RESEARCH.md) for the source website audit.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` and `npm run start`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/services` | Services overview and full catalogue |
| `/about` | About and location |
| `/appointments` | Appointment enquiry form and contact options |
| `/shop` | Service catalogue |
| `/shop/p/[slug]` | Individual service detail |
| `/cart` | Saved service request |

Legacy `/home` and `/services-content` URLs redirect to the new equivalents. The old six `Product Name` URLs redirect to the service catalogue because the source site contains no real product information for them.

## Current demo behaviour

- The service catalogue is based on services named in the existing site text and promotional image. Individual scope, availability and prices still need confirmation from the business.
- Visitors can add services to a local request list. It persists in browser storage. “Prepare email” opens the visitor’s mail app with the selected services; no request is sent by the website itself.
- The appointment form also prepares an email. It does not create a confirmed booking or send data to a server. A real booking integration needs the client’s approved scheduler/account and service list.
- The car and mechanic photographs are generated concept images, not photographs of this business. The homepage now uses two brighter workshop scenes with a manual circular reveal; the red car and service photos are in `public/images/hero-daylight-*.webp`. Replace concept photography with approved client imagery before launch. The engine illustration was sourced from the current website. The vector logo and its variants are in `public/brand/`.
- The present site shows contradictory prices and placeholder products, so this concept does not present those as purchasable offers. Do not publish until the client confirms content, imagery, policies and contact details.

## Stack

Next.js, React, TypeScript, Motion for scroll transitions, Lucide icons, local Barlow Condensed and DM Sans font packages, and plain CSS. There is no backend or commerce integration in this concept.

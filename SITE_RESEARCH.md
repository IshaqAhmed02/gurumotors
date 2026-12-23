# Guru Motors & Tyres — current website and business content inventory

**Research date:** 22 December 2026 (Australia-facing site; research performed from the live public website)  
**Website:** https://www.gurumotorsandtyres.com.au/  
**Purpose:** Preserve what the present website says and does before planning a replacement. This is an inventory, not approved copy or a redesign proposal.

## 1. Scope and reliability

I inspected every URL in the site's [XML sitemap](https://www.gurumotorsandtyres.com.au/sitemap.xml): five main pages and seven shop product pages. I also inspected the root homepage, the linked cart page, the booking embed on the appointments page, and the images that contain business claims. The root URL and `/home` show the same homepage and point to the root as the canonical address. The booking widget and forms are third-party/dynamic features; their displayed configuration was inspected, but no enquiry, booking, cart order, or payment was submitted.

The site contains obvious placeholders. Consequently, **“shown on website” does not mean “confirmed by the business.”** Prices, services, credentials, booking availability, and offers need owner confirmation before being reused.

## 2. Shop identity and contact details shown on the site

| Item | Current site content | Source / note |
| --- | --- | --- |
| Trading name | **GURU MOTORS & TYRES** | Header, footer, logo throughout the site |
| Tagline | “Quality Service. Fair Price. Every Time.” | Footer throughout the site |
| Phone | **0422 941 204** | Footer; displayed as text, without a `tel:` link |
| Email | **admin@gurumotorsandtyres.com.au** | Footer; `mailto:` link uses this address, although visible line wrapping separates `.au` |
| Street address | **Unit-7/13 Bonview Cct, Truganina Vic 3029** | Footer; preserve exact wording until owner verifies preferred postal format |
| Location context | Truganina, Victoria, Australia | Derived directly from the address; the site's language is `en-AU` and store currency is AUD |
| Logo wording | “GURU MOTORS & TYRES” and “Sales • Servicing • Repairs” | Text embedded in the [logo image](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/3009427d-9c19-4d13-85e9-d1318af9d482/GURU+LOGO+2.jpeg) |

**Not supplied on the inspected pages:** opening hours, public holiday hours, an ABN, owner or staff names, mechanic licence/accreditation details, tyre brands, specific service area, warranty terms, customer reviews, social profiles, a map/directions link, phone contact form field, or a standalone contact page. These are content gaps, not evidence that the business lacks them.

## 3. Site structure and navigation

| Page / route | Purpose and major content |
| --- | --- |
| [Home](https://www.gurumotorsandtyres.com.au/) (also [/home](https://www.gurumotorsandtyres.com.au/home)) | Service highlights and appointment prompt |
| [Services](https://www.gurumotorsandtyres.com.au/services-content) | Three priced service packages, positioning copy, enquiry form |
| [About](https://www.gurumotorsandtyres.com.au/about) | Business positioning and enquiry form |
| [Appointments](https://www.gurumotorsandtyres.com.au/appointments) | Appointment copy and embedded Acuity scheduler |
| [Shop](https://www.gurumotorsandtyres.com.au/shop) | Seven product cards and filters |
| [Cart](https://www.gurumotorsandtyres.com.au/cart) | Squarespace commerce cart, rendered dynamically; empty cart is shown as zero in the header |
| Seven `/shop/p/...` pages | One “General Car Service” offer and six generic placeholder products; listed individually in section 5 |

The global header links to **Shop, Services, About, Cart, and Book now**. “Book now” goes to `/appointments`. Each of the three home service cards uses **Schedule**, but those links go to `/services-content` rather than directly to booking. The footer repeats the shop name, tagline, phone, email, and address. There is no visible navigation link labelled “Contact.”

## 4. Main page content

### Home

The [homepage](https://www.gurumotorsandtyres.com.au/) leads with **“Professional Automotive Services”** and three service cards:

1. **Comprehensive Vehicle Inspection** — describes a 50-point evaluation of safety systems, powertrain components, and electronic controls.
2. **Engine Diagnostics** — describes precision adjustments to improve tyre wear, steering response, and fuel economy. This reads more like wheel alignment copy.
3. **Wheel Alignment** — describes scan-tool fault-code analysis and corrective recommendations. This reads more like engine diagnostics copy.

It closes with **“Schedule a Service Appointment”** and says customers can choose a convenient time, outline service needs, and receive confirmation from a coordinator. The page uses the [car-service promotional graphic](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/51c062ab-112c-4428-96a6-a12b88cd2814/Aug+18%2C+2026%2C+11_31_51+AM.png) and an engine-component illustration.

### Services

The [Services page](https://www.gurumotorsandtyres.com.au/services-content) opens with **“Precision Automotive Excellence.”** Its introduction claims systematic diagnostics, evidence-based maintenance, certified technicians, manufacturer-approved methods, improved vehicle efficiency and longevity, and suitability for both fleets and individual owners. These are marketing claims that require confirmation.

| Listed service | Listed price | Description on site, summarised |
| --- | ---: | --- |
| Comprehensive Diagnostic Assessment | **$149.00** | Electronic and mechanical evaluation to identify present faults and possible future failures, with actionable insights in one visit |
| Preventive Maintenance Package | **$289.00** | Scheduled fluid replacement, filter renewal, and multi-point safety inspection |
| Advanced Engine Calibration | **$349.00** | Ignition, fuel-injection, and emission-control tuning, described as improving torque while maintaining environmental standards |

The page ends with **“Request a Tailored Service Proposal”** and asks visitors to complete an enquiry form. The form configuration contains **Name, Email, and Message**, all required; a **Submit** button; a “Thank you!” success message; and CAPTCHA enabled. There is no phone, vehicle registration, vehicle make/model, preferred date, or requested-service field in its configured field list. The form's delivery/storage destination was not verified.

### About

The [About page](https://www.gurumotorsandtyres.com.au/about) uses **“Engineering Precision, Driving Excellence.”** It claims decades of combined expertise, engineers, advanced diagnostics, data-driven maintenance schedules, transparent reporting, manufacturer-grade components, rigorously trained technicians, reduced downtime and costs, sustainability, and fleet optimisation. It does not name the people behind the business or give a founding date, qualifications, workshop photos, or measurable evidence for these claims.

Its final section, **“Start Your Automotive Transformation,”** asks visitors to discuss project requirements via an enquiry form. The configured form is the same three required fields as the Services form: **Name, Email, Message**, with CAPTCHA and a “Thank you!” submission message. No actual submission was made.

### Appointments and booking widget

The [Appointments page](https://www.gurumotorsandtyres.com.au/appointments) repeats **“Schedule a Service Appointment”** and the coordinator/confirmation message from Home. It embeds an Acuity Scheduling widget. The current embed points to `blueprintcatalogen.as.me`, whose rendered title is **“Blueprint v7 - EN”**. The widget displayed these choices when inspected:

| Booking option shown | Duration | Price shown |
| --- | ---: | ---: |
| Free Consultation | 30 minutes | No charge shown |
| Basic Service | 1 hour | $99.00 |
| Advanced Service | 1 hour | $199.00 |

These names and prices **do not match** the three Services-page packages or the shop's “General Car Service” price. The scheduler may be an uncustomised template; the business must confirm whether it is intended for real bookings. The widget's dollar amounts do not explicitly identify a currency in the rendered labels. No appointment was booked, so available dates, form questions, reminders, and payment steps were not verified.

### Shop and cart

The [Shop page](https://www.gurumotorsandtyres.com.au/shop) displays seven product cards and filter controls. One card is “General Car Service”; the other six are all titled **“Product Name”** and carry identical placeholder description wording on their product pages. Product pages have an image, price, quantity control, and **Add To Cart** button. The [Cart page](https://www.gurumotorsandtyres.com.au/cart) is a dynamically loaded Squarespace cart; its empty state was not taken through checkout. The store configuration identifies **AUD** as the currency.

## 5. Complete shop product inventory

The prices below are what the live site displayed on 22 December 2026, **not verified offers**. The product schema marks each item `InStock`, which does not independently verify stock.

| Product page | Display name | Current price | Crossed-out/original price | Product schema SKU | Notes |
| --- | --- | ---: | ---: | --- | --- |
| [General Car Service](https://www.gurumotorsandtyres.com.au/shop/p/general-car-service) | General Car Service | **$0.00** | $129.00 | `SQ6329603` | Sale label; no written product description or inclusions. The image contains service claims (below). |
| [Product 2](https://www.gurumotorsandtyres.com.au/shop/p/product-2-5c6mb-j8mng-zsl73-srtpj-57g2e) | Product Name | $25.00 | — | `SQ6073008` | Placeholder description and abstract image |
| [Product 3](https://www.gurumotorsandtyres.com.au/shop/p/product-3-szb2y-gzh2r-tzhkx-b6hhj-em9c5) | Product Name | $25.00 | — | `SQ4518552` | Placeholder description and abstract image |
| [Product 4](https://www.gurumotorsandtyres.com.au/shop/p/product-4-9e76d-pr6ls-ddx8r-2y3l7-xl9ap) | Product Name | $25.00 | — | `SQ1341536` | Placeholder description and abstract image |
| [Product 5](https://www.gurumotorsandtyres.com.au/shop/p/product-5-f98ry-4ll53-cageg-cxhs5-g7mwe) | Product Name | **$20.00** | $25.00 | `SQ6867007` | Sale label; placeholder description and abstract image |
| [Product 6](https://www.gurumotorsandtyres.com.au/shop/p/product-6-yrdld-pcpw6-we3sw-987x8-3dbrr) | Product Name | $25.00 | — | `SQ7012540` | Placeholder description and abstract image |
| [Product 1](https://www.gurumotorsandtyres.com.au/shop/p/product-1-ydar7-e8mlb-2h3mp-y23m2-9sb4x) | Product Name | $25.00 | — | `SQ7371706` | Placeholder description and abstract image |

All six “Product Name” pages say, in substance, “Showcase what this product is about,” followed by template questions about how it was made and used. Their imagery is unrelated abstract still-life artwork, for example [this product image](https://images.squarespace-cdn.com/content/v1/6674976803f31e2a9285655a/678dc10c-36f5-4ca7-81d4-20bb1b8e98c0/imgg-od3-smv6u_w0.png). These six items should not be interpreted as actual automotive merchandise without confirmation.

### Information embedded in the General Car Service graphic

The [promotional graphic](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/e023cc3d-fe39-4681-978b-d670f047cf5f/Aug+18%2C+2026%2C+11_31_51+AM.png) says **“Professional Car Service”**, “Quality You Can Trust,” “Expert Technicians,” “Quality Service,” and “Customer Focused.” It also lists these service areas in image text:

- Oil change
- Brake service
- Engine diagnostic
- Tyre services
- Wheel alignment
- Battery service
- Air conditioning service
- Suspension repair

These items are **visible in an image**, not described as individual website pages or packages. The graphic gives no scope, eligibility, timings, or price for them. The image is useful source material but needs confirmation before becoming structured service content.

## 6. Current imagery and brand material

The logo uses a tyre/wrench “G,” black and charcoal, metallic silver, and red accents. The site uses technical engine illustrations and the car-service advertising graphic. The six generic shop images are abstract and do not show automotive products. No identifiable workshop, staff, customer vehicle, or premises photo was found in the inspected page imagery.

Useful source assets for the later design conversation:

- [Main logo graphic](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/3009427d-9c19-4d13-85e9-d1318af9d482/GURU+LOGO+2.jpeg)
- [Car-service promotional graphic](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/e023cc3d-fe39-4681-978b-d670f047cf5f/Aug+18%2C+2026%2C+11_31_51+AM.png)
- [Home engine-component image](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020415.717655-NOSPTPNBJMBGYNDVRBQX/imgg-od3-xp1bt40w.png)
- [About engine image](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020415.510136-FDTUOGNXGBTVNFUTJFGY/imgg-od3-r05xg6v9.png)
- [Appointments image](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020415.409466-LKRHYDTBLEDABMAUIFSJ/imgg-od3-kmep1z53.png)
- [Services image 1](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020417.996115-EFWFKOLCRIREUJZJDQPY/imgg-od3-hgzb0r7f.png), [image 2](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020416.034979-FAKGJNHOGHUVZFWJWGKY/imgg-od3-3ouwi3fx.png), [image 3](https://images.squarespace-cdn.com/content/v1/6a79a58f418b50202919f022/1726020415.717655-NOSPTPNBJMBGYNDVRBQX/imgg-od3-xp1bt40w.png)

Asset presence does not establish ownership or permission to reuse outside the current website. Obtain original logo and photo files from the shop for the rebuild.

## 7. Content and experience issues to resolve before design

1. **Conflicting prices and packages:** the Services page lists $149/$289/$349; booking lists Free/$99/$199; the shop advertises “General Car Service” at $0 reduced from $129. These cannot safely be merged into a new pricing structure without owner input.
2. **Likely swapped home descriptions:** the Engine Diagnostics and Wheel Alignment card descriptions appear attached to the opposite headings.
3. **Unfinished commerce content:** six of seven products are named “Product Name,” with template text and abstract images. The $0 service item has no inclusions or conditions.
4. **Potential booking template:** the live scheduler identifies itself as “Blueprint v7 - EN,” which does not reflect the shop name or the Services-page offerings.
5. **Generic, unsubstantiated claims:** “engineers,” “certified technicians,” “manufacturer-approved methods,” “decades of combined expertise,” fleet optimisation, and environmental/regulatory claims appear without supporting details. Confirm facts and choose accurate, customer-friendly wording.
6. **Practical information is thin:** no hours, directions, service coverage, exact service inclusions, booking expectations, warranty information, or clear contact page are given. The phone number is not tap-to-call.
7. **Enquiry forms are generic:** both forms collect only name, email, and message, despite asking for automotive service requirements. No vehicle or preferred-time information is configured.
8. **Search/social previews are incomplete:** main pages have no meaningful meta description in the inspected HTML; six product descriptions are template text. Product schema repeats the placeholder names.

## 8. Owner questions for the next phase

1. Which of the listed services does the workshop actually perform? Does it sell tyres, cars, or parts, as the logo suggests?
2. What are the correct service names, inclusions, starting prices, taxes, and conditions? Is the **$0 General Car Service** offer intentional?
3. Should customers book online, request a quote, call, or use a combination? Is the current Acuity account and its three options legitimate?
4. What are the correct address format, opening hours, holiday hours, preferred phone/email, and service area?
5. Who are the staff, what qualifications/accreditations can be stated, and what is the real business history?
6. Are the six generic shop products meant to be removed, replaced with actual products, or kept as a commerce feature?
7. Can the owner provide original logo files, real workshop/team photos, customer testimonials with permission, and any brand/tyre partner assets?
8. What warranty, payment, booking/cancellation, and privacy details need to be published?

## 9. Source index

Primary site sources: [root homepage](https://www.gurumotorsandtyres.com.au/), [sitemap](https://www.gurumotorsandtyres.com.au/sitemap.xml), [Services](https://www.gurumotorsandtyres.com.au/services-content), [About](https://www.gurumotorsandtyres.com.au/about), [Appointments](https://www.gurumotorsandtyres.com.au/appointments), [Shop](https://www.gurumotorsandtyres.com.au/shop), [Cart](https://www.gurumotorsandtyres.com.au/cart), and the seven linked product pages in section 5. The appointments page embeds [Acuity Scheduling](https://app.acuityscheduling.com/schedule.php?owner=32756714&ref=sched_block&isInConfig=false), which supplied the booking choices recorded above.

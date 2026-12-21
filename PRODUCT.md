# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Visitors to AEON Mall BSD City** (primary). Families, couples, students and office workers from BSD, Serpong and Greater Tangerang. Most use a phone, either on the way (in the car looking for parking) or inside the mall (finding a store, food, a toilet or a lift). Some plan a visit at home on a laptop. *(Inferred from the app's features and copy.)*
- **Tenants and staff** report problems and handle lost and found.
- **Technicians** pick up and close maintenance reports.
- **Admins** manage reports, parking figures and announcements. They sign in through the same site.

## Product Purpose

The site is a visitor guide and service desk for one mall, delivered as a PWA:
- live parking availability per building and level
- a store directory and an interactive floor map with walking directions between stores
- a day planner ("what are you craving")
- getting here: toll, train and the free BSD Link shuttle
- reporting a problem, and lost and found with tracking codes
- saved stores and push alerts

Success means a visitor finds a parking space, a store or an answer faster than they could by asking at the information desk.

## Positioning

The site gives live, level-by-level parking and a floor map built from the mall's real floor plans, for this one building. It is made in the mall's own visual language, in English, Indonesian and Japanese. A generic maps app or the mall's brochure site cannot copy that combination.

## Operating Context

- Use on a phone in a car park (one hand, bright sun, poor signal) and in the mall's corridors.
- Use on a laptop when planning a visit.
- Staff use it on phones during shifts.
- Installable as a PWA with an offline cache.
- Backend: Supabase (auth, roles, reports, parking feed with realtime updates).

## Capabilities and Constraints

- Stack: vanilla HTML/CSS/JS, no build step, hosted on GitHub Pages.
- Fonts are self-hosted. No runtime CDNs.
- Views:
  - home
  - parking
  - report
  - lost
  - stores (directory, map, saved)
  - plan
  - getting here
  - account (staff, technician, admin)
- Languages: EN, ID and JA. Theme: light and dark.
- JS selects by existing IDs, classes and data attributes. Those must survive any restyle.
- Supabase queries, auth, RLS, tracking codes, the activity log and the parking feed logic are out of scope for visual work.
- Opening hours shown: 10:00–22:00 WIB. *(Pending owner confirmation.)*

## Brand Commitments

- Name: "AEON Mall BSD City". The AEON magenta (#B51783, deep #8E1066) must stay within tolerance. The owner allows AEON logos and marks.
- Voice: plain, warm, helpful, in short sentences. Japanese touches nod to AEON's Japanese origin.

## Evidence on Hand

Content:
- Store names, categories and floors scraped from the official site (`js/data.js`, collected November 2026)
- Floor plans (`images/map-*.webp`)
- Address: Jl. BSD Raya Utama, Sampora, Cisauk, Tangerang, Banten 15345
- Phone: 021 2916 8585
- Official site: aeonmall-bsdcity.com

Photos:
- `images/aerial.webp`
- `images/atrium.webp`
- `images/evening.webp`
- `images/food-culture.webp`
- `images/mall-front.webp`

Not on hand, so do not invent:
- social media handles
- promotions or events
- tenant offers
- testimonials
- awards

## Product Principles

1. Answer the visitor's question in one glance: space free, where it is, how to get there.
2. Never fabricate mall facts. Show only data that exists and say where it came from.
3. Every feature works on a phone with one thumb before it looks good on a desktop.
4. The site should feel like the mall's own: hospitable and orderly, not like a startup dashboard.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast and 44px touch targets.
- Full reduced-motion support.
- Correct `lang` switching for ID and JA.
- Dark mode.

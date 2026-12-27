# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: static HTML/CSS/JS, no framework and no build step, deployed on Vercel.
Chosen because a QR scan on cellular should paint a complete page immediately.
CSS is inlined, fonts are self-hosted, and there is no framework bundle to hydrate
before Save contact or Book a call can be tapped.

## Users

Roofing company owners Sayed meets in person, plus anyone who scans his QR code,
receives the page by AirDrop or text, or opens it from a bio. They are almost
always on a phone, often mid-conversation, and give the page a few seconds.

## Product Purpose

`link.kovamedia.agency` is Sayed's personal link page. In one screen a
stranger should know who he is (face, name, founder of Kova Media), that Kova
is a roofers-only marketing agency, be able to save him to their contacts in
one tap, and book a 15-minute call. Call, text, the Kova website and socials
sit with those actions.

Success: the contact gets saved, or the call gets booked, during the
conversation, not later.

## Positioning

Sayed runs Kova Media, a roofing marketing agency based in Sacramento, as one
person: ads, creative, booking pages and tracking, so a homeowner who sees the
ad can book an estimate. He works with roofers across the US, one roofing
company per ZIP code. He came up through sales before marketing.

## Operating Context

- Shared by QR (shown from Sayed's own phone), AirDrop, iMessage/DM links and
  social bios. Link previews (Open Graph) are the first impression in
  Messages.
- Primary actions: **Save contact** (a vCard with name, phone, email, Kova,
  socials, photo) and **Book a 15-min call** (`https://cal.com/kovamedia/call-with-kova`).
- Secondary: call or text (916) 823-6920, email, the Kova website, socials,
  and apply at `https://www.kovamedia.agency/apply`.

## Capabilities and Constraints

- Two link sets: Kova Media accounts and Sayed's personal accounts.
- Audience: roofing companies only.
- Contact: (916) 823-6920 (call or text), contact@kovamedia.agency.
- Must fit every phone and desktop width with no horizontal overflow.

## Brand Commitments

- Name is **Kova Media**. The previous company name must never appear, and no
  copy may hint that the agency had other names.
- Voice on this page: Sayed speaks as "I" (it is his personal page). Never
  "we" or "our team": Kova is one person. Do not dodge the pronoun with passive
  voice.
- Honesty rule: no client results, ROAS or revenue figures, client counts,
  testimonials, ratings, badges, guarantees or implied staff.
- No pricing and no fee-model language on this page.
- Visual identity: bone `#F3F1EF`, bronze `#3B2812`, copper `#7C501D`. Faces:
  Instrument Serif for headlines and display, Archivo for body and UI.
- Separate cards with clean spacing. Calm, editorial, premium. Mobile QR
  landing first.

## Evidence on Hand

- Portrait: `~/Downloads/FOUNDER PHOTO.png` (1096x1436, white seamless),
  cut out with Apple Vision into `assets/img/sayed-*.{avif,webp}`.
- Brand marks: `assets/brand/` (K mark, wordmark white/black), copied from the
  Kova site repo.
- Verified links: kovamedia.agency; Instagram/TikTok/YouTube
  `@kovamedia.agency`; X `@Kovamediaagency`; LinkedIn company `kova-media`;
  Facebook `Kovamedia.agency`. Personal: Instagram `sayedsalez`, TikTok and
  YouTube `sayedsvj`, LinkedIn `sayed-sultani`. Booking:
  `https://cal.com/kovamedia/call-with-kova`.
- None of: testimonials, client logos, case studies, published prices on this
  page. Do not fabricate them.

## Product Principles

1. Save-the-contact and book-the-call are the job. Everything above the fold serves them.
2. The page must feel calm and expensive on a phone in a conversation.
3. Every claim is true of one person running Kova today.
4. It works with no JavaScript and reduced motion; effects are a layer, never a dependency.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast against the bone ground, visible keyboard focus,
reduced motion honoured, 44px minimum touch targets.

# PAP – Padaivetti Amman Printers website

Premium, fully responsive one-page website for **Padaivetti Amman Printers (PAP), Erode**.
It's built with Next.js (App Router), React, TypeScript, CSS Modules and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

You need Node.js 20.9 or newer.

## Edit content

All business details, navigation, services, portfolio items and process steps live in one file:

```
src/data/site.ts
```

Change the phone, email, address, GSTIN or text there and it updates everywhere: navbar, hero card, contact section, footer and SEO structured data.

> **Check before going live:** the contact details follow the printed visiting card
> (**Padaivetti** Amman Printers · `padaivettiammanprinters2025@gmail.com` · **No. 46C**, Nehruji Street).
> The original brief had *Padavetti*, *padavetti…@gmail.com* and *No. 466*. If those are correct instead,
> edit `src/data/site.ts`.

## Replace the photos with your own work

The photos are free Unsplash placeholders, used under the Unsplash License. To show real PAP jobs:

1. Put your photos in `public/images/`, for example `public/images/business-cards.jpg`.
2. In `src/data/site.ts`, change the `src` in `photos` to `"/images/business-cards.jpg"`.
3. When no Unsplash photos are left, you can remove the `remotePatterns` entry in `next.config.ts`.

For the best results, use photos at least 1600px wide. Landscape shots suit the hero press photo and the wide "Offset Printing Projects" tile.

## Enquiry form ("Request a Quote")

The form validates every field in the browser and again on the server (`src/app/api/enquiry/route.ts`).
**It only reports success after the enquiry has really been delivered.** Until delivery is set up,
visitors see a clear "not sent" message with one-tap **WhatsApp** (their details pre-filled) and **Call** options.

To turn on delivery, copy `.env.example` to `.env.local` (or set the variables on your host). Then pick **one** option:

| Option | Variables |
| --- | --- |
| Email via [Resend](https://resend.com) | `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (an address on a domain verified in Resend) |
| Any JSON webhook (Make, Zapier, Google Apps Script, Formspree…) | `ENQUIRY_WEBHOOK_URL` |

Also set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical links and share previews point to it.

## Project structure

```
src/
  app/
    layout.tsx            fonts (Gelasio + DM Sans), SEO & Open Graph metadata
    page.tsx              page sections + LocalBusiness JSON-LD
    globals.css           design tokens, buttons, scroll-reveal
    api/enquiry/route.ts  form handler (Resend or webhook)
    icon.svg, apple-icon.png, opengraph-image.png, twitter-image.png
  components/
    brand/                Logo (vector recreation of the PAP card logo), BusinessCard replica
    layout/               Navbar (sticky, scroll-spy, mobile slide-down), Footer
    sections/             Hero, HeroVisual, TrustHighlights, Services, Work, Process, Order, OrderForm, Contact
    ui/                   Reveal (scroll animations), SectionHeading
  data/site.ts            all content & contact details
  lib/enquiry.ts          shared validation
```

## Motion

- **Hero:** headline words rise in, a gold underline draws under "stand out.", and the press photo wipes open. The card-style navy, red, teal and gold bands sweep in. Product photos and PAP business cards settle into place, then drift gently. On desktop the layers shift slightly with the mouse (parallax).
- **Scrolling:** sections fade and rise in once each. The "How it works" timeline draws its connecting line step by step: horizontal on desktop, vertical on mobile.
- **Hover:** service cards lift and reveal a brand-colour accent bar. Portfolio images zoom slightly and the captions rise. Button arrows nudge forward and the outline buttons fill with colour.
- All motion is turned off automatically for visitors whose device is set to reduce motion.

## Credits

- Logo letterforms: Liberation Serif Bold. Ribbon wordmark: DM Sans. Both are under the SIL Open Font License and are converted to vector paths.
- Placeholder photography: Unsplash (André Robillard, Hope House Press, filiz conn, Mediamodifier, Mockup Free, Mika Baumeister, Brando Makes Branding).

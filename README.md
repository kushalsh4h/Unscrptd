<picture><source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.svg"><img src="docs/banner-light.svg" width="100%" alt="Unscrptd"></picture>

A one-page website for a cafe in Malad, Mumbai. The place is loud and a bit chaotic, so the site is too: big type, strong colour and motion tied to your scroll.

**Built with** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lenis

<img src="docs/hero.jpg" width="100%" alt="Unscrptd hero section with the cafe name on a deep red background">

<img src="docs/menu.jpg" width="49%" alt="Menu section"> <img src="docs/reviews.jpg" width="49%" alt="Reviews styled as paper receipts">

## What's on the page

- **Loader** that counts up to 100%, then slides away
- **Hero** where the logo starts 15 times its size and shrinks into place as you scroll
- **Menu** that switches between Eats and Sips
- **Events** under an endless marquee
- **Reviews** laid out as tilted paper receipts
- **Find us** with a map, address and directions

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/kushalsh4h/Unscrptd.git
cd Unscrptd
npm install
npm run dev
```

Open http://localhost:3000.

## Where to change things

| To change | Edit |
|---|---|
| Menu items and prices | `components/MenuGrid.tsx` |
| Events and marquee text | `components/EventsTicker.tsx` |
| Reviews | `components/TestimonialCarousel.tsx` |
| Address, map and links | `components/LocationFooter.tsx` |
| Brand colours | `app/globals.css` |
| Fonts (Syne and Space Grotesk) | `app/layout.tsx` |

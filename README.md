# UNSCRPTD - No Scripts. Just Vibes.

![UNSCRPTD Vibe](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDdtY254Ymx4Ymx4Ymx4Ymx4Ymx4Ymx4Ymx4Ymx4/xT9IgzoKnwFNmISR8I/giphy.gif)

> A high-energy, premium cafe experience website built with Next.js 14, Tailwind CSS, and Framer Motion.

## ⚡️ The Vibe

UNSCRPTD is not your average quiet cafe. It's raw, authentic, and energetic. This digital experience mirrors that physical space using:
*   **Scroll-linked Animations**: A massive logo parallax effect on the hero section.
*   **Micro-interactions**: Hover tilts, magnetic buttons, and smooth state transitions.
*   **Raw Aesthetic**: Sticker-style mixed with premium typography (Syne & Space Grotesk).

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Animation**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Smooth Scroll**: [Lenis](https://lenis.studiofreight.com/)

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout with fonts & smooth scroll wrapper
│   └── page.tsx          # Main landing page assembly
├── components/           # React Components
│   ├── HeroCanvas.tsx    # Scroll-linked logo animation
│   ├── MenuGrid.tsx      # Bento-box style menu with tabs
│   ├── EventsTicker.tsx  # Infinite marquee scroller
│   ├── TestimonialCarousel.tsx # Draggable receipt-style carousel
│   └── LocationFooter.tsx # Footer with Google Maps embed
└── public/               # Static assets
```

## 🎨 Customization

### Colors & Fonts
The design system is configured in `app/globals.css`.
*   **Fonts**: 'Syne' (Headings) and 'Space Grotesk' (Body) are loaded via `next/font/google`.
*   **Colors**: Custom brand colors (`--brand-red`, `--brand-cream`, etc.) are defined in the CSS variables.

### Content
*   **Menu Items**: Edit `components/MenuGrid.tsx` to change food/drink items.
*   **Events**: Update the scrolling marquee text in `components/EventsTicker.tsx`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

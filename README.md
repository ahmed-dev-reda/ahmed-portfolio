# Ahmed Reda — Portfolio

Arabic RTL portfolio for **Ahmed Reda**, Frontend Developer, built with Next.js, React, TypeScript, and Tailwind CSS.

## Tech Stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Theme | next-themes (light default, dark mode with circular View Transition) |
| Motion | motion (reveal animations, FAQ accordion) |
| Icons | lucide-react, react-icons |
| Marquee | react-fast-marquee |
| Contact form | Next.js Server Action + Web3Forms |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set `WEB3FORMS_ACCESS_KEY` (get a free key at [web3forms.com](https://web3forms.com)). Restart the dev server after adding the key.

## Scripts

```bash
npm run dev    # dev server (Turbopack)
npm run build  # production build
npm run start  # serve production build
npm run lint   # eslint
```

## Structure

```
app/
  layout.tsx           fonts, metadata, ThemeProvider
  page.tsx             hero, about, projects, FAQ, contact, footer
  globals.css          Tailwind theme tokens + light/dark palettes
  actions/contact.ts   contact form server action
  robots.ts, sitemap.ts
components/sections/
  site-header.tsx      fixed header + full-screen menu + theme/social bar
  theme-toggle.tsx     next-themes toggle with circular reveal
  hero.tsx, about.tsx, projects.tsx, faq.tsx, contact.tsx, site-footer.tsx
  content.ts           page copy and data
  reveal.tsx           first-appearance reveal animation
  tech-icon.tsx        tech icon/chip mapping
  rich-text.tsx        mixed Arabic/LTR text renderer
public/                profile image, favicon, project images
```

# WANDER — Travel & Adventure Guide

A premium travel & adventure guide website built for the Entelligo Frontend Developer Internship assignment.

## Tech Stack

- **Next.js 16** — App Router, SSG, file-based routing
- **TypeScript** — Fully typed throughout
- **Tailwind CSS** — Custom design tokens, responsive utilities
- **shadcn/ui** — Button, Input, Checkbox, Badge, Card components

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, polaroid destination cards, trending strip, stats |
| `/destinations` | Masonry grid with continent filters |
| `/destinations/[id]` | Detailed page: info cards, must-dos, asymmetric gallery |
| `/itinerary` | Interactive trip builder + packing list with live preview |

## Design System

Custom color palette (non-generic AI colors):
- **Terracotta** `#C4622D` — primary accents & CTAs
- **Sage** `#7A8C6E` — background tints
- **Sand** `#F2E8D9` — base background
- **Forest** `#2C3B2D` — text & dark elements
- **Amber** `#D4A853` — highlights & badges

Typography: `Playfair Display` (editorial serif) + `DM Sans` (clean body)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm install -g vercel
vercel
```

No environment variables required — fully static.

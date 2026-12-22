# caramelatte — Mela's Portfolio

Official portfolio website for **Mela (caramelatte)** — freelance illustrator, designer, and 2D animator from the Philippines. Built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**, ready for one-click deployment on **Vercel**.

## Quick Customization

- **Social handles, email, commission status & motion toggle**: edit [`src/data/site.ts`](src/data/site.ts)
  - Update `socials` with Mela's live Instagram and Facebook URLs/handles.
  - Update `email` and `commissionStatus`.
  - Once Mela compares **Cozy** vs. **Playful** motion using the floating bottom-right toggle, set `defaultMotionPreset` to `"cozy"` or `"playful"` and flip `showMotionToggle: false` to hide the switcher.
- **Video links (YouTube / Vimeo)**: edit [`src/data/videos.ts`](src/data/videos.ts) and paste each video's URL into `videoUrl` — the modal player embeds YouTube and Vimeo links automatically.
- **Artworks**: edit [`src/data/artworks.ts`](src/data/artworks.ts) and add optimized WebP/PNG files to `public/assets/fan-works/` or `public/assets/originals/`.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploy on Vercel

1. Import `SSQMinky/caramelatte-site` in [Vercel](https://vercel.com/new).
2. Keep the default Next.js preset (no environment variables required).
3. Click **Deploy**.

# Vi plus art

Portfolio and commissions page for **Vi plus art**, illustrator.

**Live:** https://szka0x8.github.io/viplusart

## What's on it

- **home:** short bio, tags and links to all socials
- **gallery:** artwork in a grid with a fullscreen viewer
- **commissions:** tiers, prices, terms and how to order

## Built with

- [SvelteKit](https://svelte.dev) + Svelte 5, TypeScript
- static build with `adapter-static`, hosted on GitHub Pages
- `@sveltejs/enhanced-img` for responsive, optimized images
- [simple-icons](https://simpleicons.org) for the social icons

## Running it locally

```sh
npm install
npm run dev
```

Content (name, socials, gallery order, commission tiers) lives in `src/lib/data.ts`, and the artwork in `src/lib/art/`.

Pushing to `main` builds and deploys automatically through GitHub Actions.

## Artwork

All artwork in this repository belongs to **Vi plus art**. It is not licensed for reuse, redistribution or AI training. The code is public only because the site is hosted here.

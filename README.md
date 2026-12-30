# VESEL PARFUMS BD

*Every Scent, a Voyage.*  
Inspired fragrance house across designer, niche, and Middle Eastern fragrance styles.

## Updating Fragrances & Contact Details

All brand configuration, pricing, collections, and fragrance codes are decoupled into clean TypeScript files so new editions can be added without modifying UI components:

- **Brand, Logo & Social Links**: `src/config/brand.ts`
  - Contains the official Facebook, Instagram, and WhatsApp links plus the house logo path.
- **Collections, Fragrance Codes & Pricing**: `src/data/fragrances.ts`
  - Append a new entry to `FRAGRANCES` using the parent collection's sequential code (for example `CB-02`, `CP-02`, or `CO-02`).
  - Update `BOTTLE_PRICING` in one place to revise bottle sizes or prices across the entire website.

## Local Development

```bash
npm install
npm run dev
```

## Run Logic Tests

```bash
npx tsx --test src/utils/catalog.test.ts
```

## Build & Deploy to GitHub Pages

This project uses `base: './'` in `vite.config.ts` so it deploys cleanly on both project URLs (`https://<username>.github.io/<repo>/`) and custom domains.

1. Push this repository to GitHub with `main` as your default branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included workflow at `.github/workflows/deploy.yml` will automatically run `npm ci`, build `dist/`, and publish your site to GitHub Pages on every push to `main`.

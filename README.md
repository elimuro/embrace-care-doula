# Embrace Care Doula

Static port of [embracecaredoula.ca](https://www.embracecaredoula.ca/) off Webflow, built with Astro for Netlify’s free tier.

Pages: Home, About, Services, Client Fees, Articles, Reach Me (`/contact`).

## Local

```sh
npm install
npm run dev
```

Raster photos are stored as base64 under `assets-b64/` and decoded into `public/` on `npm run dev` / `npm run build`.

## Build

```sh
npm run build
npm run preview
```

## Deploy

Configured in `netlify.toml`. Preview and production deploys are Netlify URLs until Eli points DNS.

Do not point `embracecaredoula.ca` at this site until the port is reviewed.

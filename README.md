# GIYANSH GLOBAL SERVICE · RAO TRADE

The public website presents GIYANSH GLOBAL SERVICE as the company and RAO TRADE as its separate trading brand. The catalogue and contact channels intentionally remain unpopulated until verified information is supplied.

The project also retains legacy educational demo routes. Those are separate from the company and trading-brand pages and do not represent live trading services.

## Development

Install dependencies and start the local development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm test
npm run build
```

The GitHub Pages workflow runs lint, tests, and a static build on pushes to `main`.

## Updating company information

- Add verified contact details and product catalogue entries in `src/lib/site-config.js`.
- Catalogue entries use `{ category, name, description, image, imageAlt }`; use a verified local image path or leave `image` empty.
- The static enquiry form opens a visitor's email application after a verified business email is configured; the website does not send or store submissions.
- Add only verified catalogue names, descriptions, image paths, and image alt text. No product, delivery, export, address, or contact details are assumed.
- The policy pages are preliminary drafts. Confirm actual business practices and obtain appropriate legal review before using them for commercial transactions.
- `src/app/sitemap.js` and `src/app/robots.js` provide static SEO routes for the configured domain.

## Legacy demo behavior

- The demo may store practice activity in the browser's local storage.
- Sample market values are illustrative and not live market data or recommendations.
- The demo does not execute broker orders or process payments.

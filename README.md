# RAO TRADE · GIYANSH GLOBAL SERVICE

RAO TRADE is the financial market information and education brand operated under GIYANSH GLOBAL SERVICE.

## Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm test
npm run build
```

GitHub Actions runs lint, tests and a production build on pushes and pull requests to `main`. Production hosting is intended for a Node.js Next.js host such as Vercel; the CI workflow does not deploy to GitHub Pages.

## Market data and service status

- Copy `.env.example` to `.env.local` and set `POLYGON_API_KEY` for local development, or set it in the server environment for deployment.
- The server-side Polygon.io adapter serves only supported US stock and crypto snapshots. It does not invent Indian, commodity, index or currency quotes.
- Without a provider key, `GET /api/market/snapshot` returns clearly marked illustrative sample quotes (`status: "demo"`); these values are not current or live market data.
- With `POLYGON_API_KEY` set, the server-side adapter requests supported US stock and crypto snapshots from Polygon.io.
- `src/lib/market-data.js` contains the instrument catalogue and a quote normalizer. Provider adapters must normalize source, timestamp, currency and `realtime`, `delayed` or `indicative` status before returning any quote.
- Provider credentials must be stored as server-side environment variables in the hosting provider. Never expose them in client code.
- There is no broker integration, order execution, exchange, custody, payment handling or investment-advisory functionality.
- The watchlist is stored locally in the current browser only. Registration, persistent portfolios, alerts, user administration, CMS and support management are inactive until secure identity and database providers are selected and implemented.
- The practice workspace is a separate local demo and does not create a real user account or send orders.

## Hosting

Connect this repository to a Vercel project and deploy to a Vercel-provided URL first. Add the custom domain only after verifying the server deployment and TLS. No DNS records are changed by this project.

## Legal content

Privacy, terms and risk disclosures are preliminary drafts. Confirm the operating entity, provider licences, data flows and actual services, and obtain appropriate legal review before enabling regulated or commercial functionality.

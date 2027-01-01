# Rao Trade

Rao Trade is an educational trading-concepts website with a simulated practice dashboard. It is a static demo, not a live trading service: sample market data is illustrative, practice activity stays in browser storage, and no broker orders, payments, or KYC are processed.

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

## Demo behavior

- Demo session, optional display name, and practice activity are stored locally in the browser.
- Clearing the browser's site data removes this demo state.
- Market quotes and chart values are sample content, not live data or recommendations.
- Privacy and terms pages describe the current prototype and require review for the operating entity and jurisdiction before any commercial launch.

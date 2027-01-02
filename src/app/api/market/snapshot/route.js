export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { normalizeProviderQuote } from "../../../../lib/market-data";
import { DEMO_MARKET_QUOTES } from "../../../../lib/demo-market-data";
import {
  normalizePolygonSnapshot,
  POLYGON_ASSET_CONFIG,
} from "../../../../lib/polygon-market-data";

async function fetchPolygonSnapshot(apiKey, asset) {
  const ticker = encodeURIComponent(asset.ticker);
  const url = `https://api.massive.com/v2/snapshot/locale/${asset.locale}/markets/${asset.market}/tickers/${ticker}?apiKey=${encodeURIComponent(apiKey)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error("POLYGON_AUTH_ERROR");
      }
      throw new Error(`POLYGON_HTTP_${response.status}`);
    }

    const payload = await response.json();
    return normalizeProviderQuote(normalizePolygonSnapshot(asset, payload));
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const apiKey = process.env.POLYGON_API_KEY?.trim();

  if (!apiKey) {
    return Response.json(
      {
        status: "demo",
        provider: "Illustrative sample data",
        asOf: null,
        quotes: DEMO_MARKET_QUOTES,
        message:
          "These illustrative sample values are not current market prices or live quotes.",
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const results = await Promise.allSettled(
    POLYGON_ASSET_CONFIG.map((asset) => fetchPolygonSnapshot(apiKey, asset)),
  );
  const quotes = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);
  const errors = results
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason?.message);

  if (errors.includes("POLYGON_AUTH_ERROR")) {
    return Response.json(
      {
        status: "provider_auth_error",
        provider: "Polygon.io",
        asOf: null,
        quotes: [],
        message: "The configured Polygon.io API key was rejected.",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!quotes.length) {
    return Response.json(
      {
        status: "provider_unavailable",
        provider: "Polygon.io",
        asOf: null,
        quotes: [],
        message: "Polygon.io did not return usable market quotes.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const asOf = quotes.reduce(
    (latest, quote) =>
      Date.parse(quote.asOf) > Date.parse(latest) ? quote.asOf : latest,
    quotes[0].asOf,
  );

  return Response.json(
    {
      status: "connected",
      provider: "Polygon.io",
      asOf,
      quotes,
      message: "Quotes are provided by Polygon.io and are marked delayed.",
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

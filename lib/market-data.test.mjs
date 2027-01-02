import assert from "node:assert/strict";
import test from "node:test";
import { normalizeProviderQuote } from "../src/lib/market-data.js";
import {
  normalizePolygonSnapshot,
  POLYGON_ASSET_CONFIG,
} from "../src/lib/polygon-market-data.js";
import { DEMO_MARKET_QUOTES } from "../src/lib/demo-market-data.js";

const validQuote = {
  assetId: "bitcoin",
  price: 65000,
  change: -120,
  percentageChange: -0.18,
  currency: "USD",
  volume: 12345,
  dataStatus: "delayed",
  asOf: "2026-12-31T12:30:00Z",
  source: "licensed provider",
};

test("normalizeProviderQuote retains source and delay status with normalized timestamp", () => {
  assert.deepEqual(normalizeProviderQuote(validQuote), {
    ...validQuote,
    asOf: "2026-12-31T12:30:00.000Z",
  });
});

test("normalizeProviderQuote rejects unknown assets and unsupported quote status", () => {
  assert.throws(
    () => normalizeProviderQuote({ ...validQuote, assetId: "unlisted-asset" }),
    /invalid or incomplete quote/,
  );
  assert.throws(
    () => normalizeProviderQuote({ ...validQuote, dataStatus: "sample" }),
    /invalid or incomplete quote/,
  );
});

test("normalizeProviderQuote rejects invalid volume and timestamps", () => {
  assert.throws(
    () => normalizeProviderQuote({ ...validQuote, volume: -1 }),
    /invalid change or volume/,
  );
  assert.throws(
    () => normalizeProviderQuote({ ...validQuote, asOf: "not-a-date" }),
    /invalid or incomplete quote/,
  );
});

test("normalizeProviderQuote rejects empty or null numeric fields", () => {
  for (const field of ["price", "change", "percentageChange"]) {
    assert.throws(
      () => normalizeProviderQuote({ ...validQuote, [field]: null }),
      /invalid or incomplete quote/,
    );
  }
  assert.throws(
    () => normalizeProviderQuote({ ...validQuote, price: "" }),
    /invalid or incomplete quote/,
  );
});

test("normalizePolygonSnapshot maps a verified Polygon snapshot without inventing data", () => {
  const apple = POLYGON_ASSET_CONFIG.find((asset) => asset.assetId === "apple");
  const quote = normalizePolygonSnapshot(apple, {
    ticker: {
      lastTrade: { p: 205 },
      prevDay: { c: 200 },
      day: { v: 123456 },
      updated: 1770000000000,
    },
  });

  assert.deepEqual(quote, {
    assetId: "apple",
    price: 205,
    change: 5,
    percentageChange: 2.5,
    currency: "USD",
    volume: 123456,
    dataStatus: "delayed",
    asOf: new Date(1770000000000).toISOString(),
    source: "Polygon.io",
  });
});

test("demo market values are visibly marked as samples and have no live timestamps or volume", () => {
  assert.ok(DEMO_MARKET_QUOTES.length > 0);
  for (const quote of DEMO_MARKET_QUOTES) {
    assert.equal(quote.dataStatus, "sample");
    assert.equal(quote.asOf, null);
    assert.equal(quote.volume, null);
    assert.match(quote.source, /not live data/);
  }
});

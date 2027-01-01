import assert from "node:assert/strict";
import test from "node:test";
import { normalizeProviderQuote } from "../src/lib/market-data.js";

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

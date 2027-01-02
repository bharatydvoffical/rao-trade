export const POLYGON_ASSET_CONFIG = [
  { assetId: "apple", ticker: "AAPL", locale: "us", market: "stocks", currency: "USD" },
  { assetId: "nvidia", ticker: "NVDA", locale: "us", market: "stocks", currency: "USD" },
  { assetId: "microsoft", ticker: "MSFT", locale: "us", market: "stocks", currency: "USD" },
  { assetId: "bitcoin", ticker: "X:BTCUSD", locale: "global", market: "crypto", currency: "USD" },
  { assetId: "ethereum", ticker: "X:ETHUSD", locale: "global", market: "crypto", currency: "USD" },
];

function finiteNumber(value) {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function normalizeTimestamp(value) {
  const numeric = finiteNumber(value);
  if (numeric !== null) {
    if (numeric > 1e17) return numeric / 1e6;
    if (numeric > 1e14) return numeric / 1e3;
    if (numeric > 1e12) return numeric;
    return numeric * 1000;
  }

  if (typeof value === "string") {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) return parsed;
  }

  return null;
}

export function normalizePolygonSnapshot(asset, payload) {
  const ticker =
    payload?.ticker ??
    payload?.results ??
    payload?.result ??
    null;

  if (!ticker || typeof ticker !== "object") {
    throw new TypeError("Polygon returned a snapshot without ticker data.");
  }

  const price =
    finiteNumber(ticker.lastTrade?.p) ??
    finiteNumber(ticker.last_trade?.p) ??
    finiteNumber(ticker.day?.c) ??
    finiteNumber(ticker.prevDay?.c);
  const previousClose =
    finiteNumber(ticker.prevDay?.c) ??
    finiteNumber(ticker.previousClose?.c) ??
    null;
  const volume =
    finiteNumber(ticker.day?.v) ??
    finiteNumber(ticker.day?.volume) ??
    null;
  const updated =
    normalizeTimestamp(ticker.updated) ??
    normalizeTimestamp(payload?.last_updated) ??
    null;

  if (price === null || previousClose === null || updated === null) {
    throw new TypeError("Polygon returned an incomplete quote.");
  }

  const change = price - previousClose;
  const percentageChange = previousClose === 0 ? null : (change / previousClose) * 100;
  if (percentageChange === null) {
    throw new TypeError("Polygon returned an invalid previous close.");
  }

  const asOf = new Date(updated).toISOString();

  return {
    assetId: asset.assetId,
    price,
    change,
    percentageChange,
    currency: asset.currency,
    volume,
    dataStatus: "delayed",
    asOf,
    source: "Polygon.io",
  };
}

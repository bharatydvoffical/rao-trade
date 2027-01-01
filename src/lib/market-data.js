export const MARKET_CATEGORIES = [
  { id: "all", label: "All markets" },
  { id: "india-stocks", label: "Indian stocks" },
  { id: "us-stocks", label: "US stocks" },
  { id: "crypto", label: "Crypto" },
  { id: "commodities", label: "Commodities" },
  { id: "indices", label: "Indices" },
  { id: "currency", label: "Currency" },
];

export const MARKET_ASSETS = [
  { id: "nifty-50", symbol: "NIFTY 50", name: "NIFTY 50", category: "indices", venue: "NSE" },
  { id: "sensex", symbol: "SENSEX", name: "BSE SENSEX", category: "indices", venue: "BSE" },
  { id: "nasdaq-composite", symbol: "IXIC", name: "NASDAQ Composite", category: "indices", venue: "NASDAQ" },
  { id: "reliance", symbol: "RELIANCE", name: "Reliance Industries", category: "india-stocks", venue: "NSE" },
  { id: "tcs", symbol: "TCS", name: "Tata Consultancy Services", category: "india-stocks", venue: "NSE" },
  { id: "hdfc-bank", symbol: "HDFCBANK", name: "HDFC Bank", category: "india-stocks", venue: "NSE" },
  { id: "infosys", symbol: "INFY", name: "Infosys", category: "india-stocks", venue: "NSE" },
  { id: "apple", symbol: "AAPL", name: "Apple Inc.", category: "us-stocks", venue: "NASDAQ" },
  { id: "nvidia", symbol: "NVDA", name: "NVIDIA Corporation", category: "us-stocks", venue: "NASDAQ" },
  { id: "microsoft", symbol: "MSFT", name: "Microsoft Corporation", category: "us-stocks", venue: "NASDAQ" },
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", category: "crypto", venue: "Digital asset" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", category: "crypto", venue: "Digital asset" },
  { id: "gold", symbol: "XAU", name: "Gold", category: "commodities", venue: "Commodity" },
  { id: "silver", symbol: "XAG", name: "Silver", category: "commodities", venue: "Commodity" },
  { id: "crude-oil", symbol: "CRUDE", name: "Crude oil", category: "commodities", venue: "Commodity" },
  { id: "usd-inr", symbol: "USD/INR", name: "US dollar / Indian rupee", category: "currency", venue: "Currency · information only" },
  { id: "eur-inr", symbol: "EUR/INR", name: "Euro / Indian rupee", category: "currency", venue: "Currency · information only" },
  { id: "gbp-inr", symbol: "GBP/INR", name: "British pound / Indian rupee", category: "currency", venue: "Currency · information only" },
];

export const QUOTE_DATA_STATUSES = ["realtime", "delayed", "indicative"];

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

export function normalizeProviderQuote(quote) {
  if (!quote || typeof quote !== "object" || Array.isArray(quote)) {
    throw new TypeError("Market provider returned a quote with an invalid shape.");
  }

  const price = finiteNumber(quote.price);
  const change = finiteNumber(quote.change);
  const percentageChange = finiteNumber(quote.percentageChange);
  const asOf =
    typeof quote.asOf === "string" ? Date.parse(quote.asOf) : Number.NaN;
  const volume = quote.volume == null ? null : finiteNumber(quote.volume);

  if (
    typeof quote.assetId !== "string" ||
    !MARKET_ASSETS.some((asset) => asset.id === quote.assetId) ||
    price === null ||
    change === null ||
    percentageChange === null ||
    typeof quote.currency !== "string" ||
    !/^[A-Z]{3}$/.test(quote.currency) ||
    !QUOTE_DATA_STATUSES.includes(quote.dataStatus) ||
    !Number.isFinite(asOf) ||
    typeof quote.source !== "string" ||
    !quote.source.trim() ||
    (quote.volume != null && volume === null)
  ) {
    throw new TypeError("Market provider returned an invalid or incomplete quote.");
  }

  if (volume !== null && volume < 0) {
    throw new TypeError("Market provider returned invalid change or volume data.");
  }

  return {
    assetId: quote.assetId,
    price,
    change,
    percentageChange,
    currency: quote.currency,
    volume,
    dataStatus: quote.dataStatus,
    asOf: new Date(asOf).toISOString(),
    source: quote.source.trim(),
  };
}

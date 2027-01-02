"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  ChartCandlestick,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Database,
  Globe2,
  Newspaper,
  Search,
  ShieldAlert,
  WalletCards,
  X,
} from "lucide-react";
import { MARKET_ASSETS, MARKET_CATEGORIES } from "../../lib/market-data";

const WATCHLIST_KEY = "rao-trade-market-watchlist-v1";
const WATCHLIST_CHANGE_EVENT = "rao-trade-watchlist-change";
const EMPTY_WATCHLIST = Object.freeze([]);
const EMPTY_WATCHLIST_SNAPSHOT = Object.freeze({
  assets: EMPTY_WATCHLIST,
  error: false,
});
const INVALID_WATCHLIST_SNAPSHOT = Object.freeze({
  assets: EMPTY_WATCHLIST,
  error: true,
});
let cachedWatchlistValue;
let cachedWatchlistSnapshot = EMPTY_WATCHLIST_SNAPSHOT;

function getWatchlistSnapshot() {
  if (typeof window === "undefined") return EMPTY_WATCHLIST_SNAPSHOT;

  let saved;
  try {
    saved = window.localStorage.getItem(WATCHLIST_KEY);
  } catch {
    return INVALID_WATCHLIST_SNAPSHOT;
  }

  if (!saved) return EMPTY_WATCHLIST_SNAPSHOT;
  if (saved === cachedWatchlistValue) return cachedWatchlistSnapshot;

  cachedWatchlistValue = saved;
  try {
    const assets = JSON.parse(saved);
    if (
      !Array.isArray(assets) ||
      assets.some(
        (id) =>
          typeof id !== "string" ||
          !MARKET_ASSETS.some((asset) => asset.id === id),
      )
    ) {
      throw new TypeError("Saved watchlist has an invalid format.");
    }
    cachedWatchlistSnapshot = { assets, error: false };
  } catch {
    cachedWatchlistSnapshot = INVALID_WATCHLIST_SNAPSHOT;
  }

  return cachedWatchlistSnapshot;
}

function subscribeToWatchlist(onChange) {
  window.addEventListener("storage", onChange);
  window.addEventListener(WATCHLIST_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(WATCHLIST_CHANGE_EVENT, onChange);
  };
}

function notifyWatchlistChanged() {
  window.dispatchEvent(new Event(WATCHLIST_CHANGE_EVENT));
}

const statusLabel = {
  realtime: "Real-time",
  delayed: "Delayed",
  indicative: "Indicative",
  sample: "Sample only · not live",
};

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 4,
  }).format(value);
}

function QuoteValue({ quote }) {
  if (!quote) {
    return (
      <span className="text-xs font-medium text-slate-500">
        Quote unavailable
      </span>
    );
  }

  const positive = quote.change >= 0;
  const ChangeIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <span className="flex flex-col items-end gap-1">
      <span className="text-sm font-bold text-slate-100">
        {quote.currency} {formatNumber(quote.price)}
      </span>
      <span
        className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
          positive ? "text-emerald-300" : "text-rose-300"
        }`}
      >
        <ChangeIcon size={13} />
        {positive ? "+" : ""}
        {formatNumber(quote.percentageChange)}%
      </span>
      <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
        {statusLabel[quote.dataStatus]}
      </span>
      {quote.volume != null && (
        <span className="text-[10px] text-slate-500">
          Vol {formatNumber(quote.volume)}
        </span>
      )}
    </span>
  );
}

function DataUnavailable({ title, description, icon: Icon = Database }) {
  return (
    <div className="rounded-xl border border-dashed border-white/15 bg-white/[.025] px-5 py-8">
      <Icon size={19} className="text-slate-500" />
      <h3 className="mt-3 text-sm font-semibold text-slate-200">{title}</h3>
      <p className="mt-1.5 max-w-lg text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function MarketTerminal() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const watchlistSnapshot = useSyncExternalStore(
    subscribeToWatchlist,
    getWatchlistSnapshot,
    () => EMPTY_WATCHLIST_SNAPSHOT,
  );
  const watchlist = watchlistSnapshot.assets;
  const [selectedAssetId, setSelectedAssetId] = useState(MARKET_ASSETS[0].id);
  const [feed, setFeed] = useState({
    status: "checking",
    message: "Checking the market data service.",
    quotes: [],
  });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/market/snapshot", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          setFeed({
            status: result.status || "unavailable",
            message:
              result.message ||
              "The configured market data service is unavailable.",
            quotes: [],
          });
          return;
        }
        setFeed(result);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setFeed({
            status: "unreachable",
            message:
              "The market data API could not be reached. Quotes remain hidden.",
            quotes: [],
          });
        }
      });

    return () => controller.abort();
  }, []);

  const quotes = useMemo(
    () => (Array.isArray(feed.quotes) ? feed.quotes : []),
    [feed.quotes],
  );
  const quoteByAsset = useMemo(
    () => new Map(quotes.map((quote) => [quote.assetId, quote])),
    [quotes],
  );
  const selectedAsset =
    MARKET_ASSETS.find((asset) => asset.id === selectedAssetId) ||
    MARKET_ASSETS[0];
  const selectedQuote = quoteByAsset.get(selectedAsset.id);

  const filteredAssets = MARKET_ASSETS.filter((asset) => {
    const matchesCategory =
      category === "all" ||
      (category === "watchlist"
        ? watchlist.includes(asset.id)
        : asset.category === category);
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${asset.symbol} ${asset.name} ${asset.venue}`
        .toLowerCase()
        .includes(query);
    return matchesCategory && matchesSearch;
  });

  const movers = quotes
    .filter((quote) => quote.dataStatus !== "sample")
    .filter((quote) => Number.isFinite(quote.percentageChange))
    .sort((left, right) => right.percentageChange - left.percentageChange);
  const gainers = movers.filter((quote) => quote.percentageChange > 0).slice(0, 3);
  const losers = movers.filter((quote) => quote.percentageChange < 0).slice(-3).reverse();

  function toggleWatchlist(assetId) {
    const updated = watchlist.includes(assetId)
      ? watchlist.filter((id) => id !== assetId)
      : [...watchlist, assetId];

    try {
      window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
      notifyWatchlistChanged();
      setNotice("Watchlist saved on this device only; it is not an account.");
    } catch {
      setNotice(
        "The watchlist could not be saved in this browser. No data was sent to a server.",
      );
    }
  }

  function renderMovers(items, title, positive) {
    return (
      <section className="rounded-2xl border border-white/[.08] bg-[#101a29] p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
          <span
            className={`grid h-8 w-8 place-items-center rounded-lg ${
              positive
                ? "bg-emerald-400/10 text-emerald-300"
                : "bg-rose-400/10 text-rose-300"
            }`}
          >
            {positive ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
          </span>
        </div>
        {items.length ? (
          <ul className="mt-4 divide-y divide-white/[.06]">
            {items.map((quote) => {
              const asset = MARKET_ASSETS.find(
                (item) => item.id === quote.assetId,
              );
              if (!asset) return null;
              return (
                <li
                  key={quote.assetId}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span>
                    <span className="block text-xs font-bold text-white">
                      {asset.symbol}
                    </span>
                    <span className="mt-1 block text-[10px] text-slate-500">
                      {asset.name}
                    </span>
                  </span>
                  <QuoteValue quote={quote} />
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-xs leading-5 text-slate-500">
            No verified mover data is available until a licensed provider is
            connected.
          </p>
        )}
      </section>
    );
  }

  return (
    <div className="bg-[#080d17] text-slate-100">
      <section className="relative isolate overflow-hidden border-b border-white/[.06]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_0%,rgba(16,185,129,.14),transparent_35%),radial-gradient(ellipse_at_15%_100%,rgba(59,130,246,.10),transparent_40%)]"
        />
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-11 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10 lg:pt-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-emerald-200">
              <Activity size={13} /> RAO TRADE · Market information
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-6xl">
              Markets in focus.
              <br />
              <span className="text-emerald-300">Clarity before action.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Explore market categories, build a device-only watchlist, and
              learn about market risk. RAO TRADE is a market-information and
              education interface—not a broker or exchange.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#markets"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-300 px-4 text-sm font-bold text-[#07121b] transition hover:bg-emerald-200"
              >
                Explore markets <ArrowRight size={15} />
              </a>
              <Link
                href="/learn/"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-white transition hover:bg-white/[.06]"
              >
                Trading education <ChevronRight size={15} />
              </Link>
            </div>
          </div>

          <div
            className={`mt-10 flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
              feed.status === "demo"
                ? "border-sky-300/20 bg-sky-300/[.055]"
                : "border-amber-300/20 bg-amber-300/[.055]"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                  feed.status === "demo"
                    ? "bg-sky-300/10 text-sky-200"
                    : "bg-amber-300/10 text-amber-200"
                }`}
              >
                <Clock3 size={16} />
              </span>
              <div>
                <p
                  className={`text-sm font-bold ${
                    feed.status === "demo" ? "text-sky-100" : "text-amber-100"
                  }`}
                >
                  {feed.status === "demo"
                    ? "Demo sample data only — not live"
                    : "Market feed not connected"}
                </p>
                <p
                  className={`mt-1 max-w-2xl text-xs leading-5 ${
                    feed.status === "demo"
                      ? "text-sky-100/70"
                      : "text-amber-100/70"
                  }`}
                >
                  {feed.message}
                </p>
              </div>
            </div>
            <span
              className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] ${
                feed.status === "demo"
                  ? "border-sky-200/20 text-sky-100"
                  : "border-amber-200/20 text-amber-100"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  feed.status === "demo" ? "bg-sky-300" : "bg-amber-300"
                }`}
              />
              {feed.status === "demo"
                ? "Sample only"
                : feed.status === "checking"
                  ? "Checking"
                  : "Unavailable"}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe2,
              title: "Global coverage",
              detail: "Indian & US listings, subject to data access",
            },
            {
              icon: CircleDollarSign,
              title: "Multiple asset classes",
              detail: "Stocks, crypto, commodities, indices and FX",
            },
            {
              icon: Database,
              title: "Source-aware quotes",
              detail: "Feed source, status and time shown when available",
            },
            {
              icon: ShieldAlert,
              title: "No trading execution",
              detail: "Information and education only",
            },
          ].map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="rounded-xl border border-white/[.08] bg-[#0d1522] p-5"
            >
              <Icon size={19} className="text-emerald-300" />
              <h2 className="mt-4 text-sm font-bold text-white">{title}</h2>
              <p className="mt-1.5 text-xs leading-5 text-slate-500">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="markets"
        className="scroll-mt-28 mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              Market dashboard
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Browse instruments
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Sample values are illustrative only. Current prices and charts
              require a connected, verified provider.
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, symbol or venue"
              aria-label="Search market instruments"
              className="h-11 w-full rounded-lg border border-white/10 bg-[#101a29] pl-10 pr-10 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/50"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear market search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div
          id="categories"
          className="scroll-mt-28 mt-6 flex gap-2 overflow-x-auto pb-2"
          aria-label="Filter market categories"
        >
          {MARKET_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`shrink-0 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition ${
                category === item.id
                  ? "border-emerald-300/40 bg-emerald-300/10 text-emerald-200"
                  : "border-white/[.08] bg-[#0d1522] text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={category === "watchlist"}
            onClick={() => setCategory("watchlist")}
            className={`shrink-0 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition ${
              category === "watchlist"
                ? "border-emerald-300/40 bg-emerald-300/10 text-emerald-200"
                : "border-white/[.08] bg-[#0d1522] text-slate-400 hover:text-white"
            }`}
          >
            My watchlist
          </button>
        </div>

        {(notice || watchlistSnapshot.error) && (
          <p role="status" className="mt-3 text-xs leading-5 text-amber-200">
            {watchlistSnapshot.error
              ? "Your device watchlist could not be read. It may be unavailable or contain invalid saved data."
              : notice}
          </p>
        )}

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/[.08] bg-[#0d1522]">
          <div className="hidden grid-cols-[minmax(180px,1.3fr)_1fr_1fr_1fr_auto] gap-4 border-b border-white/[.07] px-5 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-slate-500 sm:grid">
            <span>Instrument</span>
            <span>Market</span>
            <span className="text-right">Price</span>
            <span className="text-right">Change</span>
            <span className="w-9" />
          </div>
          {filteredAssets.length ? (
            <ul className="divide-y divide-white/[.06]">
              {filteredAssets.map((asset) => {
                const quote = quoteByAsset.get(asset.id);
                const saved = watchlist.includes(asset.id);
                return (
                  <li key={asset.id}>
                    <div className="grid grid-cols-1 gap-3 px-4 py-4 transition hover:bg-white/[.025] sm:grid-cols-[minmax(180px,1.3fr)_1fr_1fr_1fr_auto] sm:items-center sm:gap-4 sm:px-5">
                      <button
                        type="button"
                        onClick={() => setSelectedAssetId(asset.id)}
                        className="flex min-w-0 items-center gap-3 text-left"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[.08] bg-[#121e2d] text-[10px] font-black text-emerald-200">
                          {asset.symbol.slice(0, 4)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-slate-100">
                            {asset.symbol}
                          </span>
                          <span className="mt-1 block truncate text-xs text-slate-500">
                            {asset.name}
                          </span>
                        </span>
                      </button>
                      <span className="flex items-center justify-between text-xs text-slate-400 sm:block">
                        <span className="sm:hidden">Market</span>
                        <span>{asset.venue}</span>
                      </span>
                      <span className="flex items-center justify-between text-xs text-slate-400 sm:justify-end">
                        <span className="sm:hidden">Price</span>
                        <QuoteValue quote={quote} />
                      </span>
                      <span className="flex items-center justify-between text-xs text-slate-400 sm:justify-end">
                        <span className="sm:hidden">Quote status</span>
                        <span>
                          {quote
                            ? statusLabel[quote.dataStatus]
                            : "Unavailable"}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWatchlist(asset.id)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${asset.symbol} from watchlist`
                            : `Add ${asset.symbol} to watchlist`
                        }
                        className={`grid h-9 w-9 place-items-center rounded-lg border transition ${
                          saved
                            ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-200"
                            : "border-white/[.08] text-slate-500 hover:text-white"
                        }`}
                      >
                        <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-5 py-10 text-center">
              <p className="text-sm font-semibold text-slate-300">
                {category === "watchlist"
                  ? "Your device watchlist is empty."
                  : "No instruments match this search."}
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {category === "watchlist"
                  ? "Use the bookmark icon on an instrument to save it in this browser."
                  : "Try another name or symbol."}
              </p>
            </div>
          )}
        </div>
        <p className="mt-3 text-[11px] leading-5 text-slate-500">
          Instrument names are for navigation only; listing does not indicate
          availability for trading or any recommendation.
        </p>
      </section>

      <section className="border-y border-white/[.06] bg-[#0a111c]">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-10">
          <div className="rounded-2xl border border-white/[.08] bg-[#101a29] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">
                  Price history
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white">
                  {selectedAsset.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedAsset.symbol} · {selectedAsset.venue}
                </p>
              </div>
              <ChartCandlestick size={20} className="text-emerald-300" />
            </div>
            <div className="mt-5 grid min-h-[190px] place-items-center rounded-xl border border-white/[.06] bg-[#0b1320] p-5 text-center">
              <div>
                <Activity size={23} className="mx-auto text-slate-600" />
                <p className="mt-3 text-sm font-semibold text-slate-300">
                  Chart data unavailable
                </p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
                  A licensed feed is required before price history, volume and
                  chart intervals can be displayed.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500">
              <span>
                {selectedQuote
                  ? `${statusLabel[selectedQuote.dataStatus]} · ${selectedQuote.source}`
                  : "No quote source"}
              </span>
              <span>
                {selectedQuote?.asOf
                  ? `As of ${new Date(selectedQuote.asOf).toLocaleString()}`
                  : selectedQuote?.dataStatus === "sample"
                    ? "Illustrative sample · no live timestamp"
                    : "Volume unavailable"}
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {renderMovers(gainers, "Top gainers", true)}
            {renderMovers(losers, "Top losers", false)}
            <div className="sm:col-span-2">
              <DataUnavailable
                icon={Activity}
                title="Trending assets unavailable"
                description="Trending rankings require a connected provider and a documented ranking method. No popularity or performance ranking is being invented."
              />
            </div>
            <div className="sm:col-span-2">
              <DataUnavailable
                icon={Newspaper}
                title="Financial news feed not connected"
                description="Headlines and market commentary will be shown only when a source is configured and its content rights are confirmed."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              Featured digital assets
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Bitcoin and Ethereum
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Asset references only · no exchange or wallet service
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {["bitcoin", "ethereum"].map((assetId) => {
            const asset = MARKET_ASSETS.find((item) => item.id === assetId);
            const quote = quoteByAsset.get(assetId);
            return (
              <article
                key={assetId}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/[.08] bg-[#0d1522] p-5 sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[.08] bg-[#121e2d] text-xs font-black text-emerald-200">
                    {asset.symbol}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-white">
                      {asset.name}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Digital asset · {asset.symbol}
                    </span>
                  </span>
                </div>
                <QuoteValue quote={quote} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              Platform tools
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Useful tools, responsibly scoped.
            </h2>
          </div>
          <p className="max-w-lg text-xs leading-5 text-slate-500">
            Account, alert and portfolio features require a secure identity
            service and database. They are not enabled in this build.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Bookmark,
              title: "Device watchlist",
              detail:
                "Save instruments in this browser. This does not sync or create an account.",
            },
            {
              icon: Bell,
              title: "Price alerts",
              detail:
                "Inactive until a provider feed, server-side scheduler and delivery channel are configured.",
            },
            {
              icon: WalletCards,
              title: "Portfolio tracker",
              detail:
                "Not active. No brokerage account, positions or funds are connected.",
            },
          ].map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/[.08] bg-[#0d1522] p-5"
            >
              <Icon size={19} className="text-emerald-300" />
              <h3 className="mt-4 text-sm font-bold text-white">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:px-10">
        <div className="grid gap-4 rounded-2xl border border-rose-300/15 bg-rose-300/[.045] p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-300/10 text-rose-200">
            <ShieldAlert size={20} />
          </span>
          <div>
            <h2 className="text-sm font-bold text-rose-100">
              Market and investment risk
            </h2>
            <p className="mt-1 text-xs leading-5 text-rose-100/65">
              Investing and trading can result in loss, including loss of
              principal. Information on this site is not investment advice or a
              recommendation to transact.
            </p>
          </div>
          <Link
            href="/risk-disclosure/"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-rose-100 hover:text-white"
          >
            Read disclosures <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
          <Link href="/crypto-risk-disclosure/" className="hover:text-slate-300">
            Crypto risk
          </Link>
          <Link href="/market-data-disclaimer/" className="hover:text-slate-300">
            Market data disclaimer
          </Link>
          <Link href="/privacy-policy/" className="hover:text-slate-300">
            Privacy
          </Link>
          <Link href="/terms-and-conditions/" className="hover:text-slate-300">
            Terms
          </Link>
        </div>
      </section>
    </div>
  );
}

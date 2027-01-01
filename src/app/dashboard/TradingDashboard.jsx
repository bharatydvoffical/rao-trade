"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  CandlestickChart,
  ChartNoAxesCombined,
  Clock3,
  LayoutDashboard,
  LogOut,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import {
  DEMO_NAME_STORAGE_KEY,
  DEMO_SESSION_STORAGE_KEY,
  getDemoStorageSnapshot,
  getServerDemoStorageSnapshot,
  notifyDemoStorageChanged,
  parsePracticeAmount,
  parsePracticeOrders,
  savePracticeOrders,
  subscribeToDemoStorage,
} from "../../../lib/demo-practice.mjs";

const markets = [
  { symbol: "NIFTY 50", category: "INDEX · NSE", price: "24,188.65", change: "+0.42%", positive: true },
  { symbol: "BANK NIFTY", category: "INDEX · NSE", price: "51,340.20", change: "+0.28%", positive: true },
  { symbol: "GOLD", category: "COMMODITY · MCX", price: "72,485.00", change: "-0.08%", positive: false },
  { symbol: "EUR / USD", category: "CURRENCY · FX", price: "1.1742", change: "+0.11%", positive: true },
];

const tabs = [
  ["Overview", LayoutDashboard],
  ["Trade", CandlestickChart],
  ["Portfolio", WalletCards],
  ["Activity", Activity],
  ["Learn", BookOpen],
];

const lessons = [
  ["Market fundamentals", "Understand instruments, quotes, and order types."],
  ["Read charts with context", "Explore candlesticks, trends, and price zones."],
  ["Build risk awareness", "Study position sizing and planning in a demo setting."],
];

const chartBars = [38, 46, 42, 55, 51, 63, 56, 72, 66, 79, 73, 88, 82, 95, 89, 97, 92, 100];

function PriceChange({ positive, children }) {
  return (
    <span className={`text-xs font-bold ${positive ? "text-emerald-700" : "text-rose-600"}`}>
      {children}
    </span>
  );
}

function MarketChart({ market }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">{market.category}</p>
          <h2 className="mt-2 text-xl font-black text-slate-950">{market.symbol}</h2>
        </div>
        <div className="text-right">
          <p className="text-xl font-black text-slate-950">{market.price}</p>
          <PriceChange positive={market.positive}>{market.change}</PriceChange>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl bg-[#f7f9fc] p-3 sm:p-5">
        <div className="relative h-56 sm:h-72">
          <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((line) => (
              <div key={line} className="border-t border-dashed border-slate-200" />
            ))}
          </div>
          <div className="relative flex h-full items-end gap-1.5 px-1 sm:gap-2">
            {chartBars.map((height, index) => (
              <span
                key={index}
                className={`flex-1 rounded-t-sm ${index % 4 === 0 ? "bg-rose-400/80" : "bg-emerald-500/80"}`}
                style={{ height: `${height}%` }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        <div className="mt-3 flex justify-between text-[10px] font-semibold text-slate-400">
          <span>09:30</span><span>11:00</span><span>12:30</span><span>Illustrative timeline</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">Illustrative chart and sample quote — not live market data.</p>
    </section>
  );
}

function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
      <Activity size={25} className="mx-auto text-slate-400" />
      <h2 className="mt-4 font-bold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
      {action}
    </div>
  );
}

export default function TradingDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [selectedMarketIndex, setSelectedMarketIndex] = useState(0);
  const [amount, setAmount] = useState("500");
  const [feedback, setFeedback] = useState(null);
  const storageSnapshot = useSyncExternalStore(
    subscribeToDemoStorage,
    getDemoStorageSnapshot,
    getServerDemoStorageSnapshot,
  );
  const demoState = JSON.parse(storageSnapshot);
  const isDemoSession = demoState.demoSession === "true";
  const displayName = demoState.displayName || "Trader";
  let practiceOrders = [];
  let historyError = demoState.storageError
    ? "Browser storage is unavailable. Demo activity cannot be saved."
    : "";

  useEffect(() => {
    if (!isDemoSession) {
      window.location.replace("/login/");
    }
  }, [isDemoSession]);

  if (!historyError) {
    try {
      practiceOrders = parsePracticeOrders(demoState.practiceOrders);
    } catch {
      historyError = "Saved demo history is invalid. Clear this site's browser storage to reset it.";
    }
  }

  const selectedMarket = markets[selectedMarketIndex];

  function placePracticeOrder(side) {
    const parsedAmount = parsePracticeAmount(amount);
    if (parsedAmount === null) {
      setFeedback({ type: "error", message: "Enter a practice amount greater than zero." });
      return;
    }

    const order = {
      id: `${Date.now()}-${practiceOrders.length}`,
      side,
      symbol: selectedMarket.symbol,
      amount: parsedAmount,
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    };

    try {
      savePracticeOrders(window.localStorage, [order, ...practiceOrders]);
      notifyDemoStorageChanged();
    } catch {
      setFeedback({
        type: "error",
        message: "Practice activity could not be saved in this browser. No order was sent to a broker.",
      });
      return;
    }

    setFeedback({ type: "success", message: `${side} practice activity saved in this browser. No order was sent to a broker.` });
  }

  function logOut() {
    window.localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
    window.localStorage.removeItem(DEMO_NAME_STORAGE_KEY);
    window.location.href = "/";
  }

  if (!isDemoSession) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 text-sm font-semibold text-slate-600">
        Loading demo workspace…
      </main>
    );
  }

  const renderNavigation = (mobile = false) => (
    <nav
      aria-label={mobile ? "Dashboard tabs" : "Dashboard navigation"}
      className={mobile ? "flex gap-2 overflow-x-auto px-4 py-3 lg:hidden" : "grid gap-1"}
    >
      {tabs.map(([label, Icon]) => (
        <button
          key={label}
          type="button"
          aria-pressed={activeTab === label}
          onClick={() => {
            setActiveTab(label);
            setFeedback(null);
          }}
          className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
            mobile
              ? activeTab === label
                ? "border border-blue-200 bg-blue-50 text-blue-700"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              : activeTab === label
                ? "h-11 bg-blue-50 text-blue-700"
                : "h-11 text-slate-600 hover:bg-slate-50 hover:text-slate-950"
          }`}
        >
          <Icon size={17} />{label}
        </button>
      ))}
    </nav>
  );

  const renderOrderRows = (orders) => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left">
        <thead>
          <tr className="border-b border-slate-100 text-[11px] uppercase tracking-[.12em] text-slate-500">
            <th className="px-4 py-3 font-bold">Side</th>
            <th className="px-4 py-3 font-bold">Instrument</th>
            <th className="px-4 py-3 font-bold">Practice amount</th>
            <th className="px-4 py-3 font-bold">Time</th>
            <th className="px-4 py-3 font-bold">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-slate-100 text-sm last:border-0">
              <td className={`px-4 py-4 font-bold ${order.side === "BUY" ? "text-emerald-700" : "text-rose-600"}`}>{order.side}</td>
              <td className="px-4 py-4 font-semibold text-slate-900">{order.symbol}</td>
              <td className="px-4 py-4 text-slate-600">₹{order.amount.toLocaleString("en-IN")}</td>
              <td className="px-4 py-4 text-slate-600">{order.time}</td>
              <td className="px-4 py-4"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase text-blue-700">Local demo</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Rao Trade home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-white"><ChartNoAxesCombined size={21} /></span>
            <span>
              <span className="block text-sm font-black tracking-[.12em]">RAO TRADE</span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.14em] text-slate-500">Practice workspace</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.1em] text-amber-800 sm:inline-flex">
              Simulation only
            </span>
            <span className="hidden text-sm font-semibold text-slate-600 sm:inline">{displayName}</span>
            <button
              type="button"
              onClick={logOut}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <LogOut size={16} /><span className="hidden sm:inline">Exit demo</span>
            </button>
          </div>
        </div>
        <div className="border-t border-slate-100 lg:hidden">{renderNavigation(true)}</div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-70px)] max-w-[1600px] lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="hidden border-r border-slate-200 bg-white p-4 lg:block">
          <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-[.16em] text-slate-400">Workspace</p>
          {renderNavigation()}
          <div className="mt-8 rounded-2xl bg-blue-50 p-4">
            <p className="text-xs font-bold text-blue-900">Demo environment</p>
            <p className="mt-2 text-xs leading-5 text-blue-800">
              Quotes and charts are illustrative. No live orders, deposits, or withdrawals.
            </p>
          </div>
        </aside>

        <section className="min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">Practice workspace</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{activeTab}</h1>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-200/70 px-3 py-2 text-xs font-semibold text-slate-600">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> Sample market data
            </span>
          </div>

          {(feedback || historyError) && (
            <p
              role={historyError || feedback?.type === "error" ? "alert" : "status"}
              className={`mb-5 rounded-xl px-4 py-3 text-sm leading-6 ${
                historyError || feedback?.type === "error" ? "bg-rose-50 text-rose-800" : "bg-blue-50 text-blue-800"
              }`}
            >
              {historyError || feedback?.message}
            </p>
          )}

          {activeTab === "Overview" && (
            <div className="grid gap-5">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Demo balance", "₹10,000.00", WalletCards],
                  ["Practice orders", String(practiceOrders.length), Activity],
                  ["Watchlist", String(markets.length), TrendingUp],
                ].map(([label, value, Icon]) => (
                  <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-500">{label}</p>
                      <Icon size={19} className="text-blue-700" />
                    </div>
                    <p className="mt-4 text-2xl font-black text-slate-950">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">Practice account · not real funds</p>
                  </article>
                ))}
              </div>

              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
                <MarketChart market={selectedMarket} />
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-black text-slate-950">Watchlist</h2>
                      <p className="mt-1 text-xs text-slate-500">Illustrative sample quotes</p>
                    </div>
                    <BarChart3 size={19} className="text-blue-700" />
                  </div>
                  <div className="mt-4 divide-y divide-slate-100">
                    {markets.map((market, index) => (
                      <button
                        key={market.symbol}
                        type="button"
                        onClick={() => setSelectedMarketIndex(index)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2 py-4 text-left transition hover:bg-slate-50 ${
                          index === selectedMarketIndex ? "bg-blue-50/70" : ""
                        }`}
                      >
                        <span>
                          <span className="block text-sm font-bold text-slate-900">{market.symbol}</span>
                          <span className="mt-1 block text-[10px] font-semibold text-slate-500">{market.category}</span>
                        </span>
                        <span className="text-right">
                          <span className="block text-sm font-bold text-slate-800">{market.price}</span>
                          <PriceChange positive={market.positive}>{market.change}</PriceChange>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h2 className="font-black text-slate-950">Recent practice activity</h2>
                    <p className="mt-1 text-xs text-slate-500">Saved in this browser until its site data is cleared.</p>
                  </div>
                  <button type="button" onClick={() => setActiveTab("Activity")} className="text-xs font-bold text-blue-700 hover:text-blue-900">
                    View all
                  </button>
                </div>
                {practiceOrders.length ? renderOrderRows(practiceOrders.slice(0, 5)) : (
                  <p className="px-5 py-8 text-center text-sm text-slate-500">No practice orders yet. Open Trade to try a simulated order.</p>
                )}
              </section>
            </div>
          )}

          {activeTab === "Trade" && (
            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div className="grid gap-5">
                <div className="flex flex-wrap gap-2">
                  {markets.map((market, index) => (
                    <button
                      key={market.symbol}
                      type="button"
                      onClick={() => setSelectedMarketIndex(index)}
                      aria-pressed={index === selectedMarketIndex}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                        index === selectedMarketIndex
                          ? "border-blue-700 bg-blue-700 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
                      }`}
                    >
                      {market.symbol}
                    </button>
                  ))}
                </div>
                <MarketChart market={selectedMarket} />
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="border-b border-slate-100 px-5 py-4">
                    <h2 className="font-black text-slate-950">Practice orders</h2>
                  </div>
                  {practiceOrders.length ? renderOrderRows(practiceOrders) : (
                    <p className="px-5 py-8 text-center text-sm text-slate-500">Your simulated orders will appear here.</p>
                  )}
                </section>
              </div>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[.15em] text-amber-700">Practice ticket</p>
                    <h2 className="mt-1 text-lg font-black text-slate-950">{selectedMarket.symbol}</h2>
                  </div>
                  <span className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-[10px] font-black uppercase text-amber-800">Simulated</span>
                </div>
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">Sample quote</p>
                  <p className="mt-1 text-xl font-black text-slate-950">{selectedMarket.price}</p>
                  <p className="mt-1 text-[10px] text-slate-500">Illustrative only · not live</p>
                </div>
                <label className="mt-5 grid gap-2 text-sm font-bold text-slate-700">
                  Practice amount (INR)
                  <input
                    type="number"
                    min="1"
                    step="1"
                    inputMode="decimal"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    className="h-12 rounded-xl border border-slate-200 px-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => placePracticeOrder("BUY")} className="h-11 rounded-lg bg-emerald-600 text-sm font-black text-white transition hover:bg-emerald-700">
                    Practice buy
                  </button>
                  <button type="button" onClick={() => placePracticeOrder("SELL")} className="h-11 rounded-lg bg-rose-600 text-sm font-black text-white transition hover:bg-rose-700">
                    Practice sell
                  </button>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
                  This records a local practice activity only. No order is sent to a broker and your demo balance is unchanged.
                </p>
              </section>
            </div>
          )}

          {activeTab === "Portfolio" && (
            <div className="grid gap-5">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Demo balance", "₹10,000.00"],
                  ["Open positions", "0"],
                  ["Practice orders", String(practiceOrders.length)],
                ].map(([label, value]) => (
                  <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-semibold text-slate-500">{label}</p>
                    <p className="mt-3 text-2xl font-black text-slate-950">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">Illustrative demo value</p>
                  </article>
                ))}
              </div>
              <EmptyState
                title="No simulated positions"
                description="Practice orders are logged as learning activity only. This demo does not model fills, holdings, or profit and loss."
                action={<button type="button" onClick={() => setActiveTab("Trade")} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700">Go to practice ticket <ArrowRight size={15} /></button>}
              />
            </div>
          )}

          {activeTab === "Activity" && (
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="font-black text-slate-950">Practice activity</h2>
                <p className="mt-1 text-xs text-slate-500">Activity is stored only in this browser.</p>
              </div>
              {practiceOrders.length ? renderOrderRows(practiceOrders) : (
                <div className="p-5">
                  <EmptyState title="No activity yet" description="Your local practice orders will appear here after you try the demo ticket." />
                </div>
              )}
            </section>
          )}

          {activeTab === "Learn" && (
            <div className="grid gap-4 md:grid-cols-3">
              {lessons.map(([title, description], index) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-sm font-black text-blue-700">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-5 text-lg font-black text-slate-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <Link href="/learn/" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700">Open lesson <ArrowRight size={15} /></Link>
                </article>
              ))}
            </div>
          )}

          <p className="mt-8 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
            <Clock3 size={15} className="mt-0.5 shrink-0" />
            Demo only: sample values are not live quotes. No real orders, funds, withdrawals, or identity documents are processed.
          </p>
        </section>
      </div>
    </main>
  );
}

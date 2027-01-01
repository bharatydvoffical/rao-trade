import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined, ShieldAlert } from "lucide-react";
import { MARKET_ASSETS, MARKET_CATEGORIES } from "../../lib/market-data";
import TradingNavbar from "../components/TradingNavbar";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Market Information Platform",
  description:
    "RAO TRADE is the market information and education brand of GIYANSH GLOBAL SERVICE. Quotes are unavailable until a licensed provider is configured.",
  alternates: { canonical: "/rao-trade/" },
  openGraph: {
    title: "RAO TRADE | Market Information Platform",
    description:
      "Explore market categories and platform limits. No live market data or trade execution is enabled.",
    url: "/rao-trade/",
  },
};

export default function RaoTradePage() {
  const categories = MARKET_CATEGORIES.filter(
    (category) => category.id !== "all",
  );

  return (
    <div className="min-h-screen bg-[#080d17] text-white">
      <TradingNavbar />
      <main>
        <header className="border-b border-white/[.06] bg-[radial-gradient(ellipse_at_82%_0%,rgba(16,185,129,.13),transparent_38%),#0b1220] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              <ChartNoAxesCombined size={14} /> GIYANSH GLOBAL SERVICE
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-6xl">
              RAO TRADE
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              A financial market information and education brand operated under
              GIYANSH GLOBAL SERVICE. Browse supported instrument categories
              and review market risk information.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#markets"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-300 px-4 text-sm font-bold text-[#07121b] transition hover:bg-emerald-200"
              >
                Open market dashboard <ArrowRight size={15} />
              </Link>
              <Link
                href="/risk-disclosure/"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-slate-200 transition hover:bg-white/[.05]"
              >
                Risk disclosure <ShieldAlert size={15} />
              </Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              Information coverage
            </p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Explore market categories
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              These categories identify instruments available for browsing;
              they are not recommendations or claims of trade availability.
              Quotes and charts remain unavailable until a licensed data source
              is connected.
            </p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const count = MARKET_ASSETS.filter(
                (asset) => asset.category === category.id,
              ).length;
              return (
                <article
                  key={category.id}
                  className="rounded-xl border border-white/[.08] bg-[#0d1522] p-5"
                >
                  <h3 className="text-sm font-bold text-slate-100">
                    {category.label}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {count} instrument references · data not connected
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
          <div className="rounded-2xl border border-amber-300/15 bg-amber-300/[.045] p-5 sm:p-7">
            <h2 className="text-sm font-bold text-amber-100">
              Platform status and boundaries
            </h2>
            <ul className="mt-3 grid gap-2 text-xs leading-5 text-amber-100/70 sm:grid-cols-2">
              <li>• No licensed market-data provider is configured.</li>
              <li>• No registration or persistent user account is enabled.</li>
              <li>• No broker, exchange, custody or payment integration is active.</li>
              <li>• No trade execution or investment advice is provided.</li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

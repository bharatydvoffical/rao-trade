import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  ChartNoAxesCombined,
  CircleDollarSign,
  CircleGauge,
  GraduationCap,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "./components/TradingNavbar";

const learningPaths = [
  {
    number: "01",
    icon: BookOpen,
    title: "Market fundamentals",
    description:
      "Learn how exchanges, common instruments, price quotes, and basic order types fit together.",
    topics: ["Markets & instruments", "Quotes & spreads", "Order types"],
  },
  {
    number: "02",
    icon: ChartNoAxesCombined,
    title: "Read charts with context",
    description:
      "Study candlesticks, trends, and price zones as ways to describe market movement—not predict it.",
    topics: ["Candlesticks", "Trend context", "Price zones"],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Build risk awareness",
    description:
      "Explore position sizing and planning in a demo setting, while remembering that losses cannot be eliminated.",
    topics: ["Position sizing", "Potential loss", "Trading plan"],
  },
];

const platformFeatures = [
  ["Simulated practice", "Explore the workspace with virtual funds—no deposits or real trades."],
  ["Structured learning", "Move from market mechanics to chart reading and risk basics."],
  ["Responsible by design", "Learn about uncertainty, discipline, and the risk of loss."],
];

const tradingConcepts = [
  {
    icon: ChartCandlestick,
    title: "Candlesticks",
    description:
      "Each candle summarizes opening, closing, high, and low prices over a selected time interval.",
  },
  {
    icon: MoveHorizontal,
    title: "Support & resistance",
    description:
      "Explore historical price areas where movement slowed or changed. These zones are context, not guarantees.",
  },
  {
    icon: CircleDollarSign,
    title: "Market & limit orders",
    description:
      "A market order seeks the best available price; a limit order sets a price, but may not execute.",
  },
  {
    icon: CircleGauge,
    title: "Risk management",
    description:
      "Study how position size and a plan affect potential losses. Risk controls cannot remove market risk.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden bg-[#08152b] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(29,102,245,.28),transparent_38%),linear-gradient(120deg,#08152b_0%,#102447_100%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.88fr_1.12fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-blue-200">
              <Sparkles size={15} /> Learn. Practice. Grow.
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] tracking-[-.045em] sm:text-5xl lg:text-[62px]">
              Build your trading knowledge with confidence.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Learn market fundamentals, practise with demo tools, and develop
              a thoughtful approach—one step at a time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login/"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500"
              >
                Start learning <ArrowRight size={17} />
              </Link>
              <a
                href="#learning"
                className="inline-flex h-13 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore the lessons
              </a>
            </div>
            <p className="mt-5 text-xs leading-5 text-slate-400">
              Educational content and simulated practice only. No live trading
              or investment advice.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="absolute -inset-5 rounded-[36px] bg-blue-500/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0d1b31] p-2 shadow-[0_32px_90px_rgba(0,0,0,.4)] sm:rounded-[30px] sm:p-3">
              <Image
                src="/trading-market.svg"
                alt="Illustrative trading practice screen with a candlestick chart and market overview"
                width={1200}
                height={820}
                priority
                className="h-auto w-full rounded-[18px]"
              />
              <span className="absolute left-5 top-5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-emerald-200 sm:left-7 sm:top-7">
                Practice mode
              </span>
            </div>
            <div className="absolute -bottom-5 right-3 rounded-2xl border border-white/10 bg-[#122440] px-4 py-3 shadow-xl sm:-bottom-6 sm:right-8 sm:px-5 sm:py-4">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Learn at your pace</p>
              <p className="mt-1 text-sm font-bold text-white">A calmer way to get started</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Rao Trade learning benefits" className="relative z-10 -mt-1 bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {platformFeatures.map(([title, description], index) => (
            <article
              key={title}
              className={`flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,.05)] sm:p-6 ${
                index === 1 ? "md:border-x-0 md:rounded-none" : ""
              }`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                {index === 0 ? <CircleDollarSign size={21} /> : index === 1 ? <GraduationCap size={21} /> : <ShieldCheck size={21} />}
              </span>
              <div>
                <h2 className="font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-blue-700">A better place to begin</p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-.035em] text-slate-950 sm:text-4xl">
              Trading education, without the noise.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Rao Trade offers a clear introduction to market mechanics, chart
              analysis, and risk awareness. Learn the language of trading first,
              then explore concepts using a simulated practice space.
            </p>
            <Link href="/login/" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
              Explore your practice account <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-[#0b1930] p-7 text-white sm:row-span-2 sm:p-8">
              <ChartNoAxesCombined size={29} className="text-blue-300" />
              <h3 className="mt-8 text-2xl font-black">Learn by understanding</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Explore how charts work and how market decisions can be
                approached with care.
              </p>
              <div className="mt-8 flex h-24 items-end gap-2" aria-hidden="true">
                {[36, 54, 43, 68, 59, 78, 70, 94, 82, 100].map((height, index) => (
                  <span
                    key={index}
                    className={`flex-1 rounded-t-sm ${index % 3 === 0 ? "bg-emerald-400/80" : "bg-blue-400/80"}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <BookOpen size={24} className="text-blue-700" />
              <h3 className="mt-5 font-bold">Structured lessons</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Make progress through bite-sized topics.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <ShieldCheck size={24} className="text-blue-700" />
              <h3 className="mt-5 font-bold">Risk-first mindset</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Keep responsible choices at the centre.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="learning" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.18em] text-blue-700">Your learning path</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-.035em] text-slate-950 sm:text-4xl">Start with the essentials</h2>
            <p className="mt-4 leading-7 text-slate-600">A step-by-step foundation, from how markets work to responsible demo practice.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {learningPaths.map(({ number, icon: Icon, title, description, topics }) => (
              <article key={number} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={23} /></span>
                  <span className="text-sm font-black tracking-[.12em] text-slate-300">{number}</span>
                </div>
                <h3 className="mt-6 text-xl font-black text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <li key={topic} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">{topic}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="concepts" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.18em] text-blue-700">Trading concepts</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-.035em] text-slate-950 sm:text-4xl">
              Understand the ideas behind the charts
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Start with these core topics, explained for learning—not as signals or trading advice.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tradingConcepts.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-black text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="practice" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[28px] bg-blue-700 p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:p-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-blue-200">Simulated trading</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">Put your learning into practice—without real money.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-blue-100">
              Explore market concepts with a virtual balance. Demo activity is
              simulated; no real trades, deposits, or payouts are processed.
            </p>
          </div>
          <Link href="/login/" className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-blue-800 transition hover:bg-blue-50">
            Open demo workspace <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="bg-[#08152b] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_.7fr_.7fr] md:py-16 lg:px-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white">
                <ChartNoAxesCombined size={22} strokeWidth={2.3} />
              </span>
              <span className="text-sm font-black tracking-[.12em]">RAO TRADE</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Clear, approachable education for understanding markets and
              practising with simulated tools.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <nav className="mt-4 grid justify-items-start gap-3" aria-label="Footer navigation">
              {[
                ["About", "#about"],
                ["Learning path", "#learning"],
                ["Trading concepts", "#concepts"],
                ["Practice", "#practice"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="text-sm text-slate-300 transition hover:text-white">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Get started</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Explore the demo workspace and learn at your own pace.
            </p>
            <Link href="/login/" className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white transition hover:bg-blue-500">
              Open demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p className="text-xs leading-5 text-slate-400">
              Educational content and simulated tools only. Trading involves risk;
              this is not financial or investment advice.
            </p>
            <p className="shrink-0 text-xs text-slate-400">© {new Date().getFullYear()} Rao Trade</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

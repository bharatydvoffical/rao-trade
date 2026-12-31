"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  GraduationCap,
  Menu,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

const featureLinks = [
  ["Modern platform", BarChart3],
  ["Useful features", Zap],
  ["Easy start", TrendingUp],
  ["Learning center", GraduationCap],
  ["Secure access", ShieldCheck],
  ["Community", Users],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-white text-[#13233a]">
      <header className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-2" aria-label="Rao Trade home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1d66f5] text-sm font-black text-white">RT</span>
            <strong className="text-[19px] tracking-[-.03em]">RAO TRADE</strong>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {[
              ["Platform", "#platform"],
              ["Features", "#features"],
              ["Learn", "#learn"],
              ["About", "#about"],
            ].map(([label, id]) => (
              <a key={id} href={id} className="text-sm font-bold text-[#40516a] transition hover:text-[#1d66f5]">{label}</a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a href="/login" className="h-11 px-4 pt-3 text-sm font-bold text-[#40516a]">Log in</a>
            <a href="/dashboard" className="flex h-11 items-center rounded-full bg-[#1d66f5] px-6 text-sm font-black text-white shadow-[0_8px_24px_rgba(29,102,245,.22)]">
              Start for free
            </a>
          </div>

          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full bg-[#edf3ff] sm:hidden" aria-label="Toggle menu">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#edf1f6] bg-white px-5 py-4 sm:hidden">
            {[
              ["Platform", "#platform"],
              ["Features", "#features"],
              ["Learn", "#learn"],
              ["About", "#about"],
            ].map(([label, id]) => (
              <a key={id} href={id} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-bold text-[#40516a]">{label}</a>
            ))}
          </nav>
        )}
      </header>

      <section className="relative min-h-[680px] overflow-hidden bg-[linear-gradient(135deg,#f1f6ff_0%,#edf3ff_58%,#dce9ff_100%)] pt-[76px]">
        <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full border-[60px] border-white/55" />
        <div className="absolute right-[6%] top-28 h-80 w-80 rounded-full bg-[#1d66f5]/8 blur-3xl" />

        <div className="relative mx-auto grid min-h-[604px] max-w-[1180px] items-center px-5 lg:grid-cols-[1fr_.9fr] lg:px-8">
          <div className="relative z-10 py-14">
            <h1 className="max-w-[620px] text-[48px] font-black leading-[1.02] tracking-[-.055em] text-[#10223d] sm:text-[62px] lg:text-[72px]">
              Build confidence with every market decision
            </h1>
            <p className="mt-6 max-w-[520px] text-base leading-7 text-[#5c6d82] sm:text-lg">
              Explore charts, learn market analysis and practise with a clear, modern trading experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#demo" className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#1d66f5] px-7 text-sm font-black text-white shadow-[0_12px_30px_rgba(29,102,245,.24)]">
                Start for free <ArrowRight size={18} />
              </a>
              <a href="#learn" className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#ccd9ed] bg-white/70 px-7 text-sm font-black text-[#1d66f5]">
                Learn more <ChevronRight size={18} />
              </a>
            </div>
          </div>

          <div className="relative hidden h-full items-end justify-end lg:flex">
            <div className="absolute bottom-10 right-[-70px] h-[420px] w-[520px] rounded-[44px] border-[18px] border-[#d0def7] bg-[#fff] shadow-[0_30px_70px_rgba(54,91,154,.22)]">
              <div className="flex h-full flex-col rounded-[26px] bg-[#f9fbff] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#8a99ab]">Practice account</p>
                    <p className="mt-1 text-xl font-black">₹10,000.00</p>
                  </div>
                  <span className="rounded-full bg-[#def8ea] px-3 py-1.5 text-xs font-black text-[#1c9c64]">+₹240.50</span>
                </div>
                <div className="mt-6 flex h-[260px] items-end gap-2 border-b border-l border-[#dfe7f2] px-3">
                  {[38, 52, 47, 66, 58, 78, 68, 92, 82, 112, 98, 130, 116, 150, 138, 166].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-sm bg-[#1d66f5]" style={{ height, opacity: 0.28 + (index % 5) * 0.14 }} />
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {["EUR/USD", "NIFTY 50", "GOLD"].map((item) => (
                    <div key={item} className="rounded-xl border border-[#e7edf5] bg-white p-3 text-xs font-bold text-[#53657b]">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1180px] px-5 pb-6 lg:px-8">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {featureLinks.map(([label, Icon]) => (
              <a key={label} href="#features" className="flex h-16 items-center justify-center gap-2 rounded-2xl bg-white/85 px-3 text-xs font-black text-[#40516a] shadow-[0_8px_30px_rgba(67,106,169,.08)] sm:h-20 sm:text-sm">
                <Icon size={18} className="text-[#1d66f5]" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 bg-white py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div className="grid h-[320px] place-items-center rounded-[32px] bg-[linear-gradient(135deg,#edf4ff,#dbe8ff)]">
            <div className="relative h-48 w-64">
              <div className="absolute inset-x-8 bottom-0 h-36 rounded-t-[24px] bg-white shadow-[0_20px_50px_rgba(38,80,150,.16)]" />
              <div className="absolute left-1/2 top-6 grid h-32 w-32 -translate-x-1/2 place-items-center rounded-full border-[16px] border-[#1d66f5]/10 bg-white text-[#1d66f5] shadow-xl">
                <TrendingUp size={54} strokeWidth={2.4} />
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#1d66f5]">Rao Trade</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-.04em] sm:text-5xl">
              A clear way to understand the markets
            </h2>
            <p className="mt-5 max-w-[600px] text-base leading-8 text-[#66758a]">
              Learn market concepts, practise chart reading and build a responsible approach through simple educational tools and guided lessons.
            </p>
            <a href="#learn" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-[#cdd9ec] px-6 text-sm font-black text-[#1d66f5]">
              Discover Rao Trade <ChevronRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-[#edf1f6] bg-white py-10">
        <div className="mx-auto grid max-w-[1180px] gap-0 px-5 md:grid-cols-3 lg:px-8">
          {[
            ["Risk-free practice", "Learn with a virtual balance and test market strategies without real-money pressure."],
            ["Clear market tools", "Use simple charts and analysis tools to understand trends, levels and market movement."],
            ["Guided learning", "Follow step-by-step lessons built for beginners and growing market learners."],
          ].map(([title, text], index) => (
            <div
              key={title}
              className={`px-2 py-5 md:px-8 ${index > 0 ? "border-t border-[#edf1f6] md:border-l md:border-t-0" : ""}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#edf4ff] text-sm font-black text-[#1d66f5]">
                  0{index + 1}
                </span>
                <h2 className="text-lg font-black">{title}</h2>
              </div>
              <p className="leading-7 text-[#718096]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="platform" className="scroll-mt-20 bg-[#edf4ff] py-20">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[.18em] text-[#1d66f5]">Modern platform</p>
            <h2 className="mx-auto mt-4 max-w-[760px] text-4xl font-black leading-tight tracking-[-.04em] sm:text-5xl">
              One platform for learning and market analysis
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
            <div className="relative min-h-[410px] overflow-hidden rounded-[32px] bg-[#1d66f5] p-8 text-white">
              <div className="relative z-10 max-w-[390px]">
                <p className="text-sm font-bold text-[#bcd0ff]">Your practice workspace</p>
                <h3 className="mt-3 text-3xl font-black leading-tight">See the market from every angle</h3>
                <p className="mt-4 leading-7 text-[#d7e3ff]">Interactive charts and simple tools help you understand trends and make considered decisions.</p>
              </div>
              <div className="absolute bottom-[-20px] right-[-20px] h-[280px] w-[430px] rounded-tl-[28px] border-[14px] border-[#b8cdf8] bg-[#f8fbff] shadow-2xl">
                <div className="flex h-full items-end gap-3 px-8 pb-8">
                  {[120, 150, 132, 180, 166, 210, 190, 230, 215, 260].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-md bg-[#1d66f5]" style={{ height: height / 1.25, opacity: 0.35 + index * 0.06 }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-[32px] bg-white p-8">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#edf4ff] text-[#1d66f5]"><Smartphone size={24} /></div>
              <h3 className="mt-8 text-2xl font-black">Learn on any device</h3>
              <p className="mt-3 leading-7 text-[#6a798b]">A responsive experience for studying and reviewing the markets wherever you are.</p>
              <a href="#demo" className="mt-7 inline-flex items-center gap-2 text-sm font-black text-[#1d66f5]">Open Rao Trade <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <h2 className="mx-auto max-w-[720px] text-center text-4xl font-black tracking-[-.04em] sm:text-5xl">Simple tools. Useful features.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Risk-free practice", "Explore market scenarios with a virtual balance and no real-money pressure.", "Try now"],
              ["Clear chart tools", "Use simple indicators and review price movement with confidence.", "Learn more"],
              ["Responsible learning", "Understand risk management before exploring live markets.", "Learn more"],
              ["Structured lessons", "Move from market basics to technical analysis step by step.", "Explore"],
              ["Market insights", "Review practical lessons about trends, timing and discipline.", "Read insights"],
              ["Fast support", "Get help when you need guidance with a course or feature.", "Contact us"],
            ].map(([title, text, action]) => (
              <article key={title} className="rounded-[28px] border border-[#edf1f6] bg-[#fbfcff] p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(62,91,140,.10)]">
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 min-h-[72px] leading-7 text-[#718096]">{text}</p>
                <a href="#demo" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#1d66f5]">{action} <ChevronRight size={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="learn" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div id="demo" className="grid items-center gap-8 rounded-[36px] bg-[#13233a] px-7 py-12 text-white sm:px-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-black uppercase tracking-[.18em] text-[#82aaff]">Start learning</p>
              <h2 className="mt-4 max-w-[700px] text-4xl font-black tracking-[-.04em] sm:text-5xl">Ready to build market confidence?</h2>
              <p className="mt-4 max-w-[620px] leading-7 text-[#c1cbe0]">Create a learning profile and start with practical, risk-focused education.</p>
            </div>
            <a href="#about" className="flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-black text-[#13233a]">
              Start for free <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#edf1f6] py-8">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-5 text-sm text-[#738196] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <strong className="text-[#13233a]">RAO TRADE</strong>
          <p>© {new Date().getFullYear()} Rao Trade. All rights reserved.</p>
        </div>
        <p className="mx-auto mt-5 max-w-[1180px] px-5 text-xs leading-5 text-[#98a3b2] lg:px-8">
          Rao Trade provides educational content only. Trading in financial markets involves risk. This website does not provide investment advice or guarantee returns.
        </p>
      </footer>
    </main>
  );
}

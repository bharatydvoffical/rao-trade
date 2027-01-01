"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChartNoAxesCombined, Menu, X } from "lucide-react";

const navigation = [
  ["About", "/#about"],
  ["Learning path", "/#learning"],
  ["Concepts", "/#concepts"],
  ["Practice", "/#practice"],
];

export default function TradingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-[0_8px_28px_rgba(15,23,42,.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3" onClick={closeMenu} aria-label="Rao Trade home">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-900/15 transition group-hover:bg-blue-800">
            <ChartNoAxesCombined size={22} strokeWidth={2.3} />
          </span>
          <span>
            <span className="block text-[15px] font-black leading-none tracking-[.12em] text-slate-950">RAO TRADE</span>
            <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[.16em] text-slate-500">Trading education</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 md:flex" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2 text-[13px] font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700 hover:shadow-sm lg:px-4">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Link href="/login/" className="hidden text-sm font-bold text-slate-600 transition hover:text-blue-700 sm:inline-flex">Log in</Link>
          <Link href="/login/" className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-bold text-white shadow-md shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800 sm:px-4">
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Try the demo</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg shadow-slate-900/5 sm:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Link href="/login/" onClick={closeMenu} className="rounded-lg border border-slate-200 px-3 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
              Log in
            </Link>
            <Link href="/login/" onClick={closeMenu} className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800">
              Try demo <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

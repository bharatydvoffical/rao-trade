"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  ["About", "#about"],
  ["Learning path", "#learning"],
  ["Practice", "#practice"],
];

export default function TradingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-[0_6px_24px_rgba(15,23,42,.05)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu} aria-label="Rao Trade home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-sm font-black text-white">RT</span>
          <span>
            <span className="block text-sm font-black leading-none tracking-[.13em]">RAO TRADE</span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.15em] text-slate-500">Learn the markets</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-blue-700">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 sm:flex">
          <Link href="/login/" className="text-sm font-bold text-slate-700 transition hover:text-blue-700">Log in</Link>
          <Link href="/login/" className="inline-flex h-10 items-center rounded-lg bg-blue-700 px-4 text-sm font-bold text-white transition hover:bg-blue-800">
            Try demo
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-800 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 sm:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700">
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Link href="/login/" onClick={closeMenu} className="rounded-lg border border-slate-200 px-3 py-3 text-center text-sm font-bold text-slate-700">
              Log in
            </Link>
            <Link href="/login/" onClick={closeMenu} className="rounded-lg bg-blue-700 px-3 py-3 text-center text-sm font-bold text-white">
              Try demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Building2, Menu, X } from "lucide-react";

const navigation = [
  ["Company", "/about/"],
  ["RAO TRADE", "/rao-trade/"],
  ["Catalogue", "/rao-trade/#catalogue"],
];

export default function TradingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-[0_5px_24px_rgba(15,23,42,.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          onClick={closeMenu}
          aria-label="GIYANSH GLOBAL SERVICE home"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#142b40] text-emerald-200 transition group-hover:bg-[#1b3b50]">
            <Building2 size={21} strokeWidth={1.8} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[12px] font-black leading-tight tracking-[.08em] text-[#14243b] sm:text-[13px]">
              GIYANSH GLOBAL SERVICE
            </span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.17em] text-[#39716d]">
              RAO TRADE · Trading brand
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-[#24645f] lg:px-4"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 md:block">
          <Link
            href="/contact/"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#173c47] px-4 text-sm font-bold text-white transition hover:bg-[#245662]"
          >
            Enquire <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:border-[#a7c8c4] hover:text-[#24645f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24645f] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-5 pb-4 pt-2 shadow-lg shadow-slate-900/5 sm:px-8 md:hidden"
        >
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f1f6f5] hover:text-[#24645f]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact/"
            onClick={closeMenu}
            className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#173c47] text-sm font-bold text-white transition hover:bg-[#245662]"
          >
            Business enquiries <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}

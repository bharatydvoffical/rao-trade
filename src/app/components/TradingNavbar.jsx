"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChartNoAxesCombined, Menu, X } from "lucide-react";

const navigation = [
  ["Markets", "/#markets"],
  ["Instruments", "/#categories"],
  ["Education", "/learn/"],
  ["Company", "/about/"],
];

export default function TradingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#0b1220]/95 text-white shadow-[0_6px_26px_rgba(0,0,0,.22)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          onClick={closeMenu}
          aria-label="RAO TRADE market dashboard"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-200/15 bg-emerald-300/[.09] text-emerald-200 transition group-hover:bg-emerald-300/[.15]">
            <ChartNoAxesCombined size={20} strokeWidth={2} />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-black leading-tight tracking-[.12em]">
              RAO TRADE
            </span>
            <span className="mt-1 block truncate text-[9px] font-semibold tracking-[.05em] text-slate-500">
              A brand of GIYANSH GLOBAL SERVICE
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
              className="rounded-lg px-3 py-2.5 text-[12px] font-semibold text-slate-400 transition hover:bg-white/[.05] hover:text-white lg:px-3.5"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/login/"
          className="hidden h-10 shrink-0 items-center gap-2 rounded-lg bg-emerald-300 px-4 text-xs font-bold text-[#07121b] transition hover:bg-emerald-200 sm:inline-flex"
        >
          Practice demo <ArrowUpRight size={14} />
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-200 transition hover:bg-white/[.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[.07] bg-[#0b1220] px-5 pb-4 pt-2 sm:hidden"
        >
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[.05] hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            href="/login/"
            onClick={closeMenu}
            className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-300 text-sm font-bold text-[#07121b]"
          >
            Open practice demo <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}

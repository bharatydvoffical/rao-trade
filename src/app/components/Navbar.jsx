"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            onClick={closeMenu}
            aria-label="Rao Trade home"
          >
            <Image
              src="/WhatsApp Image 2026-07-15 at 3.39.03 PM.jpeg"
              alt="Rao Trade"
              width={48}
              height={48}
              priority
              className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="leading-none">
              <div className="text-[17px] font-black tracking-[0.14em] text-slate-950 sm:text-[19px]">
                RAO
              </div>
              <div className="mt-1.5 text-[9px] font-bold tracking-[0.28em] text-blue-700 sm:text-[10px]">
                TRADE
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {[
              ["About", "#about"],
              ["Career", "#career"],
              ["Training", "#program"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-1.5 py-2 text-[14px] font-semibold text-slate-700 transition hover:text-blue-700"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="tel:+917023830102"
              className="mr-1 flex h-10 items-center gap-2 px-2 text-sm font-bold text-slate-800 transition hover:text-blue-700"
            >
              <Phone size={16} strokeWidth={2.4} />
              <span className="hidden xl:block">+91 70238 30102</span>
            </a>
            <Link
              href="/apply"
              className="flex h-10 items-center gap-2 rounded-md bg-blue-600 px-4 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Apply Now
            </Link>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-800 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 pb-5 pt-3 md:hidden">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {[
                ["About", "#about"],
                ["Career", "#career"],
                ["Training", "#program"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href="tel:+917023830102"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-3 text-sm font-bold text-slate-800"
              >
                <Phone size={16} />
                Call Now
              </a>
              <Link
                href="/apply"
                onClick={closeMenu}
                className="rounded-lg bg-blue-700 px-3 py-3 text-center text-sm font-bold text-white"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
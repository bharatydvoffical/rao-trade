"use client";

import Image from "next/image";
import Link from "next/link";
import { ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { DEMO_NAME_STORAGE_KEY, DEMO_SESSION_STORAGE_KEY } from "../../../lib/demo-practice.mjs";

export default function LoginPage() {
  function startDemo(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");

    if (typeof name === "string" && name.trim()) {
      window.localStorage.setItem(DEMO_NAME_STORAGE_KEY, name.trim());
    } else {
      window.localStorage.removeItem(DEMO_NAME_STORAGE_KEY);
    }

    window.localStorage.setItem(DEMO_SESSION_STORAGE_KEY, "true");
    window.location.href = "/dashboard/";
  }

  return (
    <main className="grid min-h-screen bg-[#f4f7fb] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#08152b] p-12 text-white lg:flex lg:items-center lg:justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(29,102,245,.32),transparent_38%),linear-gradient(135deg,#08152b_0%,#102447_100%)]" />
        <div className="relative z-10 w-full max-w-[520px]">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Rao Trade home">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600">
              <ChartNoAxesCombined size={22} />
            </span>
            <span className="text-sm font-black tracking-[.12em]">RAO TRADE</span>
          </Link>
          <p className="mt-14 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] text-amber-100">
            <ShieldCheck size={14} /> Simulation only
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-[-.04em] xl:text-5xl">
            Explore the markets in a practice workspace.
          </h1>
          <p className="mt-5 max-w-lg leading-7 text-slate-300">
            Review sample charts, learn trading concepts, and save practice
            activity locally. No real orders or money are involved.
          </p>
          <div className="relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2">
            <Image
              src="/trading-market.svg"
              alt="Illustrative trading practice dashboard"
              width={1200}
              height={820}
              className="h-auto w-full rounded-xl opacity-90"
            />
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-[440px] rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,.10)] sm:p-9">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-blue-700 lg:hidden">
            <ChartNoAxesCombined size={18} /> Rao Trade
          </Link>
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-700">
            <ChartNoAxesCombined size={24} />
          </span>
          <p className="mt-6 text-xs font-black uppercase tracking-[.16em] text-blue-700">Demo workspace</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Start practising</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter a display name if you like, then continue to the simulated dashboard.
          </p>

          <form onSubmit={startDemo} className="mt-7 grid gap-4">
            <label htmlFor="demo-name" className="grid gap-2 text-sm font-bold text-slate-700">
              Display name <span className="font-normal text-slate-500">(optional)</span>
              <input
                id="demo-name"
                name="name"
                type="text"
                maxLength={40}
                autoComplete="nickname"
                placeholder="e.g. Alex"
                className="h-12 rounded-xl border border-slate-200 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <button type="submit" className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-black text-white transition hover:bg-blue-800">
              Continue to demo <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
            This creates a local demo session only. No password, payment,
            identity documents, or live trading are used.
          </p>
        </div>
      </section>
    </main>
  );
}

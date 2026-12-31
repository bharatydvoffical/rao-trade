"use client";

import { useState } from "react";
import { BriefcaseBusiness, MapPin, Search } from "lucide-react";

export default function Hero() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const categories = [
    "Banking Sales",
    "Relationship Officer",
    "Loan Sales",
    "Customer Service",
    "Tele Sales",
    "Credit Card Sales",
  ];

  return (
    <section className="relative overflow-hidden bg-[#edf5ff] py-14 md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(96,165,250,.22),transparent_28%),radial-gradient(circle_at_10%_90%,rgba(59,130,246,.10),transparent_25%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold leading-tight text-slate-950 md:text-[48px]">
            Explore Banking Careers &amp; Training
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
            Discover banking career paths and prepare with practical online
            education from Rao Trade.
          </p>
        </div>

        <form
          className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl shadow-blue-900/10 md:grid-cols-[1fr_1fr_132px]"
          onSubmit={(event) => {
            event.preventDefault();
            window.dispatchEvent(
              new CustomEvent("career-search", {
                detail: { keyword: keyword.trim(), location: location.trim() },
              }),
            );
            document.getElementById("career")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <label className="flex min-h-14 items-center gap-3 border-b border-slate-200 px-5 md:border-b-0 md:border-r">
            <BriefcaseBusiness size={20} className="shrink-0 text-blue-600" />
            <input
              type="text"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Job title or skills"
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </label>
          <label className="flex min-h-14 items-center gap-3 border-b border-slate-200 px-5 md:border-b-0 md:border-r">
            <MapPin size={20} className="shrink-0 text-blue-600" />
            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Preferred location (optional)"
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            type="submit"
            className="flex min-h-14 items-center justify-center gap-2 bg-blue-600 px-5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Search size={18} />
            Search
          </button>
        </form>

        <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("career-search", {
                    detail: { keyword: "", location: "", category },
                  }),
                );
                document.getElementById("career")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
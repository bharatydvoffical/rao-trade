"use client";

import { useEffect, useState } from "react";

export default function Career() {
  const [search, setSearch] = useState({ keyword: "", location: "" });
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    const handleSearch = (event) => {
      setSearch(event.detail);
      setActiveCategory(event.detail.category || "");
    };

    window.addEventListener("career-search", handleSearch);
    return () => window.removeEventListener("career-search", handleSearch);
  }, []);

  const careers = [
    {
      title: "Banking Sales Executive",
      description:
        "Help customers with banking products and achieve sales targets.",
    },
    {
      title: "Relationship Officer",
      description:
        "Build strong customer relationships and provide financial solutions.",
    },
    {
      title: "Business Development Executive (BDE)",
      description:
        "Generate new business opportunities and acquire customers.",
    },
    {
      title: "Business Relationship Executive (BRE)",
      description:
        "Manage client relationships and improve customer satisfaction.",
    },
    {
      title: "Customer Service Executive",
      description:
        "Assist customers with banking services and resolve their queries.",
    },
    {
      title: "Loan Sales Executive",
      description:
        "Promote and sell personal, home, and business loan products.",
    },
    {
      title: "Credit Card Sales Executive",
      description:
        "Market credit card products and acquire new customers.",
    },
    {
      title: "Financial Service Associate",
      description:
        "Support customers with financial products and investment solutions.",
    },
    {
      title: "Banking Operations Executive",
      description:
        "Handle daily banking operations and customer documentation.",
    },
    {
      title: "Tele Sales Executive",
      description:
        "Generate leads and sell banking products through phone calls.",
    },
  ];

  const filteredCareers = careers.filter((career) => {
    const query = `${search.keyword} ${activeCategory}`.trim().toLowerCase();
    return !query || `${career.title} ${career.description}`.toLowerCase().includes(query);
  });

  return (
    <section id="career" className="scroll-mt-24 bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Popular Career Paths
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore roles supported by banking and finance training
            </p>
          </div>
          <a href="/apply" className="hidden text-sm font-bold text-blue-600 hover:text-blue-800 sm:block">
            Explore the Program &rsaquo;
          </a>
        </div>

        {search.location && (
          <p className="mb-5 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-900">
            These are career paths supported by our online training, not live
            location-specific vacancies. Location-specific vacancies are not
            listed here yet; your search for “{search.location}” does not filter
            these career paths.
          </p>
        )}

        <div className="mb-5 flex flex-wrap gap-2">
          {["Banking Sales", "Relationship Officer", "Loan Sales", "Customer Service", "Tele Sales", "Credit Card Sales"].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(activeCategory === category ? "" : category);
                setSearch({ keyword: "", location: "" });
              }}
              aria-pressed={activeCategory === category}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                activeCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCareers.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCareers.map((career, index) => (
            <article
              key={career.title}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,.05)] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(37,99,235,.10)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                    {career.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-500">
                    Career path · Banking &amp; Finance
                  </p>
                </div>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-50 text-lg font-bold text-orange-600">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600">
                <span className="rounded bg-slate-100 px-2.5 py-1.5">Entry-level</span>
                <span className="rounded bg-slate-100 px-2.5 py-1.5">Training included</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {career.description}
              </p>
              <a
                href="/apply"
                className="mt-5 inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Learn More &rsaquo;
              </a>
            </article>
          ))}
        </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
            <h3 className="text-lg font-bold text-slate-900">No matching career paths</h3>
            <p className="mt-2 text-sm text-slate-600">Try another role or skill, or clear your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearch({ keyword: "", location: "" });
                setActiveCategory("");
              }}
              className="mt-4 text-sm font-bold text-blue-700 hover:text-blue-900"
            >
              Clear search
            </button>
          </div>
        )}

        <div className="mt-9 text-center sm:hidden">
          <a href="/apply" className="inline-block rounded-md border border-blue-600 px-5 py-2.5 text-sm font-bold text-blue-700">
            View All Jobs
          </a>
        </div>
      </div>
    </section>
  );
}
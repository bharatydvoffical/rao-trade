import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import TradingNavbar from "./TradingNavbar";
import SiteFooter from "./SiteFooter";

export default function PolicyPage({ policy }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main>
        <header className="bg-[#101f37] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-200">
              GIYANSH GLOBAL SERVICE · RAO TRADE
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              {policy.title}
            </h1>
            <p className="mt-4 max-w-3xl leading-7 text-slate-300">
              {policy.description}
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
          <aside className="flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <AlertTriangle size={19} className="mt-0.5 shrink-0" />
            <p>
              <strong>Draft for review.</strong> The company’s verified legal
              details, contact information and full operating practices were
              not supplied. Confirm the facts and have each policy reviewed for
              applicable Indian requirements before relying on or using it for
              commercial transactions.
            </p>
          </aside>
          <div className="grid gap-8 py-9">
            {policy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-bold text-[#14243b]">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-7 text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="border-t border-slate-200 pt-5 text-xs leading-5 text-slate-500">
            Effective date and last review date: to be confirmed before this
            policy is finalised.
          </p>
          <Link
            href="/contact/"
            className="mt-7 inline-flex text-sm font-bold text-[#24645f] hover:underline"
          >
            Contact the company
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

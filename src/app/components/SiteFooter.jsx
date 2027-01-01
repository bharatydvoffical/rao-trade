import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined } from "lucide-react";

const exploreLinks = [
  ["About", "/#about"],
  ["Learning path", "/#learning"],
  ["Trading concepts", "/#concepts"],
  ["Practice", "/#practice"],
];

const informationLinks = [
  ["Learning center", "/learn/"],
  ["Frequently asked questions", "/faq/"],
  ["Contact & support", "/contact/"],
  ["Privacy notice", "/privacy/"],
  ["Terms of use", "/terms/"],
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#08152b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_.8fr_.9fr] md:py-16 lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white">
              <ChartNoAxesCombined size={22} strokeWidth={2.3} />
            </span>
            <span className="text-sm font-black tracking-[.12em]">RAO TRADE</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Clear, approachable education for understanding markets and
            practising with simulated tools.
          </p>
          <p className="mt-4 text-xs leading-5 text-slate-400">
            Educational content only. Not financial or investment advice.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <nav className="mt-4 grid justify-items-start gap-3" aria-label="Footer explore links">
            {exploreLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-slate-300 transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Information</h2>
          <nav className="mt-4 grid justify-items-start gap-3" aria-label="Footer information links">
            {informationLinks.map(([label, href]) => (
              <Link key={href} href={href} className="text-sm text-slate-300 transition hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/login/" className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white transition hover:bg-blue-500">
            Open demo <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-xs leading-5 text-slate-400">
            Demo only: sample values are not live. No real orders, funds,
            withdrawals, or identity documents are processed.
          </p>
          <p className="shrink-0 text-xs text-slate-400">© {new Date().getFullYear()} Rao Trade</p>
        </div>
      </div>
    </footer>
  );
}

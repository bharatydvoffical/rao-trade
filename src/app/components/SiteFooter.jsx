import Link from "next/link";
import { ChartNoAxesCombined } from "lucide-react";
import { siteConfig } from "../../lib/site-config";

const platformLinks = [
  ["Markets", "/#markets"],
  ["RAO TRADE", "/rao-trade/"],
  ["Trading education", "/learn/"],
  ["Company", "/about/"],
];

const legalLinks = [
  ["Privacy policy", "/privacy-policy/"],
  ["Terms & conditions", "/terms-and-conditions/"],
  ["Risk disclosure", "/risk-disclosure/"],
  ["Crypto risk", "/crypto-risk-disclosure/"],
  ["Market data disclaimer", "/market-data-disclaimer/"],
  ["General disclaimer", "/disclaimer/"],
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[.07] bg-[#0b1220] text-white">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 py-11 sm:px-8 md:grid-cols-[1.2fr_.8fr_1fr] lg:px-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-200/15 bg-emerald-300/[.09] text-emerald-200">
              <ChartNoAxesCombined size={19} />
            </span>
            <span className="text-[12px] font-black tracking-[.12em]">
              RAO TRADE
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            A financial market information and education brand operated under{" "}
            {siteConfig.companyName}.
          </p>
          <p className="mt-3 max-w-sm text-xs leading-5 text-slate-500">
            Market data is not connected. No brokerage, exchange, custody,
            payment or investment-advisory service is enabled.
          </p>
          {siteConfig.contact.email && (
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-4 inline-block text-sm font-semibold text-emerald-200 hover:text-white"
            >
              {siteConfig.contact.email}
            </a>
          )}
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[.12em] text-slate-300">
            Platform
          </h2>
          <nav
            className="mt-4 grid justify-items-start gap-3"
            aria-label="Platform links"
          >
            {platformLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[.12em] text-slate-300">
            Disclosures
          </h2>
          <nav
            className="mt-4 grid grid-cols-2 justify-items-start gap-x-4 gap-y-3"
            aria-label="Legal disclosures"
          >
            {legalLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-xs leading-5 text-slate-400 transition hover:text-white sm:text-sm"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/[.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-[10px] leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>Information only. Data may be unavailable, delayed or indicative when enabled.</p>
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName}
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Building2 } from "lucide-react";
import { siteConfig } from "../../lib/site-config";

const companyLinks = [
  ["About the company", "/about/"],
  ["RAO TRADE", "/rao-trade/"],
  ["Contact & enquiries", "/contact/"],
];

const policyLinks = [
  ["Privacy policy", "/privacy-policy/"],
  ["Terms & conditions", "/terms-and-conditions/"],
  ["Refund policy", "/refund-policy/"],
  ["Cancellation policy", "/cancellation-policy/"],
  ["Shipping & delivery", "/shipping-delivery-policy/"],
  ["Disclaimer", "/disclaimer/"],
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#101f37] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_.8fr_1.1fr] md:py-14 lg:px-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-300/10 text-emerald-200">
              <Building2 size={20} />
            </span>
            <span className="text-[12px] font-black tracking-[.08em]">
              GIYANSH GLOBAL SERVICE
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            RAO TRADE is the company’s separate trading brand. We publish
            business details as they are verified.
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-400">
            Catalogue, availability and trading terms are subject to
            confirmation.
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
          <h2 className="text-sm font-bold text-white">Company</h2>
          <nav
            className="mt-4 grid justify-items-start gap-3"
            aria-label="Company links"
          >
            {companyLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Policies & information</h2>
          <nav
            className="mt-4 grid grid-cols-2 justify-items-start gap-x-4 gap-y-3"
            aria-label="Policies"
          >
            {policyLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-xs leading-5 text-slate-300 transition hover:text-white sm:text-sm"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs leading-5 text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            This website does not currently take product orders or payments.
          </p>
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName}
          </p>
        </div>
      </div>
    </footer>
  );
}

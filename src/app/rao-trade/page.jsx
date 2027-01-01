import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2, PackageOpen, Send } from "lucide-react";
import { productCategories } from "../../lib/site-config";
import TradingNavbar from "../components/TradingNavbar";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "RAO TRADE | Trading Brand & Catalogue",
  description:
    "Explore RAO TRADE, the trading brand under GIYANSH GLOBAL SERVICE. Product details and trading availability will be added when verified.",
  alternates: { canonical: "/rao-trade/" },
  openGraph: {
    title: "RAO TRADE | Trading Brand & Catalogue",
    description:
      "RAO TRADE is the separate trading brand operated under GIYANSH GLOBAL SERVICE.",
    url: "/rao-trade/",
  },
};

export default function RaoTradePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main>
        <header className="relative isolate overflow-hidden bg-[#101f37] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_20%,rgba(39,123,114,.3),transparent_38%)]"
          />
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-200">
              Trading brand · GIYANSH GLOBAL SERVICE
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-6xl">
              RAO TRADE
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              A separate trading brand operated under GIYANSH GLOBAL SERVICE.
              Product scope, specifications and trading availability will be
              listed here after confirmation.
            </p>
            <Link
              href="/contact/"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-300 px-5 text-sm font-bold text-[#10243a] transition hover:bg-emerald-200"
            >
              Business enquiries <ArrowRight size={16} />
            </Link>
          </div>
        </header>

        <section
          id="catalogue"
          className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              Product catalogue
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14243b] sm:text-4xl">
              Products, clearly described.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Verified product categories, images, specifications and enquiry
              details can be added to the editable catalogue. No products or
              capabilities have been assumed.
            </p>
          </div>

          {productCategories.length > 0 ? (
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {productCategories.map((product) => (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.imageAlt || product.name}
                      className="h-52 w-full object-cover"
                      width={900}
                      height={600}
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="grid h-52 place-items-center bg-[#f0f5f3] text-[#24645f]"
                    >
                      <PackageOpen size={36} strokeWidth={1.4} />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[.17em] text-emerald-800">
                      {product.category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#14243b]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {product.description}
                    </p>
                    <Link
                      href="/contact/"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#24645f]"
                    >
                      Enquire about this product <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-9 grid gap-6 rounded-2xl border border-dashed border-slate-300 bg-[#f7faf9] p-7 sm:grid-cols-[auto_1fr] sm:items-center sm:p-9">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#24645f] shadow-sm">
                <PackageOpen size={25} />
              </span>
              <div>
                <h3 className="font-bold text-[#14243b]">
                  Catalogue details to be added
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Add verified product names, categories, descriptions and
                  image paths in{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                    src/lib/site-config.js
                  </code>{" "}
                  when ready. Product enquiry buttons will appear with each
                  catalogue entry.
                </p>
              </div>
            </div>
          )}
        </section>

        <section className="bg-[#f4f7f6] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              Trading information
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14243b]">
              Availability will be confirmed, not assumed.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <Globe2 size={22} className="text-[#24645f]" />
                <h3 className="mt-5 font-bold text-[#14243b]">
                  Domestic trading
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Product availability, service areas, pricing and fulfilment
                  arrangements have not yet been provided for publication.
                </p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <Send size={22} className="text-[#24645f]" />
                <h3 className="mt-5 font-bold text-[#14243b]">
                  International enquiries
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Export capability, destination markets, shipping options and
                  applicable terms are not confirmed. This page does not claim
                  international availability.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <h2 className="text-xl font-semibold text-[#14243b]">
              Need to reach the company?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Send a business enquiry through the contact page.
            </p>
          </div>
          <Link
            href="/contact/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#173c47] px-5 text-sm font-bold text-white transition hover:bg-[#245662]"
          >
            Contact GIYANSH GLOBAL SERVICE <ArrowRight size={15} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

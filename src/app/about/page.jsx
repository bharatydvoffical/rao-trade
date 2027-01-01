import Link from "next/link";
import { ArrowRight, Eye, HeartHandshake, Target } from "lucide-react";
import TradingNavbar from "../components/TradingNavbar";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "About GIYANSH GLOBAL SERVICE",
  description:
    "Learn about GIYANSH GLOBAL SERVICE, its relationship with the RAO TRADE trading brand, and its business principles.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About GIYANSH GLOBAL SERVICE",
    description:
      "The company structure, mission and values behind RAO TRADE.",
    url: "/about/",
  },
};

const principles = [
  ["Clarity", "Share confirmed information in a direct and understandable way."],
  ["Integrity", "Represent company activities and product details honestly."],
  ["Responsibility", "Respect customer trust, applicable requirements and fair dealing."],
  ["Consistency", "Build durable business relationships through reliable communication."],
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main>
        <header className="bg-[#101f37] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-200">
              About the company
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              GIYANSH GLOBAL SERVICE
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              The company behind RAO TRADE, its separate trading brand. We are
              presenting our structure clearly while confirmed business details
              are prepared for publication.
            </p>
          </div>
        </header>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              Company overview
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14243b]">
              One company. A distinct brand.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              GIYANSH GLOBAL SERVICE is the main company. RAO TRADE operates as
              a separate trading brand under it. The specific products,
              sourcing arrangements, service scope, operating locations and
              fulfilment arrangements have not been supplied for this website
              and are intentionally not represented as established facts.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              As verified information becomes available, it can be added to the
              company and brand pages without changing this relationship.
            </p>
            <Link
              href="/rao-trade/"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#24645f] hover:text-[#143f3d]"
            >
              Meet the RAO TRADE brand <ArrowRight size={16} />
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#f7faf9] p-6 sm:p-8">
            <div className="flex gap-4 border-b border-slate-200 pb-5">
              <Target className="mt-1 shrink-0 text-[#24645f]" size={22} />
              <div>
                <h2 className="font-bold text-[#14243b]">Our mission</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Build trusted business relationships through clear
                  information, thoughtful service and responsible growth.
                </p>
              </div>
            </div>
            <div className="flex gap-4 border-b border-slate-200 py-5">
              <Eye className="mt-1 shrink-0 text-[#24645f]" size={22} />
              <div>
                <h2 className="font-bold text-[#14243b]">Our vision</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Develop a dependable company and brand presence grounded in
                  transparency and lasting business relationships.
                </p>
              </div>
            </div>
            <div className="flex gap-4 pt-5">
              <HeartHandshake className="mt-1 shrink-0 text-[#24645f]" size={22} />
              <div>
                <h2 className="font-bold text-[#14243b]">Our objective</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Confirm the company’s activities and RAO TRADE’s product and
                  trading details before presenting them to customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f4f7f6] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              The way we work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14243b]">
              Company values
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map(([title, description]) => (
                <article
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="font-bold text-[#14243b]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-7 max-w-3xl text-sm leading-6 text-slate-500">
              Business structure: GIYANSH GLOBAL SERVICE is the company; RAO
              TRADE is a separate trading brand operated under the company.
              Detailed legal registration and operating information will be
              published only after verification.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

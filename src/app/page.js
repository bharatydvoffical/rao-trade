import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Globe2,
  MoveUpRight,
  PackageOpen,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import TradingNavbar from "./components/TradingNavbar";
import SiteFooter from "./components/SiteFooter";

const companyPillars = [
  {
    icon: Building2,
    title: "One company",
    description:
      "GIYANSH GLOBAL SERVICE is the company behind the business and its public communications.",
  },
  {
    icon: BriefcaseBusiness,
    title: "A distinct trading brand",
    description:
      "RAO TRADE is presented as a separate trading brand operated under GIYANSH GLOBAL SERVICE.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity before claims",
    description:
      "Product, delivery, and business details will be shared once verified—not guessed or overstated.",
  },
];

const companyStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GIYANSH GLOBAL SERVICE",
  url: "https://giyanshglobalservice.online/",
  brand: {
    "@type": "Brand",
    name: "RAO TRADE",
  },
};

export const metadata = {
  title: "GIYANSH GLOBAL SERVICE | RAO TRADE",
  description:
    "GIYANSH GLOBAL SERVICE is the company behind RAO TRADE, its separate trading brand. Explore company information and the RAO TRADE catalogue.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "GIYANSH GLOBAL SERVICE | RAO TRADE",
    description:
      "Meet GIYANSH GLOBAL SERVICE and discover RAO TRADE, its separate trading brand.",
    url: "https://giyanshglobalservice.online/",
  },
};

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(companyStructuredData),
        }}
      />
      <TradingNavbar />
      <section className="relative isolate overflow-hidden bg-[#101f37] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_27%,rgba(39,123,114,.34),transparent_35%),radial-gradient(ellipse_at_15%_100%,rgba(60,86,133,.34),transparent_44%)]"
        />
        <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[.19em] text-emerald-200">
              <Sparkles size={14} /> A company. A distinct trading brand.
            </p>
            <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl">
              Business, built on <span className="text-emerald-300">clarity.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              GIYANSH GLOBAL SERVICE is the company. RAO TRADE is its dedicated
              trading brand. We’re building a considered business presence
              around verified information and straightforward communication.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/rao-trade/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-300 px-5 text-sm font-bold text-[#10243a] transition hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore RAO TRADE <ArrowRight size={16} />
              </Link>
              <Link
                href="/about/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                About the company <ArrowDownRight size={16} />
              </Link>
            </div>
            <p className="mt-7 text-xs leading-5 text-slate-400">
              Product scope, contact details and operating terms are being
              confirmed. No unverified capabilities are represented here.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -inset-8 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#172a46] p-6 shadow-[0_35px_100px_rgba(0,0,0,.32)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">
                    Business structure
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    One clear relationship
                  </p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-300/10 text-emerald-200">
                  <Building2 size={22} />
                </span>
              </div>
              <div className="mt-7 rounded-2xl border border-white/10 bg-[#102039] p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-200">
                  Company
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight">
                  GIYANSH GLOBAL SERVICE
                </p>
                <div className="my-5 flex items-center gap-3 text-slate-400">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="text-[10px] font-bold uppercase tracking-[.16em]">
                    operates
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-emerald-200/20 bg-emerald-200/[.06] p-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-200">
                      Trading brand
                    </p>
                    <p className="mt-1.5 text-lg font-semibold tracking-[.04em]">
                      RAO TRADE
                    </p>
                  </div>
                  <MoveUpRight size={19} className="text-emerald-200" />
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-white/[.04] p-4 text-sm leading-6 text-slate-300">
                <Check size={17} className="mt-1 shrink-0 text-emerald-300" />
                The brand is distinct; the company relationship is transparent.
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
            <span>GIYANSH GLOBAL SERVICE · RAO TRADE</span>
            <span>Clear information. Thoughtful business.</span>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-20 lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              Company overview
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.035em] text-[#14243b] sm:text-4xl">
              A clear foundation for what comes next.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              GIYANSH GLOBAL SERVICE is the main company, with RAO TRADE
              operating as a separate trading brand. The company’s specific
              activities and the brand’s product range will be described here
              as verified details are confirmed.
            </p>
            <Link
              href="/about/"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#1c625e] hover:text-[#143f3d]"
            >
              Learn about our structure <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {companyPillars.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,.04)] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf5f3] text-[#24645f]">
                    <Icon size={21} />
                  </span>
                  <span className="text-xs font-bold tracking-[.16em] text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-bold text-[#14243b]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7f6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
                How we work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.035em] text-[#14243b] sm:text-4xl">
                The right details, at the right time.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600">
              A useful business website should make it easy to understand who
              you’re dealing with—and what has, and has not, been confirmed.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: PackageOpen,
                title: "Product information",
                text: "Catalogue entries will be added when product names, specifications and images are verified.",
              },
              {
                icon: Globe2,
                title: "Trading information",
                text: "Markets, sourcing, fulfilment and domestic or international availability will be stated only when confirmed.",
              },
              {
                icon: ShieldCheck,
                title: "Business enquiries",
                text: "Enquiry and quotation details will be published after official contact channels are provided.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7"
              >
                <Icon size={22} className="text-[#24645f]" />
                <h3 className="mt-5 font-bold text-[#14243b]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[24px] bg-[#14243b] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-200">
              RAO TRADE
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              A trading brand with room to grow.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Explore the brand and its catalogue placeholders. Product and
              trading information will be updated when confirmed.
            </p>
          </div>
          <Link
            href="/rao-trade/"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-300 px-5 text-sm font-bold text-[#10243a] transition hover:bg-emerald-200"
          >
            Visit RAO TRADE <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

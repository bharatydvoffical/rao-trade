import Link from "next/link";
import SiteFooter from "./SiteFooter";
import TradingNavbar from "./TradingNavbar";

export default function InfoPageLayout({ eyebrow, title, description, children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="text-sm font-bold text-blue-700 hover:text-blue-900">
            ← Back to Rao Trade
          </Link>
          <header className="mt-8 border-b border-slate-200 pb-8">
            <p className="text-xs font-black uppercase tracking-[.18em] text-blue-700">{eyebrow}</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">{description}</p>
          </header>
          <div className="py-8">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TradingNavbar from "../components/TradingNavbar";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Business Enquiries",
  description:
    "Contact GIYANSH GLOBAL SERVICE about the company or its RAO TRADE brand.",
  alternates: { canonical: "/contact/" },
};

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main className="mx-auto flex min-h-[50vh] max-w-4xl flex-col justify-center px-5 py-16 sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
          GIYANSH GLOBAL SERVICE · RAO TRADE
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#14243b] sm:text-4xl">
          Looking to make a business enquiry?
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          This website does not offer course enrolments or job applications.
          For a company or RAO TRADE enquiry, visit the contact page.
        </p>
        <Link
          href="/contact/"
          className="mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-[#173c47] px-5 text-sm font-bold text-white transition hover:bg-[#245662]"
        >
          Go to contact <ArrowRight size={16} />
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

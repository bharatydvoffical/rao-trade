import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <h2 className="text-2xl font-semibold text-[#14243b] sm:text-3xl">
            Business enquiries
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Contact GIYANSH GLOBAL SERVICE about the company or RAO TRADE.
          </p>
        </div>
        <Link
          href="/contact/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#173c47] px-5 text-sm font-bold text-white transition hover:bg-[#245662]"
        >
          Get in touch <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

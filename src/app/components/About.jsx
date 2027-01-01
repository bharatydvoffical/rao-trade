import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
            About the company
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14243b]">
            One company. A distinct trading brand.
          </h2>
        </div>
        <div>
          <p className="leading-7 text-slate-600">
            GIYANSH GLOBAL SERVICE is the company behind RAO TRADE, its
            financial market information and education brand. Other company
            activities and legal details will be shared once verified.
          </p>
          <Link
            href="/about/"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#24645f]"
          >
            Read about the company <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

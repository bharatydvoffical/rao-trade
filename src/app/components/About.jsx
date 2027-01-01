import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">
              About Rao Trade
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
              A clearer way to learn about markets
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Rao Trade is a trading education platform helping new learners
              understand market fundamentals, chart reading and risk management.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Learn at your own pace and explore a simulated practice space
              designed for education—not real-money trading or investment advice.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <div className="relative h-64 sm:h-72">
              <Image
                src="/trading-market.svg"
                alt="Illustrative trading chart and demo market workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Learn the essentials
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Market fundamentals",
                  "Chart reading",
                  "Technical analysis",
                  "Risk management",
                  "Demo practice",
                  "Responsible habits",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-lg bg-white p-3 text-sm font-medium text-slate-700">
                    <span className="mt-0.5 text-blue-600">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


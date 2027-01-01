import { BriefcaseBusiness, GraduationCap, Headset } from "lucide-react";

export default function Benefits() {
  const benefits = [
    [BriefcaseBusiness, "Market Education", "Build a foundation in market concepts and chart reading."],
    [GraduationCap, "Demo Practice", "Explore a simulated workspace without real-money trades."],
    [Headset, "Risk Awareness", "Learn to approach market decisions with care and discipline."],
  ];

  return (
    <section id="benefits" className="scroll-mt-24 bg-white py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 shadow-[0_12px_35px_rgba(15,23,42,.06)]">
          <div className="grid md:grid-cols-3">
            {benefits.map(([Icon, title, description], index) => (
              <article
                key={title}
                className={`flex min-h-32 items-center gap-4 px-5 py-6 sm:px-7 ${
                  index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0" : ""
                }`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/20">
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-900 md:text-lg">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


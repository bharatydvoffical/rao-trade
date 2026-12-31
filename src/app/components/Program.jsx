
export default function Program() {
  return (
    <section id="program" className="scroll-mt-24 bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Featured Training</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
            Banking &amp; Finance Career Launch Program
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            Practical preparation for careers in banking, NBFCs, financial
            institutions, insurance, and sales.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Duration", "3 Months", "Job-ready training program"],
            ["Training Mode", "Online Classes", "Live interactive sessions"],
            ["Course Fee", "₹10,000", "Installments available"],
          ].map(([title, value, detail]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">{title}</p>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">{value}</h3>
              <p className="mt-2 text-sm text-slate-600">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

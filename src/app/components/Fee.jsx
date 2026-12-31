export default function Fees() {
  return (
    <section id="fees" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Course Fee Structure
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Affordable fee with easy installment options.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-semibold text-slate-500">Banking &amp; Finance Career Launch Program</p>
            <p className="mt-3 text-4xl font-bold text-slate-950">₹10,000</p>
            <p className="mt-1 text-sm text-slate-500">Total course fee</p>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              Start with practical online training and career preparation.
              Contact our team for course and installment details.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Installment Option</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["1st", "2nd", "3rd"].map((installment) => (
                <div key={installment} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{installment} Installment</p>
                  <p className="mt-1 text-xl font-bold text-blue-700">₹4,000</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              Three installments total ₹12,000; confirm the applicable payment
              plan with the admissions team before enrolling.
            </p>
          </div>
          <div className="lg:col-span-2">
            <a
              href="/apply"
              className="inline-flex rounded-md bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Apply for the Program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
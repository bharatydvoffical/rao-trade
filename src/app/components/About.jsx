export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">
              About Us
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
              Welcome to Rao Trade
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Rao Trade is a trading education platform dedicated to helping
              learners understand markets, analysis and risk management.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Our program bridges the gap between education and employment
              through practical learning, communication skills, interview
              preparation, sales techniques, and career guidance.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Whether you are a 12th-pass student, graduate, final-year student,
              or fresher, the training is designed to build industry-relevant
              skills.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900">
              Training designed for your next step
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Industry-oriented curriculum",
                "Live interactive classes",
                "Resume building",
                "Interview preparation",
                "Placement assistance",
                "Career guidance",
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
    </section>
  );
}


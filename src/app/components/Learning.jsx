const learningItems = [
  "Banking Fundamentals",
  "Retail Banking",
  "Banking Products & Services",
  "Financial Products",
  "Loan Products",
  "Credit Card Sales",
  "Customer Relationship Management (CRM)",
  "Sales & Cross Selling Techniques",
  "Communication Skills",
  "Personality Development",
  "Business Etiquette",
  "Professional Email Writing",
  "Resume Building",
  "Interview Preparation",
  "Mock Interviews",
  "Job Readiness Skills",
];

export default function Learning() {
  return (
    <section id="learning" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            What You&apos;ll Learn
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Build practical banking, finance, communication, and interview
            skills to become industry-ready.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {learningItems.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="mb-4 grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base font-semibold text-slate-800">
                {item}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
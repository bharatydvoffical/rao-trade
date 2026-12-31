import { CheckCircle } from "lucide-react";

const eligibilityList = [
  "12th Pass Students",
  "Graduate Students",
  "Final Year Students",
  "Freshers",
  "Job Seekers",
  "Anyone interested in building a career in Banking & Financial Services",
];

export default function Eligibility() {
  return (
    <section id="eligibility" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Eligibility
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            This program is suitable for students, graduates, freshers, and
            anyone looking to build a successful career in the Banking &
            Financial Services industry.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eligibilityList.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <p className="text-sm font-medium text-slate-700">{item}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="text-lg font-bold text-slate-900">
            No Prior Banking Experience Required
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Our training program is specially designed for beginners. We start
            from the fundamentals and help you become job-ready through
            practical learning and expert guidance.
          </p>
        </div>
      </div>
    </section>
  );
}
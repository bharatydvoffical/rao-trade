import { BriefcaseBusiness, GraduationCap, Headset } from "lucide-react";

export default function Benefits() {
  const benefits = [
    [BriefcaseBusiness, "Career Growth", "Build practical skills for entry-level roles in banking and financial services."],
    [GraduationCap, "Practical Learning", "Learn through live sessions, interview preparation, and job-readiness activities."],
    [Headset, "Personal Support", "Get guidance with admissions, training, and placement preparation."],
  ];

  return (
    <section id="benefits" className="scroll-mt-24 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Why Choose Rao Trade</h2>
          <p className="mt-2 text-sm text-slate-500">Practical support from training to career preparation.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map(([Icon, title, description]) => (
            <article key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-blue-700">
                <Icon size={21} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


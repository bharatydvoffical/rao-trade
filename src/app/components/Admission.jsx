const steps = [
  {
    id: "01",
    title: "Fill the Admission Form",
    description: "Complete the online admission form with your basic details.",
  },
  {
    id: "02",
    title: "Document Verification",
    description: "Submit the required documents for verification.",
  },
  {
    id: "03",
    title: "Choose Payment Option",
    description: "Pay the course fee in full or choose the installment option.",
  },
  {
    id: "04",
    title: "Join Your Online Batch",
    description: "Receive your joining details and attend live online classes.",
  },
  {
    id: "05",
    title: "Start Your Banking Career Journey",
    description: "Begin your training and prepare for placement opportunities.",
  },
];

export default function Admission() {
  return (
    <section id="admission" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Admission Process
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Follow these simple steps to enroll in the Banking & Finance Career
            Launch Program.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <div
              key={step.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                {step.id}
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="/apply" className="inline-flex rounded-md bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            Apply for the Program
          </a>
        </div>
      </div>
    </section>
  );
}
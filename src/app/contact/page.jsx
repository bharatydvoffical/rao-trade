import InfoPageLayout from "../components/InfoPageLayout";

export const metadata = {
  title: "Contact Rao Trade",
  description: "Contact Rao Trade for questions about the learning resources and simulated demo.",
};

export default function ContactPage() {
  return (
    <InfoPageLayout
      eyebrow="Contact & support"
      title="How can we help?"
      description="Get in touch with questions about Rao Trade’s learning content or simulated practice experience."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <a href="mailto:info@raotrade.com" className="rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-sm">
          <h2 className="font-bold text-slate-950">Email</h2>
          <p className="mt-2 text-sm text-blue-700">info@raotrade.com</p>
          <p className="mt-3 text-xs leading-5 text-slate-500">For questions about the website or learning materials.</p>
        </a>
        <a href="tel:+917023830102" className="rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-sm">
          <h2 className="font-bold text-slate-950">Phone</h2>
          <p className="mt-2 text-sm text-blue-700">+91 70238 30102</p>
          <p className="mt-3 text-xs leading-5 text-slate-500">Please do not share passwords or sensitive financial information.</p>
        </a>
      </div>
      <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        Rao Trade’s current website is an educational demo. It does not provide
        investment recommendations, execute trades, or process payments.
      </p>
    </InfoPageLayout>
  );
}

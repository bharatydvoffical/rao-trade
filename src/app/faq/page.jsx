import Link from "next/link";
import InfoPageLayout from "../components/InfoPageLayout";

export const metadata = {
  title: "Frequently Asked Questions | Rao Trade",
  description: "Answers about Rao Trade's educational content and simulated trading demo.",
};

const questions = [
  [
    "Does Rao Trade execute real trades?",
    "No. The current site is an educational prototype. Practice actions are saved in your browser and are never sent to a broker.",
  ],
  [
    "Are the charts and prices live?",
    "No. Quotes and charts are illustrative sample data, not a live market feed.",
  ],
  [
    "Is this financial or investment advice?",
    "No. The lessons explain general market concepts and do not recommend buying or selling any asset.",
  ],
  [
    "What information is saved?",
    "An optional display name, demo-session marker, and practice activity may be saved in this browser's local storage. Clear this site's browser data to remove it.",
  ],
  [
    "Do I need to create an account?",
    "No password or account is needed for the demo. A display name is optional and stays in this browser.",
  ],
  [
    "Where can I ask for help?",
    "Use the contact page for questions about the website or learning resources. Do not send passwords or sensitive financial information.",
  ],
];

export default function FAQPage() {
  return (
    <InfoPageLayout
      eyebrow="Help center"
      title="Frequently asked questions"
      description="Quick answers about the Rao Trade learning resources and simulated demo."
    >
      <div className="grid gap-4">
        {questions.map(([question, answer]) => (
          <article key={question} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-black text-slate-950">{question}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p>
          </article>
        ))}
      </div>
      <Link href="/contact/" className="mt-8 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">
        Still need help? Contact support →
      </Link>
    </InfoPageLayout>
  );
}

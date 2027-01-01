import Link from "next/link";
import InfoPageLayout from "../components/InfoPageLayout";

export const metadata = {
  title: "Learning Center | Rao Trade",
  description: "Introductory lessons on market fundamentals, charts, order types, and risk awareness.",
};

const lessons = [
  {
    number: "01",
    title: "Market fundamentals",
    intro: "A market brings buyers and sellers together to exchange financial instruments.",
    points: [
      "Learn what exchanges and market participants do.",
      "Compare common asset classes and how their trading hours can differ.",
      "Read a quote and understand the difference between bid and ask prices.",
    ],
  },
  {
    number: "02",
    title: "Candlesticks and timeframes",
    intro: "A candle summarizes price movement over a selected interval; it does not predict what happens next.",
    points: [
      "Identify the open, high, low, and close of a candle.",
      "See how changing a chart timeframe changes the amount of detail.",
      "Use charts to describe historical movement, not as a guaranteed signal.",
    ],
  },
  {
    number: "03",
    title: "Market and limit orders",
    intro: "Order types describe instructions for submitting a trade; execution and price are not guaranteed.",
    points: [
      "A market order seeks execution at the best available price, which may move.",
      "A limit order sets a price boundary, but may not execute.",
      "Review order details carefully in the practice interface.",
    ],
  },
  {
    number: "04",
    title: "Risk awareness",
    intro: "Every market activity involves uncertainty, and risk controls cannot remove the possibility of loss.",
    points: [
      "Consider position size and potential loss before a practice activity.",
      "Understand that volatility can make prices move quickly.",
      "Use the demo tools for learning only, not to make financial decisions.",
    ],
  },
];

export default function LearnPage() {
  return (
    <InfoPageLayout
      eyebrow="Rao Trade Learning Center"
      title="Learn the fundamentals, one concept at a time"
      description="These introductory lessons explain common market terms and tools. They are educational only—not trading signals or financial advice."
    >
      <div className="grid gap-5">
        {lessons.map((lesson) => (
          <article key={lesson.number} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-sm font-black text-blue-700">{lesson.number}</span>
              <h2 className="text-xl font-black text-slate-950">{lesson.title}</h2>
            </div>
            <p className="mt-5 leading-7 text-slate-700">{lesson.intro}</p>
            <ul className="mt-4 grid gap-2.5">
              {lesson.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-bold text-amber-950">Learning disclaimer</h2>
        <p className="mt-2 text-sm leading-6 text-amber-900">
          All examples and practice activity are simulated. Market prices can move
          against you; this material does not recommend buying or selling any asset.
        </p>
        <Link href="/login/" className="mt-4 inline-flex text-sm font-bold text-blue-800 hover:text-blue-950">
          Open the practice demo →
        </Link>
      </div>
    </InfoPageLayout>
  );
}

import InfoPageLayout from "../components/InfoPageLayout";

export const metadata = {
  title: "Terms of Use | Rao Trade",
  description: "Terms for using the Rao Trade educational and simulated trading demo.",
};

export default function TermsPage() {
  return (
    <InfoPageLayout
      eyebrow="Terms of use · Demo"
      title="Using the Rao Trade demo"
      description="These plain-language terms describe the current educational prototype. They are not a substitute for reviewed terms prepared for the operating business and its jurisdiction."
    >
      <div className="grid gap-8 text-sm leading-7 text-slate-700">
        <section>
          <h2 className="text-lg font-black text-slate-950">Education only</h2>
          <p className="mt-2">
            Rao Trade provides introductory educational material. It is not
            financial, investment, tax, or legal advice, and it does not
            recommend buying or selling any asset.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-950">Simulated interface</h2>
          <p className="mt-2">
            Prices and charts are illustrative and are not live market data.
            Practice actions are recorded locally for demonstration only; they
            are not sent to a broker and do not represent executed trades,
            holdings, profit, or loss.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-950">Market risk</h2>
          <p className="mt-2">
            Financial markets involve risk, including loss of capital. A
            simulated result does not predict or guarantee future performance.
            Do not rely on demo data to make financial decisions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-950">Contact</h2>
          <p className="mt-2">
            Questions about these demo terms can be sent to{" "}
            <a className="font-bold text-blue-700 hover:text-blue-900" href="mailto:info@raotrade.com">
              info@raotrade.com
            </a>.
          </p>
        </section>

        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
          These demo terms need review by qualified counsel before the website is
          used as a commercial or real-money trading service.
        </p>
      </div>
    </InfoPageLayout>
  );
}

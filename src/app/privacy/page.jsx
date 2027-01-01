import InfoPageLayout from "../components/InfoPageLayout";

export const metadata = {
  title: "Privacy Notice | Rao Trade",
  description: "Privacy information for the Rao Trade simulated learning demo.",
};

export default function PrivacyPage() {
  return (
    <InfoPageLayout
      eyebrow="Privacy notice · Demo"
      title="How this demo handles information"
      description="This notice describes the current educational prototype. It must be reviewed and updated for the operating legal entity, hosting configuration, and applicable jurisdiction before a production launch."
    >
      <div className="grid gap-8 text-sm leading-7 text-slate-700">
        <section>
          <h2 className="text-lg font-black text-slate-950">Information stored in your browser</h2>
          <p className="mt-2">
            The demo can store an optional display name, a demo-session marker,
            and practice activity in this browser’s local storage. This is used
            to show your demo session and practice history on this device.
          </p>
          <p className="mt-2">
            This information remains in the browser until its site data is
            cleared. It is not an account and does not sync to another device.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-950">Information this demo does not request</h2>
          <p className="mt-2">
            The current demo does not ask for a password, identity document,
            payment details, or brokerage credentials. It does not submit
            practice orders to a broker or process deposits or withdrawals.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-950">Hosting and contact</h2>
          <p className="mt-2">
            The website is hosted separately from this local demo storage. The
            hosting provider may process technical request information under its
            own terms and policies; review those policies for details.
          </p>
          <p className="mt-2">
            For questions about this notice, email{" "}
            <a className="font-bold text-blue-700 hover:text-blue-900" href="mailto:info@raotrade.com">
              info@raotrade.com
            </a>.
          </p>
        </section>

        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
          This is an informational demo notice, not a final legal privacy policy.
          Confirm the data flows, legal entity, providers, and applicable law before launch.
        </p>
      </div>
    </InfoPageLayout>
  );
}

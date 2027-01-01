import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Preliminary website terms for GIYANSH GLOBAL SERVICE and RAO TRADE, subject to business and legal review.",
  alternates: { canonical: "/terms-and-conditions/" },
  openGraph: {
    title: "Terms & Conditions",
    description:
      "Preliminary website terms for GIYANSH GLOBAL SERVICE and RAO TRADE.",
    url: "/terms-and-conditions/",
  },
};

export default function TermsAndConditionsPage() {
  return <PolicyPage policy={policyPages["terms-and-conditions"]} />;
}

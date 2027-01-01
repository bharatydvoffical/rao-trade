import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Preliminary website terms for GIYANSH GLOBAL SERVICE and RAO TRADE.",
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
  return <PolicyPage policy={policyPages["terms-and-conditions"]} />;
}

import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Refund Policy",
  description:
    "Preliminary refund information for GIYANSH GLOBAL SERVICE and RAO TRADE. Actual transaction terms require confirmation.",
  alternates: { canonical: "/refund-policy/" },
  openGraph: {
    title: "Refund Policy",
    description:
      "Preliminary refund information for GIYANSH GLOBAL SERVICE and RAO TRADE.",
    url: "/refund-policy/",
  },
};

export default function RefundPolicyPage() {
  return <PolicyPage policy={policyPages["refund-policy"]} />;
}

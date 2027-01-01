import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Cancellation Policy",
  description:
    "Preliminary cancellation information for GIYANSH GLOBAL SERVICE and RAO TRADE. Actual transaction terms require confirmation.",
  alternates: { canonical: "/cancellation-policy/" },
  openGraph: {
    title: "Cancellation Policy",
    description:
      "Preliminary cancellation information for GIYANSH GLOBAL SERVICE and RAO TRADE.",
    url: "/cancellation-policy/",
  },
};

export default function CancellationPolicyPage() {
  return <PolicyPage policy={policyPages["cancellation-policy"]} />;
}

import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Preliminary privacy notice for GIYANSH GLOBAL SERVICE and RAO TRADE. Draft details require verification against actual data practices.",
  alternates: { canonical: "/privacy-policy/" },
  openGraph: {
    title: "Privacy Policy",
    description:
      "Preliminary privacy notice for GIYANSH GLOBAL SERVICE and RAO TRADE.",
    url: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return <PolicyPage policy={policyPages["privacy-policy"]} />;
}

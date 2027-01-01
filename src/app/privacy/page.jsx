import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Preliminary privacy notice for GIYANSH GLOBAL SERVICE and RAO TRADE.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  return <PolicyPage policy={policyPages["privacy-policy"]} />;
}

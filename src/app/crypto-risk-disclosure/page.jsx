import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Cryptocurrency Risk Disclosure",
  description:
    "Important digital-asset risks and current limitations of RAO TRADE.",
  alternates: { canonical: "/crypto-risk-disclosure/" },
  openGraph: {
    title: "Cryptocurrency Risk Disclosure",
    description:
      "Important digital-asset risks and current limitations of RAO TRADE.",
    url: "/crypto-risk-disclosure/",
  },
};

export default function CryptoRiskDisclosurePage() {
  return <PolicyPage policy={policyPages["crypto-risk-disclosure"]} />;
}

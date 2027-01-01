import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Financial Market Risk Disclosure",
  description:
    "Read RAO TRADE's preliminary financial market risk disclosure. Market information is not investment advice.",
  alternates: { canonical: "/risk-disclosure/" },
  openGraph: {
    title: "Financial Market Risk Disclosure",
    description:
      "Market and investment risk information for RAO TRADE.",
    url: "/risk-disclosure/",
  },
};

export default function RiskDisclosurePage() {
  return <PolicyPage policy={policyPages["risk-disclosure"]} />;
}

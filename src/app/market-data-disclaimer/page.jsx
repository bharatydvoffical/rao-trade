import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Market Data Disclaimer",
  description:
    "Market-data source, timing and status disclaimers for RAO TRADE. No provider is currently connected.",
  alternates: { canonical: "/market-data-disclaimer/" },
  openGraph: {
    title: "Market Data Disclaimer",
    description:
      "Market-data source, timing and status disclosures for RAO TRADE.",
    url: "/market-data-disclaimer/",
  },
};

export default function MarketDataDisclaimerPage() {
  return <PolicyPage policy={policyPages["market-data-disclaimer"]} />;
}

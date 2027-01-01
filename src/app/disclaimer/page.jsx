import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Disclaimer",
  description:
    "Website disclaimer for GIYANSH GLOBAL SERVICE and RAO TRADE. Unverified business details and capabilities are not represented as facts.",
  alternates: { canonical: "/disclaimer/" },
  openGraph: {
    title: "Disclaimer",
    description:
      "Website disclaimer for GIYANSH GLOBAL SERVICE and RAO TRADE.",
    url: "/disclaimer/",
  },
};

export default function DisclaimerPage() {
  return <PolicyPage policy={policyPages.disclaimer} />;
}

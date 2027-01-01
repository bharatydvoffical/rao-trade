import PolicyPage from "../components/PolicyPage";
import { policyPages } from "../../lib/policies";

export const metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "Preliminary shipping and delivery information for RAO TRADE. No service areas or timelines are promised.",
  alternates: { canonical: "/shipping-delivery-policy/" },
  openGraph: {
    title: "Shipping & Delivery Policy",
    description:
      "Preliminary shipping and delivery information for RAO TRADE.",
    url: "/shipping-delivery-policy/",
  },
};

export default function ShippingDeliveryPolicyPage() {
  return <PolicyPage policy={policyPages["shipping-delivery-policy"]} />;
}

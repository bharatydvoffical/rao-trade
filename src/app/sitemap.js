import { siteConfig } from "../lib/site-config";

export const dynamic = "force-static";

const routes = [
  "",
  "/about/",
  "/rao-trade/",
  "/contact/",
  "/risk-disclosure/",
  "/crypto-risk-disclosure/",
  "/market-data-disclaimer/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/refund-policy/",
  "/cancellation-policy/",
  "/shipping-delivery-policy/",
  "/disclaimer/",
];

export default function sitemap() {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.domain}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.6,
  }));
}

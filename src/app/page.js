import MarketTerminal from "./components/MarketTerminal";
import TradingNavbar from "./components/TradingNavbar";
import SiteFooter from "./components/SiteFooter";

export const metadata = {
  title: "Financial Markets & Market Information",
  description:
    "Explore Indian and US stocks, crypto assets, commodities, indices and currency information with RAO TRADE. Market data is unavailable until a licensed provider is configured.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "RAO TRADE | Financial Markets & Market Information",
    description:
      "Market information and education from RAO TRADE, a brand of GIYANSH GLOBAL SERVICE. Quotes are not live until a licensed provider is connected.",
    url: "https://giyanshglobalservice.online/",
  },
  twitter: {
    card: "summary",
    title: "RAO TRADE | Financial Markets & Market Information",
    description:
      "Market information and education. No live feed or trade execution is enabled.",
  },
};

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GIYANSH GLOBAL SERVICE",
  url: "https://giyanshglobalservice.online/",
  brand: {
    "@type": "Brand",
    name: "RAO TRADE",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d17]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <TradingNavbar />
      <MarketTerminal />
      <SiteFooter />
    </main>
  );
}

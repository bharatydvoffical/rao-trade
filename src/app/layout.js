import "./globals.css";

const siteUrl = "https://giyanshglobalservice.online";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RAO TRADE | Financial Market Information",
    template: "%s | RAO TRADE",
  },
  description:
    "RAO TRADE is a financial market information and education brand of GIYANSH GLOBAL SERVICE. Market prices are unavailable until a licensed provider is configured.",
  openGraph: {
    type: "website",
    siteName: "RAO TRADE",
    title: "RAO TRADE | Financial Market Information",
    description:
      "Financial market information and education from RAO TRADE. Market data is unavailable until a licensed provider is configured.",
  },
  twitter: {
    card: "summary",
    title: "RAO TRADE | Financial Market Information",
    description:
      "Financial market information and education. No live feed is currently connected.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

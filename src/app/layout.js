import "./globals.css";

const siteUrl = "https://giyanshglobalservice.online";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GIYANSH GLOBAL SERVICE | RAO TRADE",
    template: "%s | GIYANSH GLOBAL SERVICE",
  },
  description:
    "GIYANSH GLOBAL SERVICE is the company behind RAO TRADE, its separate trading brand. Explore company information and the RAO TRADE catalogue.",
  openGraph: {
    type: "website",
    siteName: "GIYANSH GLOBAL SERVICE",
    title: "GIYANSH GLOBAL SERVICE | RAO TRADE",
    description:
      "Meet GIYANSH GLOBAL SERVICE and discover RAO TRADE, its separate trading brand.",
  },
  twitter: {
    card: "summary",
    title: "GIYANSH GLOBAL SERVICE | RAO TRADE",
    description:
      "Meet GIYANSH GLOBAL SERVICE and discover RAO TRADE, its separate trading brand.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

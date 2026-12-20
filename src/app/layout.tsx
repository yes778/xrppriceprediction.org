import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileTradeBar } from "@/components/MobileTradeBar";
import { PRIMARY_EXCHANGES } from "@/lib/affiliates";
import { getMarketSnapshot } from "@/lib/market";
import { SITE } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "XRP Price Prediction 2027 & 2030 | Live XRP Forecast",
    template: "%s | XRP Price Prediction",
  },
  description:
    "XRP price prediction for the next 7 days, 30 days, 2027 and 2030. Live XRP price, charts, calculator, and a simple guide to buying XRP.",
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: "XRP Price Prediction 2027 & 2030 | Live XRP Forecast",
    description:
      "XRP price prediction for the next 7 days, 30 days, 2027 and 2030. Live XRP price, charts, calculator, and a simple guide to buying XRP.",
  },
  keywords: [
    "xrp price prediction",
    "xrp forecast",
    "xrp price prediction 2027",
    "xrp price prediction 2030",
    "xrp price",
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const market = await getMarketSnapshot();

  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-20 md:pb-0">
        <Header
          price={market.price}
          change24h={market.change24h}
          buyHref={PRIMARY_EXCHANGES[0].href}
        />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileTradeBar href={PRIMARY_EXCHANGES[0].href} />
      </body>
    </html>
  );
}

import { PageIntro, PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About, Data Sources and Disclaimer",
  description:
    "About XRP Price Prediction: data sources, forecast method, affiliate disclosure, and risk disclaimer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell sidebar={false}>
      <PageIntro
        eyebrow="Trust"
        title="About and Disclaimer"
        description="XRP Price Prediction is an independent information site. It is not affiliated with Ripple, the XRP Ledger, or any exchange."
      />
      <article className="panel prose-legal space-y-4 p-6">
        <h2>What this site does</h2>
        <p>
          We publish a live XRP price, historical charts, a rules-based forecast, a calculator, and
          a beginner guide to buying XRP. The goal is to help search visitors understand the market
          before they decide whether to trade.
        </p>
        <h2>Data sources</h2>
        <p>
          Spot prices and history closes come from Binance public market data. The price chart is a
          TradingView widget for BITSTAMP:XRPUSD. Market capitalization,
          ranking, volume, and backup figures come from CoinGecko, with Coinlore used if CoinGecko
          is unavailable. Data is cached and refreshed about every 10 minutes. Figures can lag the
          live order book.
        </p>
        <h2>Forecast method</h2>
        <p>
          Short-term predictions use moving averages, momentum, support and resistance, and realized
          volatility. Long-term 2027 and 2030 figures are bear, base, and bull scenarios with damped
          historical returns. None of these outputs are guarantees.
        </p>
        <h2>Affiliate disclosure</h2>
        <p>
          Some exchange buttons are referral links. If you register or trade through those links, we
          may earn a commission. That does not change the price you pay on the exchange, and it does
          not make us a broker or advisor.
        </p>
        <h2>No financial advice</h2>
        <p>
          Nothing on this website is investment, legal, or tax advice. Crypto assets are volatile
          and you can lose some or all of your capital. Do your own research and consider local
          regulations before you buy or sell XRP.
        </p>
      </article>
    </PageShell>
  );
}

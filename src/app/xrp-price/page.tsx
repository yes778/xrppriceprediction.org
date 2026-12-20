import Link from "next/link";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { MarketStats } from "@/components/MarketStats";
import { PageIntro, PageShell } from "@/components/PageShell";
import { PriceChart } from "@/components/PriceChart";
import { RiskNotice } from "@/components/RiskNotice";
import type { FaqItem } from "@/lib/faq";
import { PRICE_FAQ } from "@/lib/faq";
import {
  formatCompactUsd,
  formatDateTime,
  formatNumber,
  formatPct,
  formatPrice,
} from "@/lib/format";
import { getDashboardData } from "@/lib/market";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "XRP Price Today: Live XRP to USD, Market Cap and Volume",
  description:
    "Live XRP price today in USD, with 24-hour change, high, low, market cap, volume, and an XRP to USD conversion table. Updated throughout the day.",
  path: "/xrp-price",
});

const XRP_AMOUNTS = [1, 10, 100, 1000, 10000] as const;
const USD_AMOUNTS = [100, 500, 1000, 5000] as const;
const SELL_FEE = 0.001;

function sourceLabel(source: string) {
  if (source === "Coinlore + Binance") return "Binance spot price and Coinlore";
  if (source === "CoinGecko + Binance") return "Binance spot price and CoinGecko";
  return source;
}

function rangeChange(points: { p: number }[]) {
  const first = points[0]?.p;
  const last = points[points.length - 1]?.p;
  if (!first || !last) return null;
  return ((last - first) / first) * 100;
}

export default async function PricePage() {
  const { market, charts } = await getDashboardData();
  const spot = market.price;
  const updated = formatDateTime(market.updatedAt);
  const weekChange = rangeChange(charts["7d"]);
  const monthChange = rangeChange(charts["30d"]);
  const dayRange =
    spot && market.high24h && market.low24h && market.high24h > market.low24h
      ? ((spot - market.low24h) / (market.high24h - market.low24h)) * 100
      : null;
  const athGap =
    spot && market.ath && market.ath > 0 ? ((spot - market.ath) / market.ath) * 100 : null;

  const liveFaq: FaqItem[] = spot
    ? [
        {
          q: "What is the XRP price in USD right now?",
          a: `The current XRP price is ${formatPrice(spot)}. Over the last 24 hours the quote is ${formatPct(market.change24h)}, with a high of ${formatPrice(market.high24h)} and a low of ${formatPrice(market.low24h)}. This figure was updated ${updated}.`,
        },
        {
          q: "How much is 1,000 XRP worth today?",
          a: `At ${formatPrice(spot)}, 1,000 XRP is worth ${formatPrice(spot * 1000, 2)} before fees. After a 0.10% sell fee, the cash value is about ${formatPrice(spot * 1000 * (1 - SELL_FEE), 2)}.`,
        },
      ]
    : [];
  const faq = [...liveFaq, ...PRICE_FAQ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "XRP Price Today",
        url: `${SITE.url}/xrp-price`,
        description:
          "Live XRP price in US dollars, with 24-hour change, market capitalization, volume, and XRP to USD conversions.",
        dateModified: market.updatedAt,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "XRP Price Today",
            item: `${SITE.url}/xrp-price`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Live quote"
        title="XRP Price Today"
        description="The XRP price today is the live XRP/USD quote. This page shows the current price, the 24-hour move, market capitalization, trading volume, and simple XRP to USD conversions."
        updatedAt={updated}
      />

      <section className="panel p-6" id="quick-answer">
        <h2 className="font-display text-2xl">Quick answer</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          {spot ? (
            <>
              The XRP price today is {formatPrice(spot)}. The 24-hour change is{" "}
              {formatPct(market.change24h)}, between a low of {formatPrice(market.low24h)} and a high
              of {formatPrice(market.high24h)}. Market capitalization is about{" "}
              {formatCompactUsd(market.marketCap)}, and 24-hour volume is about{" "}
              {formatCompactUsd(market.volume24h)}. At this price, 1,000 XRP is worth{" "}
              {formatPrice(spot * 1000, 2)} before fees.
            </>
          ) : (
            <>The live XRP price is temporarily unavailable. Check back after the next market update.</>
          )}
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Fact label="XRP / USD" value={formatPrice(spot)} />
          <Fact label="24h change" value={formatPct(market.change24h)} />
          <Fact label="Market rank" value={market.rank ? `#${market.rank}` : "—"} />
          <Fact label="Price source" value={`${sourceLabel(market.source)}. Updated ${updated}.`} />
        </dl>
      </section>

      <nav className="panel p-5" aria-label="On this page">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">On this page</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <li><a className="text-cyan" href="#live-price">Live XRP price</a></li>
          <li><a className="text-cyan" href="#xrp-to-usd">XRP to USD conversion</a></li>
          <li><a className="text-cyan" href="#usd-to-xrp">USD to XRP conversion</a></li>
          <li><a className="text-cyan" href="#read-the-quote">How to read the quote</a></li>
          <li><a className="text-cyan" href="#market-cap">Market cap and volume</a></li>
          <li><a className="text-cyan" href="#what-moves">What moves the XRP price</a></li>
        </ul>
      </nav>

      <section className="panel p-6" id="live-price">
        <p className="text-sm text-muted">XRP / USD</p>
        <p className="mt-2 font-display text-5xl">{formatPrice(spot)}</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          24-hour change {formatPct(market.change24h)}. Rank {market.rank ? `#${market.rank}` : "n/a"}.
          Circulating supply {formatNumber(market.circulatingSupply, 0)} XRP.
          {market.ath ? <> All-time high {formatPrice(market.ath)}.</> : null}
        </p>
      </section>

      <MarketStats market={market} />
      <RiskNotice />
      <ExchangeCTA title="Buy XRP at the live market" />
      <PriceChart charts={charts} initialRange="24h" />

      {spot && (
        <section className="panel max-w-full overflow-hidden" id="xrp-to-usd">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">XRP to USD conversion</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              This table converts XRP into US dollars at the current price of {formatPrice(spot)}.
              USD value = XRP amount × XRP price. The last column subtracts a 0.10% sell fee.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">XRP amount</th>
                  <th className="px-5 py-3 font-medium">USD value</th>
                  <th className="px-5 py-3 font-medium">After 0.10% sell fee</th>
                </tr>
              </thead>
              <tbody>
                {XRP_AMOUNTS.map((amount) => (
                  <tr key={amount} className="border-t border-line">
                    <td className="px-5 py-3">{formatNumber(amount, 0)} XRP</td>
                    <td className="px-5 py-3">{formatPrice(spot * amount, 2)}</td>
                    <td className="px-5 py-3">{formatPrice(spot * amount * (1 - SELL_FEE), 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {spot && (
        <section className="panel max-w-full overflow-hidden" id="usd-to-xrp">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">USD to XRP conversion</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              This table estimates how much XRP a USD amount buys at {formatPrice(spot)}, before
              trading fees. XRP amount = USD amount ÷ XRP price.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[24rem] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">USD amount</th>
                  <th className="px-5 py-3 font-medium">XRP amount</th>
                </tr>
              </thead>
              <tbody>
                {USD_AMOUNTS.map((amount) => (
                  <tr key={amount} className="border-t border-line">
                    <td className="px-5 py-3">{formatPrice(amount, 2)}</td>
                    <td className="px-5 py-3">{formatNumber(amount / spot, 2)} XRP</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="read-the-quote">How to read the XRP price today</h2>
        <ol>
          <li>Start with the XRP/USD quote. That is the latest price used on this page.</li>
          <li>Check the 24-hour change to see whether the last day was up or down.</li>
          <li>Compare the price with the 24-hour high and low.</li>
          <li>Use market cap and volume as size and activity context.</li>
          <li>Open the chart, then check history or the forecast if you need a longer view.</li>
        </ol>
        {dayRange != null && spot && (
          <p>
            The current price sits about {dayRange.toFixed(0)}% of the way from the 24-hour low of{" "}
            {formatPrice(market.low24h)} to the 24-hour high of {formatPrice(market.high24h)}. A
            reading near 100% means price is close to the session high. A reading near 0% means price
            is close to the session low.
          </p>
        )}
        {(weekChange != null || monthChange != null) && (
          <p>
            {weekChange != null ? <>Over the chart’s 7-day window, XRP is {formatPct(weekChange)}. </> : null}
            {monthChange != null ? <>Over the 30-day window, XRP is {formatPct(monthChange)}.</> : null}
          </p>
        )}
        {athGap != null && market.ath && (
          <p>
            The live price is {formatPct(athGap)} versus the all-time high of {formatPrice(market.ath)}.
          </p>
        )}

        <h2 id="market-cap">XRP market cap and trading volume</h2>
        <p>
          Market capitalization estimates the dollar size of circulating XRP. Market cap = XRP price ×
          circulating supply. At the current quote, market cap is about{" "}
          {formatCompactUsd(market.marketCap)} and circulating supply is{" "}
          {formatNumber(market.circulatingSupply, 0)} XRP.
        </p>
        <p className="formula">Market cap = XRP price × circulating supply</p>
        <p>
          24-hour volume is about {formatCompactUsd(market.volume24h)}. Volume measures how much XRP
          changed hands in the last day. It is a liquidity clue. A quiet session can move price on
          smaller orders than a busy session.
        </p>
        <p className="formula">USD value = XRP amount × XRP price</p>
        <p className="formula">XRP amount = USD amount ÷ XRP price</p>

        <h2 id="what-moves">What moves the XRP price</h2>
        <p>
          XRP trades globally, so the quote on this page is a USD snapshot from public market data.
          The price can change when buyers and sellers reprice the order book.
        </p>
        <ul>
          <li>Bitcoin direction and overall crypto risk appetite</li>
          <li>Liquidity on large XRP spot markets</li>
          <li>Payment, ETF, and regulatory headlines</li>
          <li>Broader dollar and risk-asset moves</li>
        </ul>
        <p>
          Exchange quotes can differ by a small amount because each venue has its own order book,
          fees, and trading pair. Use this page for the reference price, then confirm the live market
          before you place an order.
        </p>

        <h2>Live price, history, and forecast</h2>
        <p>
          This page answers what XRP is worth now. The{" "}
          <Link href="/xrp-price-history">XRP price history</Link> page shows how the quote moved over
          7 days, 30 days, and one year. The{" "}
          <Link href="/xrp-price-prediction">XRP price prediction</Link> page turns recent data into a
          7-day range, a 30-day range, and 2027 and 2030 scenarios. To test a buy price against a
          target, use the <Link href="/xrp-calculator">XRP calculator</Link>.
        </p>

        <h2>Where the XRP price comes from</h2>
        <p>
          The current source is {sourceLabel(market.source)}, last updated {updated}. Spot price,
          24-hour change, high, and low come from public market data. Market cap, rank, and supply
          come from the market snapshot used across this site. Data is cached and refreshed about
          every 10 minutes, so the quote can lag a fast tape.
        </p>
      </article>

      <ExchangeCTA title="Trade XRP after you check the live price" />
      <FaqList items={faq} title="XRP price FAQ" defaultOpen />
    </PageShell>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line px-4 py-3">
      <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-2 text-sm text-text">{value}</dd>
    </div>
  );
}

import Link from "next/link";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { MarketStats } from "@/components/MarketStats";
import { PageIntro, PageShell } from "@/components/PageShell";
import { HorizonCard, YearCard } from "@/components/PredictionCards";
import { PriceChart } from "@/components/PriceChart";
import { RiskNotice } from "@/components/RiskNotice";
import { HOME_FAQ } from "@/lib/faq";
import { formatDateTime, formatPct, formatPrice, changeTone } from "@/lib/format";
import { getDashboardData } from "@/lib/market";
import { getForecastBundle } from "@/lib/prediction";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { PRIMARY_EXCHANGES } from "@/lib/affiliates";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "XRP Price Prediction 2026 & 2030 | Live XRP Forecast",
  description:
    "See the latest XRP price prediction, live XRP/USD quote, 7-day and 30-day forecast range, and long-term 2026–2030 scenarios.",
  path: "/",
});

export default async function HomePage() {
  const [{ market, charts }, { model }] = await Promise.all([
    getDashboardData(),
    getForecastBundle(),
  ]);
  const tone = changeTone(market.change24h);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "XRP Price Prediction",
    url: SITE.url,
    description: "Independent XRP price prediction, live price, charts, and calculator.",
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Live market desk"
        title="XRP Price Prediction"
        description="Track the live XRP price, review a rules-based short-term forecast, and compare long-term 2026 and 2030 scenarios before you trade."
        updatedAt={formatDateTime(market.updatedAt)}
      />

      <section className="panel p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm text-muted">Current XRP price</p>
            <p className="mt-2 font-display text-5xl">{formatPrice(market.price)}</p>
            <p className={`mt-2 text-lg ${tone === "up" ? "tone-up" : tone === "down" ? "tone-down" : "tone-flat"}`}>
              {formatPct(market.change24h)} in 24 hours
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/xrp-price-prediction" className="btn-ghost">
              Full XRP forecast
            </Link>
            <a
              className="btn-gold"
              href={PRIMARY_EXCHANGES[0].href}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              Buy XRP now
            </a>
          </div>
        </div>
      </section>

      <MarketStats market={market} />
      <ExchangeCTA />

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan">Core forecast</p>
            <h2 className="font-display text-3xl">XRP prediction summary</h2>
          </div>
          <Link href="/xrp-price-prediction" className="text-sm text-cyan">
            Open full model →
          </Link>
        </div>
        <p className="text-sm leading-6 text-muted">{model.summary}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {model.shortTerm.map((forecast) => (
            <HorizonCard key={forecast.id} forecast={forecast} />
          ))}
          {model.longTerm
            .filter((scenario) => scenario.year === 2030)
            .map((scenario) => (
              <YearCard key={scenario.year} scenario={scenario} />
            ))}
        </div>
        <RiskNotice />
      </section>

      <PriceChart charts={charts} />
      <ExchangeCTA
        title="See live XRP trading"
        subtitle="Open a spot market after you review the chart. We show Binance and Gate first so you can compare fills."
      />
      <FaqList items={HOME_FAQ} title="XRP price prediction FAQ" />
    </PageShell>
  );
}

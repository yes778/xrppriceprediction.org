import Link from "next/link";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { PageIntro, PageShell } from "@/components/PageShell";
import { HorizonCard, ModelFacts, YearCard } from "@/components/PredictionCards";
import { RiskNotice } from "@/components/RiskNotice";
import type { FaqItem } from "@/lib/faq";
import { PREDICTION_FAQ } from "@/lib/faq";
import { formatDateTime, formatPct, formatPrice } from "@/lib/format";
import { getForecastBundle } from "@/lib/prediction";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "XRP Price Prediction: 7-Day, 30-Day, 2027 and 2030 Forecast",
  description:
    "XRP price prediction with a 7-day and 30-day range, plus 2027 and 2030 bear, base, and bull scenarios. See the live price, method, and forecast limits.",
  path: "/xrp-price-prediction",
});

function sourceLabel(source: string) {
  if (source === "Coinlore + Binance") return "Binance spot price and Coinlore";
  if (source === "CoinGecko + Binance") return "Binance spot price and CoinGecko";
  return source;
}

function vsSpot(value: number, spot: number) {
  return ((value - spot) / spot) * 100;
}

export default async function PredictionPage() {
  const { market, model } = await getForecastBundle();
  const spot = market.price;
  const updated = formatDateTime(market.updatedAt);
  const shortTerm = model.shortTerm.filter(
    (forecast) => !forecast.label.includes("2026") && !forecast.horizon.includes("2026"),
  );
  const longTerm = model.longTerm.filter((scenario) => scenario.year !== 2026);
  const week = shortTerm.find((forecast) => forecast.id === "7d");
  const month = shortTerm.find((forecast) => forecast.id === "30d");
  const year2027 = longTerm.find((scenario) => scenario.year === 2027);
  const year2030 = longTerm.find((scenario) => scenario.year === 2030);

  const liveFaq: FaqItem[] = [];
  if (spot && week) {
    liveFaq.push({
      q: "What is the XRP price prediction for the next 7 days?",
      a: `At a spot price of ${formatPrice(spot)}, the 7-day base case is ${formatPrice(week.target)}, inside a ${formatPrice(week.low)} to ${formatPrice(week.high)} range. The base case is ${formatPct(week.changePct)} versus spot. This range refreshes with market data.`,
    });
  }
  if (spot && year2027) {
    liveFaq.push({
      q: "How high could XRP go in 2027?",
      a: `The current 2027 bull scenario is ${formatPrice(year2027.bull)}. The base scenario is ${formatPrice(year2027.base)} and the bear scenario is ${formatPrice(year2027.bear)}. These are model paths from the spot price of ${formatPrice(spot)}, and XRP can finish outside them.`,
    });
  }
  const faq = [...liveFaq, ...PREDICTION_FAQ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "XRP Price Prediction",
        url: `${SITE.url}/xrp-price-prediction`,
        description:
          "Rules-based XRP price prediction for the next 7 days and 30 days, with 2027 and 2030 bear, base, and bull scenarios.",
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
            name: "XRP Price Prediction",
            item: `${SITE.url}/xrp-price-prediction`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Forecast model"
        title="XRP Price Prediction"
        description="This XRP price prediction gives a 7-day range, a 30-day range, and 2027 and 2030 bear, base, and bull scenarios. The method, inputs, and limits are shown below the live numbers."
        updatedAt={updated}
      />

      <section className="panel p-6" id="quick-answer">
        <h2 className="font-display text-2xl">Quick answer</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          The XRP price prediction is a model range, built from the live price and recent daily closes.
          {spot && week ? (
            <>
              {" "}
              Spot XRP is {formatPrice(spot)}. The 7-day base case is {formatPrice(week.target)}, with
              a range of {formatPrice(week.low)} to {formatPrice(week.high)}.
            </>
          ) : null}
          {month ? (
            <>
              {" "}
              The 30-day base case is {formatPrice(month.target)}, with a range of{" "}
              {formatPrice(month.low)} to {formatPrice(month.high)}.
            </>
          ) : null}
          {year2027 ? (
            <>
              {" "}
              For 2027, the bear, base, and bull scenarios are {formatPrice(year2027.bear)},{" "}
              {formatPrice(year2027.base)}, and {formatPrice(year2027.bull)}.
            </>
          ) : null}
          {year2030 ? (
            <>
              {" "}
              For 2030, those scenarios are {formatPrice(year2030.bear)}, {formatPrice(year2030.base)},
              and {formatPrice(year2030.bull)}.
            </>
          ) : null}{" "}
          These figures are planning scenarios. They can be wrong.
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Fact label="Spot price used" value={formatPrice(spot)} />
          <Fact label="Model bias" value={model.bias.charAt(0).toUpperCase() + model.bias.slice(1)} />
          <Fact
            label="30-day volatility"
            value={model.volatility30d == null ? "—" : `${model.volatility30d.toFixed(1)}%`}
          />
          <Fact label="Price source" value={`${sourceLabel(market.source)}. Updated ${updated}.`} />
        </dl>
      </section>

      <nav className="panel p-5" aria-label="On this page">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">On this page</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <li><a className="text-cyan" href="#short-term">7-day and 30-day XRP forecast</a></li>
          <li><a className="text-cyan" href="#forecast-2027">XRP price prediction 2027</a></li>
          <li><a className="text-cyan" href="#forecast-2030">XRP price prediction 2030</a></li>
          <li><a className="text-cyan" href="#method">How the forecast is built</a></li>
          <li><a className="text-cyan" href="#limits">What the forecast leaves out</a></li>
          <li><a className="text-cyan" href="#calculator">Use the forecast in the calculator</a></li>
        </ul>
      </nav>

      <section className="panel p-6">
        <p className="text-sm text-muted">Spot price used by the model</p>
        <p className="mt-2 font-display text-4xl">{formatPrice(spot)}</p>
        <p className="mt-3 text-sm leading-6 text-muted">{model.summary}</p>
      </section>

      <ModelFacts model={model} />

      <section className="space-y-4" id="short-term">
        <h2 className="font-display text-3xl">Short-term XRP forecast</h2>
        <p className="text-sm leading-6 text-muted">
          The short-term XRP price prediction covers the next 7 days and the next 30 days. Each card
          shows a base case and a range around that base case.
        </p>
        <div className="grid gap-4">
          {shortTerm.map((forecast) => (
            <HorizonCard key={forecast.id} forecast={forecast} />
          ))}
        </div>
        {spot && shortTerm.length > 0 && (
          <div className="panel max-w-full overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Horizon</th>
                  <th className="px-5 py-3 font-medium">Base case</th>
                  <th className="px-5 py-3 font-medium">Range</th>
                  <th className="px-5 py-3 font-medium">Vs spot</th>
                </tr>
              </thead>
              <tbody>
                {shortTerm.map((forecast) => (
                  <tr key={forecast.id} className="border-t border-line">
                    <td className="px-5 py-3">{forecast.label}</td>
                    <td className="px-5 py-3">{formatPrice(forecast.target)}</td>
                    <td className="px-5 py-3">
                      {formatPrice(forecast.low)} – {formatPrice(forecast.high)}
                    </td>
                    <td className="px-5 py-3">{formatPct(forecast.changePct)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <RiskNotice />
      <ExchangeCTA
        title="Act on a live XRP market"
        subtitle="If you decide to trade after reviewing the forecast, use a major exchange and start small."
      />

      <section className="space-y-4" id="long-term">
        <h2 className="font-display text-3xl">Long-term XRP price prediction</h2>
        <p className="text-sm leading-6 text-muted">
          Long-range XRP forecasts are scenario maps. The model damps historical returns so one strong
          or weak stretch does not turn into an extreme 2027 or 2030 number. Bear is the weaker path,
          base is the middle path, and bull is the stronger path.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {longTerm.map((scenario) => (
            <YearCard key={scenario.year} scenario={scenario} />
          ))}
        </div>
        {spot && longTerm.length > 0 && (
          <div className="panel max-w-full overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Year</th>
                  <th className="px-5 py-3 font-medium">Bear</th>
                  <th className="px-5 py-3 font-medium">Base</th>
                  <th className="px-5 py-3 font-medium">Bull</th>
                  <th className="px-5 py-3 font-medium">Base vs spot</th>
                </tr>
              </thead>
              <tbody>
                {longTerm.map((scenario) => (
                  <tr key={scenario.year} className="border-t border-line">
                    <td className="px-5 py-3">{scenario.year}</td>
                    <td className="px-5 py-3">{formatPrice(scenario.bear)}</td>
                    <td className="px-5 py-3">{formatPrice(scenario.base)}</td>
                    <td className="px-5 py-3">{formatPrice(scenario.bull)}</td>
                    <td className="px-5 py-3">{formatPct(vsSpot(scenario.base, spot))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {year2027 && spot && (
        <section className="panel guide-copy space-y-3 p-6 text-sm" id="forecast-2027">
          <h2>XRP price prediction 2027</h2>
          <p>
            The 2027 XRP price prediction starts from the current price of {formatPrice(spot)} and
            compounds a damped annual return until the end of 2027. The base scenario is{" "}
            {formatPrice(year2027.base)}, which is {formatPct(vsSpot(year2027.base, spot))} versus
            spot. The bear scenario is {formatPrice(year2027.bear)}. The bull scenario is{" "}
            {formatPrice(year2027.bull)}.
          </p>
          <p>
            A 2027 forecast has more room for error than a 7-day range. Regulation, liquidity, Bitcoin
            direction, and exchange demand can all move XRP outside this band. Use the three paths to
            compare outcomes before you size a position.
          </p>
        </section>
      )}

      {year2030 && spot && (
        <section className="panel guide-copy space-y-3 p-6 text-sm" id="forecast-2030">
          <h2>XRP price prediction 2030</h2>
          <p>
            The 2030 XRP price prediction uses the same bear, base, and bull method, carried further
            forward. From {formatPrice(spot)}, the 2030 bear scenario is {formatPrice(year2030.bear)},
            the base scenario is {formatPrice(year2030.base)}, and the bull scenario is{" "}
            {formatPrice(year2030.bull)}. The base path is {formatPct(vsSpot(year2030.base, spot))}{" "}
            versus the current price.
          </p>
          <p>
            Four years of compounding widens the gap between bear and bull. Treat the 2030 figures as
            a map of possible ranges. Check the{" "}
            <Link href="/xrp-price-history">XRP price history</Link> to see how far the price has
            already moved over the past year.
          </p>
        </section>
      )}

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="method">How this XRP forecast is built</h2>
        <p>
          The short-term model reads daily closes and calculates three moving averages: 7-day, 30-day,
          and 90-day. It then measures trend, momentum, and the gap between price and the 30-day
          average.
        </p>
        <p className="formula">Trend = SMA 7 ÷ SMA 30 − 1</p>
        <p className="formula">Momentum = spot price ÷ SMA 30 − 1</p>
        <p className="formula">Daily drift = trend ÷ 22 + momentum ÷ 28 + mean reversion ÷ 36</p>
        <p>
          Daily drift is capped between −0.60% and +0.60%. The horizon target compounds that drift,
          with a tighter cap on the total move: 8% for 7 days and 14% for 30 days. The range uses
          realized volatility from the last 90 daily closes.
        </p>
        <p className="formula">Range width = spot × daily volatility × √days × 1.15</p>
        <p>
          Support is the lowest daily close of the last 30 sessions. Resistance is the highest daily
          close of the last 30 sessions. Bias is bullish when price is above the 7-day average and the
          7-day average is above the 30-day average. Bias is bearish when both comparisons point down.
          Otherwise the bias is neutral.
        </p>
        <p>
          The long-term view estimates an annual return from the available daily history, then damps
          it. Base annual return is kept between −5% and +16%. Bear sits 14 percentage points below
          base, and bull sits 16 percentage points above base, each with its own cap.
        </p>
        <p className="formula">Scenario price = spot × (1 + annual return) ^ years</p>
        {model.sma7 && model.sma30 && model.support && model.resistance ? (
          <p>
            Current inputs: SMA 7 is {formatPrice(model.sma7)}, SMA 30 is {formatPrice(model.sma30)},
            SMA 90 is {formatPrice(model.sma90)}, 30-day support is {formatPrice(model.support)}, and
            30-day resistance is {formatPrice(model.resistance)}.
          </p>
        ) : null}

        <h2 id="read-the-range">How to read the XRP prediction range</h2>
        <ol>
          <li>Start with the live spot price and the model bias.</li>
          <li>Read the 7-day base case, then the low and high of that range.</li>
          <li>Compare the 30-day range. A wider band means more possible paths.</li>
          <li>For 2027 and 2030, compare bear, base, and bull instead of using one target.</li>
          <li>If you test a price, copy it into the calculator and include the downside case.</li>
        </ol>

        <h2 id="limits">What this XRP price prediction leaves out</h2>
        <ul>
          <li>Order-book depth, funding rates, and liquidation levels</li>
          <li>News, court rulings, ETF flows, and exchange outages</li>
          <li>On-chain whale transfers and stablecoin liquidity</li>
          <li>A single guaranteed price for 2027 or 2030</li>
        </ul>

        <h2 id="calculator">How to use the forecast with the XRP calculator</h2>
        <p>
          Open the <Link href="/xrp-calculator">XRP calculator</Link>, keep the live buy price or enter
          your own cost, and paste a 7-day, 30-day, 2027, or 2030 figure into the target field. Run the
          same amount against the low end of the range so the profit case and the downside case sit
          side by side. Confirm the quote on the <Link href="/xrp-price">live XRP price</Link> page
          before you change the buy price. If you still need an exchange account, use the{" "}
          <Link href="/how-to-buy-xrp">how to buy XRP</Link> guide after the math is done.
        </p>

        <h2>Where the forecast numbers come from</h2>
        <p>
          Spot price and daily closes come from public market data. The current source is{" "}
          {sourceLabel(market.source)}, last updated {updated}. Moving averages, volatility, support,
          resistance, and the 2027 and 2030 scenarios are calculated from those closes and the spot
          price. The last updated time at the top of this page is the market timestamp used by the
          model.
        </p>
      </article>

      <ExchangeCTA title="Trade XRP after you review the range" />
      <FaqList items={faq} title="XRP price prediction FAQ" defaultOpen />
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

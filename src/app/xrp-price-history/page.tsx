import Link from "next/link";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { PageIntro, PageShell } from "@/components/PageShell";
import { PriceChart } from "@/components/PriceChart";
import { RiskNotice } from "@/components/RiskNotice";
import type { FaqItem } from "@/lib/faq";
import { HISTORY_FAQ } from "@/lib/faq";
import { formatDateTime, formatPct, formatPrice } from "@/lib/format";
import type { ChartRange, PricePoint } from "@/lib/market";
import { getDashboardData } from "@/lib/market";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "XRP Price History: 7-Day, 30-Day and 1-Year Chart",
  description:
    "XRP price history with 24-hour, 7-day, 30-day, and 1-year moves, period highs and lows, daily closes, and the formula behind each percent change.",
  path: "/xrp-price-history",
});

const WINDOWS: { id: ChartRange; label: string; candle: string }[] = [
  { id: "24h", label: "24 hours", candle: "15-minute closes" },
  { id: "7d", label: "7 days", candle: "Hourly closes" },
  { id: "30d", label: "30 days", candle: "4-hour closes" },
  { id: "1y", label: "1 year", candle: "Daily closes" },
];

function sourceLabel(source: string) {
  if (source === "Coinlore + Binance") return "Binance spot price and Coinlore";
  if (source === "CoinGecko + Binance") return "Binance spot price and CoinGecko";
  return source;
}

function utcDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

function windowStats(points: PricePoint[]) {
  if (points.length < 2) return null;
  const start = points[0];
  const end = points[points.length - 1];
  const prices = points.map((point) => point.p);
  const high = Math.max(...prices);
  const low = Math.min(...prices);
  const change = ((end.p - start.p) / start.p) * 100;
  const fromHigh = high > 0 ? ((end.p - high) / high) * 100 : null;
  const rangePos = high > low ? ((end.p - low) / (high - low)) * 100 : null;
  return { start, end, high, low, change, fromHigh, rangePos };
}

export default async function HistoryPage() {
  const { market, daily, charts } = await getDashboardData();
  const updated = formatDateTime(market.updatedAt);
  const spot = market.price;
  const stats = {
    "24h": windowStats(charts["24h"]),
    "7d": windowStats(charts["7d"]),
    "30d": windowStats(charts["30d"]),
    "1y": windowStats(charts["1y"]),
  };
  const year = stats["1y"];
  const week = stats["7d"];
  const month = stats["30d"];
  const day = stats["24h"];
  const latest = year?.end.p ?? spot;
  const athGap =
    latest && market.ath && market.ath > 0 ? ((latest - market.ath) / market.ath) * 100 : null;

  const dailyRows = daily.slice(-31).map((point, index, rows) => {
    const prev = index === 0 ? daily[daily.length - rows.length - 1] : rows[index - 1];
    const change = prev?.p ? ((point.p - prev.p) / prev.p) * 100 : null;
    return { ...point, change };
  });
  const recent = dailyRows.slice(-30).reverse();

  const liveFaq: FaqItem[] = [];
  if (year && latest) {
    liveFaq.push({
      q: "What is the XRP price history over the last year?",
      a: `From ${utcDate(year.start.t)} to ${utcDate(year.end.t)}, the XRP daily close moved from ${formatPrice(year.start.p)} to ${formatPrice(latest)}, a change of ${formatPct(year.change)}. The highest daily close in that year was ${formatPrice(year.high)} and the lowest daily close was ${formatPrice(year.low)}.`,
    });
  }
  if (week && latest) {
    liveFaq.push({
      q: "How has the XRP price moved over the last 7 days?",
      a: `Over the last 7 days, XRP moved from ${formatPrice(week.start.p)} to ${formatPrice(week.end.p)}, a change of ${formatPct(week.change)}. The highest hourly close in that window was ${formatPrice(week.high)} and the lowest hourly close was ${formatPrice(week.low)}.`,
    });
  }
  const faq = [...liveFaq, ...HISTORY_FAQ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "XRP Price History",
        url: `${SITE.url}/xrp-price-history`,
        description:
          "Recent XRP price history with 24-hour, 7-day, 30-day, and 1-year moves, period highs and lows, and daily closes.",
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
            name: "XRP Price History",
            item: `${SITE.url}/xrp-price-history`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Historical tape"
        title="XRP Price History"
        description="XRP price history is the record of past XRP/USD closes. This page shows the last 24 hours, 7 days, 30 days, and one year, with the percent change, high, low, and recent daily closes."
        updatedAt={updated}
      />

      <section className="panel p-6" id="quick-answer">
        <h2 className="font-display text-2xl">Quick answer</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          {latest ? (
            <>
              The latest XRP price is {formatPrice(latest)}.
              {week ? (
                <>
                  {" "}
                  Over 7 days, XRP is {formatPct(week.change)}, from {formatPrice(week.start.p)} to{" "}
                  {formatPrice(week.end.p)}.
                </>
              ) : null}
              {month ? (
                <>
                  {" "}
                  Over 30 days, XRP is {formatPct(month.change)}, from {formatPrice(month.start.p)} to{" "}
                  {formatPrice(month.end.p)}.
                </>
              ) : null}
              {year ? (
                <>
                  {" "}
                  Over the last year, from {utcDate(year.start.t)} to {utcDate(year.end.t)}, the daily
                  close moved from {formatPrice(year.start.p)} to {formatPrice(year.end.p)}, a change
                  of {formatPct(year.change)}. The highest daily close was {formatPrice(year.high)} and
                  the lowest daily close was {formatPrice(year.low)}.
                </>
              ) : null}{" "}
              These figures describe the path already printed. They do not predict the next move.
            </>
          ) : (
            <>XRP price history is temporarily unavailable. Check back after the next market update.</>
          )}
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Fact label="Latest XRP / USD" value={formatPrice(latest)} />
          <Fact label="7-day change" value={formatPct(week?.change)} />
          <Fact label="30-day change" value={formatPct(month?.change)} />
          <Fact label="1-year change" value={formatPct(year?.change)} />
        </dl>
      </section>

      <nav className="panel p-5" aria-label="On this page">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">On this page</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <li>
            <a className="text-cyan" href="#price-chart">
              XRP price chart
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#period-moves">
              7-day, 30-day, and 1-year moves
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#daily-closes">
              Recent daily closes
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#read-history">
              How to read XRP price history
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#history-formula">
              Percent-change formula
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#history-limits">
              What history can and cannot show
            </a>
          </li>
        </ul>
      </nav>

      <RiskNotice />

      <section id="price-chart">
        <PriceChart initialRange="30d" />
      </section>

      <section className="panel max-w-full overflow-hidden" id="period-moves">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">XRP moves over 24 hours, 7 days, 30 days, and 1 year</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Each row compares the first plotted close with the latest plotted close. High and low are
            the highest and lowest closes in that window. Percent change = (latest − start) ÷ start ×
            100.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Window</th>
                <th className="px-5 py-3 font-medium">Start</th>
                <th className="px-5 py-3 font-medium">Latest</th>
                <th className="px-5 py-3 font-medium">Change</th>
                <th className="px-5 py-3 font-medium">Highest close</th>
                <th className="px-5 py-3 font-medium">Lowest close</th>
              </tr>
            </thead>
            <tbody>
              {WINDOWS.map((window) => {
                const row = stats[window.id];
                return (
                  <tr key={window.id} className="border-t border-line">
                    <td className="px-5 py-3">
                      {window.label}
                      <span className="mt-1 block text-xs text-muted">{window.candle}</span>
                    </td>
                    <td className="px-5 py-3">{formatPrice(row?.start.p)}</td>
                    <td className="px-5 py-3">{formatPrice(row?.end.p)}</td>
                    <td className="px-5 py-3">{formatPct(row?.change)}</td>
                    <td className="px-5 py-3">{formatPrice(row?.high)}</td>
                    <td className="px-5 py-3">{formatPrice(row?.low)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="panel p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">1Y start</p>
          <p className="mt-2 text-2xl font-semibold">{formatPrice(year?.start.p)}</p>
          <p className="mt-2 text-sm text-muted">{year ? utcDate(year.start.t) : "—"}</p>
        </div>
        <div className="panel p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Latest</p>
          <p className="mt-2 text-2xl font-semibold">{formatPrice(latest)}</p>
          <p className="mt-2 text-sm text-muted">{year ? utcDate(year.end.t) : "—"}</p>
        </div>
        <div className="panel p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">1Y change</p>
          <p className="mt-2 text-2xl font-semibold">{formatPct(year?.change)}</p>
          <p className="mt-2 text-sm text-muted">
            {year ? `${formatPrice(year.low)} to ${formatPrice(year.high)} closes` : "—"}
          </p>
        </div>
      </section>

      <ExchangeCTA title="Trade XRP after you review the chart" />

      <section className="panel max-w-full overflow-hidden" id="daily-closes">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">Recent XRP daily closes</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            These are the last 30 UTC daily closes. Day change compares each close with the previous
            daily close. The newest row can still be the current UTC day in progress.
          </p>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="px-3 py-3 font-medium sm:px-5">Date (UTC)</th>
                <th className="px-3 py-3 font-medium sm:px-5">Close</th>
                <th className="px-3 py-3 font-medium sm:px-5">Day change</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((point) => (
                <tr key={point.t} className="border-t border-line">
                  <td className="px-3 py-3 sm:px-5">{utcDate(point.t)}</td>
                  <td className="px-3 py-3 sm:px-5">{formatPrice(point.p)}</td>
                  <td className="px-3 py-3 sm:px-5">{formatPct(point.change)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="read-history">How to read XRP price history</h2>
        <ol>
          <li>Start with the latest XRP/USD price. That is the end of every window on this page.</li>
          <li>Compare the 7-day, 30-day, and 1-year percent changes. A short rally can sit inside a longer decline.</li>
          <li>Check the highest and lowest closes. The gap between them shows how wide the recent swing has been.</li>
          <li>Read the daily closes for the last month to see whether the latest move is a one-day jump or a longer drift.</li>
          <li>Treat the chart as a record. Use the live price page for the current quote and the prediction page for a model range.</li>
        </ol>
        {year?.rangePos != null && (
          <p>
            The latest price sits about {year.rangePos.toFixed(0)}% of the way from the one-year low
            close of {formatPrice(year.low)} to the one-year high close of {formatPrice(year.high)}. A
            reading near 100% means the price is close to the yearly high close. A reading near 0%
            means it is close to the yearly low close.
          </p>
        )}
        {year?.fromHigh != null && (
          <p>
            Versus the highest daily close of the last year, the latest price is{" "}
            {formatPct(year.fromHigh)}.
          </p>
        )}
        {day && market.high24h && market.low24h ? (
          <p>
            The live 24-hour session high is {formatPrice(market.high24h)} and the session low is{" "}
            {formatPrice(market.low24h)}. The 24-hour window on this page shows a highest close of{" "}
            {formatPrice(day.high)} and a lowest close of {formatPrice(day.low)}. Session highs and
            lows can sit outside the closes.
          </p>
        ) : null}
        {week && year && week.low < year.low ? (
          <p>
            The 7-day lowest hourly close is {formatPrice(week.low)}, below the one-year lowest daily
            close of {formatPrice(year.low)}. An hourly dip can reverse before the UTC day closes, so a
            shorter candle can print a lower close than the daily series.
          </p>
        ) : null}
        {athGap != null && market.ath ? (
          <p>
            The latest price is {formatPct(athGap)} versus the all-time high of{" "}
            {formatPrice(market.ath)}.
          </p>
        ) : null}

        <h2 id="history-formula">How the XRP percent change is calculated</h2>
        <p>
          Every window on this page uses the same percent-change formula. The start is the first
          plotted close. The latest price is the last plotted close, or the live quote when the chart
          series is empty.
        </p>
        <p className="formula">Percent change = (latest price − start price) ÷ start price × 100</p>
        {year ? (
          <p>
            Worked one-year example: the daily close was {formatPrice(year.start.p)} on{" "}
            {utcDate(year.start.t)} and {formatPrice(year.end.p)} on {utcDate(year.end.t)}. The change
            is ({formatPrice(year.end.p)} − {formatPrice(year.start.p)}) ÷ {formatPrice(year.start.p)}{" "}
            × 100 = {formatPct(year.change)}.
          </p>
        ) : null}
        <p className="formula">Distance from period high = (latest price − highest close) ÷ highest close × 100</p>
        <p className="formula">
          Range position = (latest price − lowest close) ÷ (highest close − lowest close) × 100
        </p>
        <p>
          Day change in the daily table uses the same percent-change formula, with the previous UTC
          daily close as the start price.
        </p>

        <h2 id="history-limits">What XRP price history can and cannot show</h2>
        <p>
          History is useful because it shows the size of moves that have already happened.
          {month ? (
            <>
              {" "}
              Over the last 30 days, XRP is {formatPct(month.change)}, from {formatPrice(month.start.p)}{" "}
              to {formatPrice(month.end.p)}.
            </>
          ) : null}{" "}
          That result describes the recent tape. It is not a promise that the next 30 days will repeat
          the same move or reverse it.
        </p>
        <ul>
          <li>This page covers recent history through one year. It is not a full archive back to the first XRP trades.</li>
          <li>Period-table points are closes. A brief wick can print a high or low that never appears as a close.</li>
          <li>The 24-hour, 7-day, 30-day, and 1-year windows use different close intervals, listed in the period table.</li>
          <li>The chart above is a TradingView widget. Change the interval inside the widget to inspect a different candle size.</li>
          <li>The newest daily close can change until the UTC day ends.</li>
          <li>Another exchange can show a slightly different XRP price because each venue has its own order book.</li>
        </ul>
        <p>
          Use history to see how wide XRP swings have been. Then check the{" "}
          <Link href="/xrp-price">live XRP price</Link> for the current quote, the{" "}
          <Link href="/xrp-price-prediction">XRP price prediction</Link> for the 7-day and 30-day
          ranges and the 2027 and 2030 scenarios, and the{" "}
          <Link href="/xrp-calculator">XRP calculator</Link> if you want to test a buy price against a
          later sale price.
        </p>

        <h2>Where the XRP price history comes from</h2>
        <p>
          Period-table closes come from public Binance XRPUSDT candles, with CoinGecko as the backup if that
          feed is unavailable. The chart is the TradingView BITSTAMP:XRPUSD widget. The current market snapshot source is {sourceLabel(market.source)},
          last updated {updated}. Data is cached and refreshed about every 10 minutes, so the latest
          point can lag a fast tape.
        </p>
      </article>

      <ExchangeCTA title="Trade XRP after you review the history" />
      <FaqList items={faq} title="XRP price history FAQ" defaultOpen />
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

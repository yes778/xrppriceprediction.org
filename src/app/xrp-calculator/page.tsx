import Link from "next/link";
import { CalculatorPanel } from "@/components/CalculatorPanel";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { PageIntro, PageShell } from "@/components/PageShell";
import { RiskNotice } from "@/components/RiskNotice";
import { PRIMARY_EXCHANGES } from "@/lib/affiliates";
import { CALCULATOR_FAQ } from "@/lib/faq";
import { formatDateTime, formatNumber, formatPct, formatPrice } from "@/lib/format";
import { getMarketSnapshot } from "@/lib/market";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "XRP Calculator: Profit, ROI, Break-Even and DCA",
  description:
    "Free XRP calculator for profit, ROI, break-even price, monthly DCA, and XRP to USD value. Uses the live XRP price and shows the formula behind each result.",
  path: "/xrp-calculator",
});

const FEE = 0.001;
const HOLDINGS = [100, 1000, 10000] as const;

function sourceLabel(source: string) {
  if (source === "Coinlore + Binance") return "Binance spot price and Coinlore";
  if (source === "CoinGecko + Binance") return "Binance spot price and CoinGecko";
  return source;
}

function profitCase(buy: number, amount: number, target: number, fee = FEE) {
  const cost = buy * amount * (1 + fee);
  const value = target * amount * (1 - fee);
  const pnl = value - cost;
  return { cost, value, pnl, roi: (pnl / cost) * 100 };
}

function dcaCase(monthly: number, months: number, buy: number, exit: number, fee = FEE) {
  const invested = monthly * months;
  const coins = (invested * (1 - fee)) / buy;
  const value = coins * exit * (1 - fee);
  const pnl = value - invested;
  return { invested, coins, value, pnl, roi: (pnl / invested) * 100 };
}

export default async function CalculatorPage() {
  const market = await getMarketSnapshot();
  const spot = market.price;
  const updated = formatDateTime(market.updatedAt);
  const feeLabel = "0.10%";

  const example = spot
    ? {
        worth: spot * 1000,
        up: profitCase(spot, 1000, spot * 1.25),
        flat: profitCase(spot, 1000, spot),
        down: profitCase(spot, 1000, spot * 0.85),
        breakEven: (spot * (1 + FEE)) / (1 - FEE),
        dca: dcaCase(100, 12, spot, Number((spot * 1.4).toFixed(4))),
      }
    : null;

  const faq = [
    ...(spot && example
      ? [
          {
            q: "How much is 1,000 XRP worth right now?",
            a: `At the current XRP price of ${formatPrice(spot)}, 1,000 XRP is worth ${formatPrice(example.worth, 2)} before fees. After a ${feeLabel} sell fee, the cash value is about ${formatPrice(example.worth * (1 - FEE), 2)}. This figure updates with the live quote on this page.`,
          },
        ]
      : []),
    ...CALCULATOR_FAQ,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "XRP Calculator",
        url: `${SITE.url}/xrp-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "XRP profit, ROI, break-even, DCA, and XRP-to-USD calculator using the live XRP/USD price as the default buy price.",
        featureList: [
          "XRP profit and ROI calculator",
          "XRP break-even price",
          "XRP monthly DCA calculator",
          "XRP to USD value",
        ],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "HowTo",
        name: "How to calculate XRP profit",
        description:
          "Estimate XRP profit, ROI, and break-even price from a buy price, XRP amount, target price, and trading fee.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Enter the buy price",
            text: "Use the live XRP/USD price, or type the price you actually paid.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Enter the XRP amount",
            text: "Type how many XRP you hold or plan to buy.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Enter the target price and fee",
            text: "Add the sale price you want to test and the trading fee charged on the buy and the sell.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Read profit, ROI, and break-even",
            text: "Cost is buy price times amount times one plus the fee. Proceeds are target price times amount times one minus the fee. Profit is proceeds minus cost. ROI is profit divided by cost.",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "XRP Calculator",
            item: `${SITE.url}/xrp-calculator`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Planning tool"
        title="XRP Calculator"
        description="The XRP calculator estimates profit, ROI, break-even price, monthly DCA results, and the USD value of an XRP holding. The live XRP/USD quote is the default buy price."
        updatedAt={updated}
      />

      <section className="panel p-6" id="quick-answer">
        <h2 className="font-display text-2xl">Quick answer</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          XRP profit equals sale proceeds minus purchase cost. ROI equals that profit divided by cost.
          {spot && example ? (
            <>
              {" "}
              At the current price of {formatPrice(spot)}, 1,000 XRP is worth{" "}
              {formatPrice(example.worth, 2)} before fees. If you bought those coins at the same price
              and paid a {feeLabel} fee on both the buy and the sell, break-even is about{" "}
              {formatPrice(example.breakEven)}. A 25% rise, with the same fee, produces about{" "}
              {formatPrice(example.up.pnl, 2)} profit, or {formatPct(example.up.roi)}.
            </>
          ) : (
            <> Enter a buy price, amount, and target on this page to see the result.</>
          )}
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Fact label="What it calculates" value="Profit, ROI, break-even, DCA, and XRP to USD" />
          <Fact label="Default buy price" value={spot ? `Live XRP/USD ${formatPrice(spot)}` : "Live XRP/USD when the quote is available"} />
          <Fact label="Default fee" value={`${feeLabel} on the buy and ${feeLabel} on the sell`} />
          <Fact label="Price source" value={`${sourceLabel(market.source)}. Updated ${updated}.`} />
        </dl>
      </section>

      <nav className="panel p-5" aria-label="On this page">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">On this page</p>
        <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
          <li><a className="text-cyan" href="#calculator">Use the XRP calculator</a></li>
          <li><a className="text-cyan" href="#xrp-to-usd">XRP to USD value</a></li>
          <li><a className="text-cyan" href="#live-example">Live 1,000 XRP example</a></li>
          <li><a className="text-cyan" href="#how-to-use">How to use the calculator</a></li>
          <li><a className="text-cyan" href="#profit-formula">XRP profit formula</a></li>
          <li><a className="text-cyan" href="#dca">XRP DCA calculator method</a></li>
        </ul>
      </nav>

      <section id="calculator" className="scroll-mt-24">
        <CalculatorPanel spot={spot} buyHref={PRIMARY_EXCHANGES[0].href} />
      </section>
      <RiskNotice />

      {spot && (
        <section className="panel overflow-hidden" id="xrp-to-usd">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">XRP to USD value</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              This table converts a holding into US dollars at the current XRP price of {formatPrice(spot)}.
              The last column subtracts a {feeLabel} sell fee.
            </p>
          </div>
          <div className="max-w-full overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">XRP amount</th>
                  <th className="px-5 py-3 font-medium">USD value</th>
                  <th className="px-5 py-3 font-medium">After {feeLabel} sell fee</th>
                </tr>
              </thead>
              <tbody>
                {HOLDINGS.map((amount) => (
                  <tr key={amount} className="border-t border-line">
                    <td className="px-5 py-3">{formatNumber(amount, 0)} XRP</td>
                    <td className="px-5 py-3">{formatPrice(spot * amount, 2)}</td>
                    <td className="px-5 py-3">{formatPrice(spot * amount * (1 - FEE), 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {example && spot && (
        <section className="panel overflow-hidden" id="live-example">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">Live example: 1,000 XRP</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Buy 1,000 XRP at {formatPrice(spot)} and pay a {feeLabel} fee on the buy and the sell.
              Cost is {formatPrice(example.up.cost, 2)}. The rows below test three sale prices.
            </p>
          </div>
          <div className="max-w-full overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Scenario</th>
                  <th className="px-5 py-3 font-medium">Target</th>
                  <th className="px-5 py-3 font-medium">Proceeds</th>
                  <th className="px-5 py-3 font-medium">Profit</th>
                  <th className="px-5 py-3 font-medium">ROI</th>
                </tr>
              </thead>
              <tbody>
                <ExampleRow label="Price up 25%" target={spot * 1.25} result={example.up} />
                <ExampleRow label="Unchanged price" target={spot} result={example.flat} />
                <ExampleRow label="Price down 15%" target={spot * 0.85} result={example.down} />
              </tbody>
            </table>
          </div>
          <p className="px-5 py-4 text-sm leading-6 text-muted">
            Break-even after the same {feeLabel} fee is {formatPrice(example.breakEven)}. Selling at
            the buy price leaves a loss of {formatPrice(Math.abs(example.flat.pnl), 2)} because the fee
            applies on both sides. These rows are worked examples from the live quote, for planning.
          </p>
        </section>
      )}

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="how-to-use">How to use the XRP calculator</h2>
        <ol>
          <li>Keep the live XRP price, or replace it with the price you paid.</li>
          <li>Enter the XRP amount for a one-time buy, or switch to the DCA tab for a monthly plan.</li>
          <li>Enter the target or exit price you want to test.</li>
          <li>Set the trading fee. The default is {feeLabel}, charged on both sides.</li>
          <li>Read cost, value, profit, ROI, and the break-even price before you change the inputs.</li>
        </ol>

        <h2 id="profit-formula">How to calculate XRP profit</h2>
        <p>
          XRP profit is sale proceeds minus purchase cost. If the buy price is P, the amount is Q, the
          target is T, and the fee rate is f:
        </p>
        <p className="formula">Cost = P × Q × (1 + f)</p>
        <p className="formula">Proceeds = T × Q × (1 − f)</p>
        <p className="formula">Profit = Proceeds − Cost</p>
        <p>
          Example: buy 1,000 XRP at $0.80 with a {feeLabel} fee. Cost is $800.80. If XRP later trades at
          $1.00, proceeds are $999.00 and profit is $198.20.
        </p>
        {spot && example && (
          <p>
            Live check: the same 1,000 XRP bought at {formatPrice(spot)} costs{" "}
            {formatPrice(example.up.cost, 2)}. Sold 25% higher at {formatPrice(spot * 1.25)}, proceeds
            are {formatPrice(example.up.value, 2)} and profit is {formatPrice(example.up.pnl, 2)}.
          </p>
        )}

        <h2 id="roi">How to calculate XRP ROI</h2>
        <p>
          ROI is the return on the money you put in. ROI = Profit ÷ Cost × 100. In the $0.80 to $1.00
          example, $198.20 ÷ $800.80 × 100 ≈ 24.75%. ROI leaves out the holding period, so the same
          percentage over one week and over two years describes different trades.
        </p>

        <h2 id="break-even">How to find the XRP break-even price</h2>
        <p>
          Break-even is the sale price that returns the full cost after fees. With the same fee on both
          sides, break-even = buy price × (1 + f) ÷ (1 − f). At a $0.80 buy and a {feeLabel} fee,
          break-even is about $0.8016. The sale price has to clear that level before the trade shows a profit.
        </p>
        {spot && example && (
          <p>
            At the current buy price of {formatPrice(spot)}, break-even is {formatPrice(example.breakEven)}.
          </p>
        )}

        <h2 id="dca">How the XRP DCA calculator works</h2>
        <p>
          Dollar-cost averaging invests a fixed USD amount on a schedule, such as $100 every month. This
          DCA calculator uses one average buy price for every month:
        </p>
        <p className="formula">Total invested = monthly amount × months</p>
        <p className="formula">XRP accumulated = total invested × (1 − f) ÷ average price</p>
        <p className="formula">Ending value = XRP accumulated × exit price × (1 − f)</p>
        <p className="formula">DCA profit = ending value − total invested</p>
        {spot && example && (
          <p>
            Live sketch: $100 a month for 12 months is {formatPrice(example.dca.invested, 2)} invested.
            At an average price of {formatPrice(spot)} and a {feeLabel} fee, that plan accumulates{" "}
            {formatNumber(example.dca.coins, 2)} XRP. If the exit price is 40% above spot, at{" "}
            {formatPrice(Number((spot * 1.4).toFixed(4)))}, ending value is {formatPrice(example.dca.value, 2)} and profit is{" "}
            {formatPrice(example.dca.pnl, 2)}, or {formatPct(example.dca.roi)}.
          </p>
        )}
        <p>
          Real monthly buys fill at different prices, so the DCA output is a planning sketch. Use the
          profit calculator for a one-time purchase.
        </p>

        <h2 id="which-mode">Profit calculator or DCA calculator</h2>
        <div className="max-w-full overflow-x-auto">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 pr-4 font-medium">Question</th>
                <th className="py-2 pr-4 font-medium">Profit calculator</th>
                <th className="py-2 font-medium">DCA calculator</th>
              </tr>
            </thead>
            <tbody className="text-muted">
              <tr className="border-t border-line">
                <td className="py-2 pr-4">Best for</td>
                <td className="py-2 pr-4">One buy and one later sale</td>
                <td className="py-2">A fixed USD amount each month</td>
              </tr>
              <tr className="border-t border-line">
                <td className="py-2 pr-4">Main inputs</td>
                <td className="py-2 pr-4">Buy price, XRP amount, target, fee</td>
                <td className="py-2">Average price, monthly USD, months, exit, fee</td>
              </tr>
              <tr className="border-t border-line">
                <td className="py-2 pr-4">Main outputs</td>
                <td className="py-2 pr-4">Cost, value, profit, ROI, break-even</td>
                <td className="py-2">Invested, XRP accumulated, value, profit, ROI</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>What this XRP calculator leaves out</h2>
        <ul>
          <li>Bid-ask spread and slippage on market orders</li>
          <li>Withdrawal, network, or bank fees</li>
          <li>Taxes, which depend on country and holding period</li>
          <li>Leverage, funding rates, or futures PnL</li>
        </ul>

        <h2>How to use the calculator with an XRP forecast</h2>
        <p>
          Open the <Link href="/xrp-price-prediction">XRP price prediction</Link> page, copy a 7-day,
          30-day, or long-term scenario into the target field, and compare that profit result with the
          downside case. Check the <Link href="/xrp-price">live XRP price</Link> and the{" "}
          <Link href="/xrp-price-history">XRP price history</Link> before you change the buy price. If
          you are new to exchanges, follow the <Link href="/how-to-buy-xrp">how to buy XRP</Link> guide
          after the math is done.
        </p>

        <h2>Where the numbers come from</h2>
        <p>
          The default buy price is the XRP/USD quote used across this site. The current source is{" "}
          {sourceLabel(market.source)}, last updated {updated}. Profit, ROI, break-even, and DCA results are
          calculated in the browser from the inputs on this page. The formulas above are the same
          formulas the calculator uses.
        </p>
      </article>

      <ExchangeCTA title="Place the trade after you check the math" />
      <FaqList items={faq} title="XRP calculator FAQ" defaultOpen />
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

function ExampleRow({
  label,
  target,
  result,
}: {
  label: string;
  target: number;
  result: { value: number; pnl: number; roi: number };
}) {
  return (
    <tr className="border-t border-line">
      <td className="px-5 py-3">{label}</td>
      <td className="px-5 py-3">{formatPrice(target)}</td>
      <td className="px-5 py-3">{formatPrice(result.value, 2)}</td>
      <td className="px-5 py-3">{formatPrice(result.pnl, 2)}</td>
      <td className="px-5 py-3">{formatPct(result.roi)}</td>
    </tr>
  );
}

import Link from "next/link";
import { ExchangeCTA } from "@/components/ExchangeCTA";
import { FaqList } from "@/components/FaqList";
import { PageIntro, PageShell } from "@/components/PageShell";
import { RiskNotice } from "@/components/RiskNotice";
import { EXCHANGES } from "@/lib/affiliates";
import type { FaqItem } from "@/lib/faq";
import { BUY_FAQ } from "@/lib/faq";
import { formatDateTime, formatPrice } from "@/lib/format";
import { getMarketSnapshot } from "@/lib/market";
import { jsonLdScript, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "How to Buy XRP: Exchange Steps, Orders, Fees and Wallets",
  description:
    "How to buy XRP step by step: choose an exchange, verify your account, deposit funds, place a market or limit order, and store XRP. Includes a live cost example.",
  path: "/how-to-buy-xrp",
});

const EXAMPLE_FEE = 0.001;
const USD_AMOUNTS = [100, 500, 1000] as const;

const STEPS = [
  {
    id: "choose-exchange",
    title: "Pick an exchange that lists XRP",
    body: "Start with a platform that has an XRP spot market, published fees, and identity checks. This guide links Binance, Gate, and OKX because those venues are widely used for XRP trading. Confirm that the exchange serves your country before you sign up.",
  },
  {
    id: "verify-account",
    title: "Create an account and finish verification",
    body: "Most platforms ask for an email signup and identity checks before you can deposit or withdraw. Use a unique password and turn on two-factor authentication before you fund the account. Finish verification first, so a deposit is not left waiting.",
  },
  {
    id: "deposit-funds",
    title: "Deposit cash or crypto",
    body: "Fund the account with a bank transfer, card, or another crypto asset, depending on what your region and the exchange support. Wait until the deposit shows as credited. A pending deposit cannot buy XRP yet.",
  },
  {
    id: "place-order",
    title: "Buy XRP on the spot market",
    body: "Open the XRP pair, choose a market or limit order, enter the amount, and confirm. A market order fills at the current quote. A limit order fills only at your price or better. Check the estimated fee on the order ticket before you submit.",
  },
  {
    id: "store-xrp",
    title: "Decide where to keep your XRP",
    body: "You can leave a trading balance on the exchange or withdraw to a wallet you control. A withdrawal needs the correct XRP address and, when the wallet asks for one, the destination tag. Send a small test amount first if the wallet is new.",
  },
];

function sourceLabel(source: string) {
  if (source === "Coinlore + Binance") return "Binance spot price and Coinlore";
  if (source === "CoinGecko + Binance") return "Binance spot price and CoinGecko";
  return source;
}

function xrpFromUsd(usd: number, price: number, fee = 0) {
  return (usd * (1 - fee)) / price;
}

function formatXrp(value: number) {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)} XRP`;
}

export default async function HowToBuyPage() {
  const market = await getMarketSnapshot();
  const spot = market.price;
  const updated = formatDateTime(market.updatedAt);
  const exampleXrp = spot ? xrpFromUsd(100, spot) : null;
  const exampleXrpAfterFee = spot ? xrpFromUsd(100, spot, EXAMPLE_FEE) : null;

  const liveFaq: FaqItem[] =
    spot && exampleXrp && exampleXrpAfterFee
      ? [
          {
            q: "How much XRP can $100 buy right now?",
            a: `At the current XRP price of ${formatPrice(spot)}, $100 buys about ${formatXrp(exampleXrp)} before fees. After an example 0.10% trading fee, $100 buys about ${formatXrp(exampleXrpAfterFee)}. The live quote was updated ${updated}.`,
          },
        ]
      : [];
  const faq = [...liveFaq, ...BUY_FAQ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "How to Buy XRP",
        url: `${SITE.url}/how-to-buy-xrp`,
        description:
          "Step-by-step guide to buying XRP on an exchange, including verification, deposits, market and limit orders, fees, and storage.",
        dateModified: market.updatedAt,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
      },
      {
        "@type": "HowTo",
        name: "How to buy XRP",
        description:
          "Buy XRP on a spot exchange by choosing a platform, verifying the account, depositing funds, placing an order, and deciding where to store the XRP.",
        step: STEPS.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.body,
          url: `${SITE.url}/how-to-buy-xrp#${step.id}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "How to Buy XRP",
            item: `${SITE.url}/how-to-buy-xrp`,
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageIntro
        eyebrow="Buyer guide"
        title="How to Buy XRP"
        description="How to buy XRP is a five-step exchange process: choose a platform, verify the account, deposit funds, place an order, and decide where to keep the XRP. This is education, not a recommendation to buy."
        updatedAt={updated}
      />

      <section className="panel p-6" id="quick-answer">
        <h2 className="font-display text-2xl">Quick answer</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          To buy XRP, open an account on an exchange that lists an XRP spot market, complete
          verification, deposit funds, and place a market or limit order. Then choose whether to keep
          the XRP on the exchange or withdraw it to a wallet you control.
          {spot && exampleXrp ? (
            <>
              {" "}
              The current XRP price is {formatPrice(spot)}. At that quote, $100 buys about{" "}
              {formatXrp(exampleXrp)} before fees
              {exampleXrpAfterFee ? (
                <>
                  , or about {formatXrp(exampleXrpAfterFee)} after an example 0.10% trading fee
                </>
              ) : null}
              .
            </>
          ) : (
            <> The live XRP price is temporarily unavailable, so the cost example will return after the next update.</>
          )}
        </p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Fact label="Live XRP / USD" value={formatPrice(spot)} />
          <Fact
            label="$100 in XRP, before fees"
            value={exampleXrp ? formatXrp(exampleXrp) : "—"}
          />
          <Fact label="Order types" value="Market order or limit order" />
          <Fact label="Price source" value={`${sourceLabel(market.source)}. Updated ${updated}.`} />
        </dl>
      </section>

      <nav className="panel p-5" aria-label="On this page">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">On this page</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <li>
            <a className="text-cyan" href="#buy-steps">
              Five steps to buy XRP
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#order-types">
              Market order vs limit order
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#buy-cost">
              How much XRP a dollar amount buys
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#destination-tag">
              XRP address and destination tag
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#storage">
              Exchange balance or own wallet
            </a>
          </li>
          <li>
            <a className="text-cyan" href="#buy-mistakes">
              Common buying mistakes
            </a>
          </li>
        </ul>
      </nav>

      <RiskNotice />

      <ExchangeCTA
        title="Choose an exchange to buy XRP"
        subtitle="These buttons open third-party platforms. Some links are referral links."
        exchanges={EXCHANGES}
      />

      <section className="space-y-4" id="buy-steps">
        <h2 className="font-display text-3xl">Five steps to buy XRP</h2>
        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li key={step.id} className="panel p-5" id={step.id}>
              <p className="text-xs uppercase tracking-[0.18em] text-cyan">Step {index + 1}</p>
              <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {EXCHANGES.map((exchange) => (
          <article key={exchange.id} className="panel p-5">
            <h2 className="font-display text-2xl">{exchange.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{exchange.blurb}</p>
            <a
              className="btn-gold mt-5 w-full text-sm"
              href={exchange.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              {exchange.cta}
            </a>
          </article>
        ))}
      </section>

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="before-you-buy">What to check before you buy XRP</h2>
        <ol>
          <li>Confirm the exchange lists XRP and accepts customers in your country.</li>
          <li>Read the trading fee, deposit fee, and withdrawal fee on that platform.</li>
          <li>Turn on two-factor authentication before the first deposit.</li>
          <li>Check the live XRP price, then decide whether a market order or a limit order fits the purchase.</li>
          <li>Decide the amount you can afford to lose. XRP can fall sharply after you buy.</li>
        </ol>
        <p>
          Use the <Link href="/xrp-price">live XRP price</Link> for the current quote and the{" "}
          <Link href="/xrp-price-history">XRP price history</Link> page to see how wide recent swings
          have been. Neither page tells you whether to buy.
        </p>
        <p>
          If you are still choosing a venue, compare{" "}
          <a
            href="https://tradingplatformsforcrypto.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            crypto trading platforms
          </a>{" "}
          for XRP support, country access, and the fees each exchange publishes.
        </p>

        <h2 id="order-types">Market order vs limit order</h2>
        <p>
          A market order buys XRP at the best price available when the order reaches the book. It is
          the faster choice, and the fill price can move if the quote changes while the order is
          sent. A limit order sets the highest price you will pay. It fills only if the market trades
          at that price or lower, so the order can stay open.
        </p>
        <div className="max-w-full overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="px-3 py-3 font-medium sm:px-5">Order type</th>
                <th className="px-3 py-3 font-medium sm:px-5">When it fills</th>
                <th className="px-3 py-3 font-medium sm:px-5">Main tradeoff</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <td className="px-3 py-3 sm:px-5">Market</td>
                <td className="px-3 py-3 sm:px-5">Right away, at the current quote</td>
                <td className="px-3 py-3 sm:px-5">Speed, with less control over the fill price</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-3 py-3 sm:px-5">Limit</td>
                <td className="px-3 py-3 sm:px-5">Only at your price or better</td>
                <td className="px-3 py-3 sm:px-5">Price control, with a chance the order does not fill</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="buy-cost">How much XRP a dollar amount buys</h2>
        <p>
          The XRP amount from a cash purchase depends on the price and the fee. This example treats
          0.10% as a sample trading fee. Your exchange can charge a different rate. A review of{" "}
          <a href="https://bestfeescryptoexchange.com/" target="_blank" rel="noopener noreferrer">
            crypto exchange fees
          </a>{" "}
          can help you check the posted spot rate before you deposit.
        </p>
        <p className="formula">XRP amount = USD amount ÷ XRP price</p>
        <p className="formula">XRP after fee = USD amount × (1 − fee) ÷ XRP price</p>
        {spot && exampleXrp && exampleXrpAfterFee ? (
          <p>
            Worked example: at {formatPrice(spot)}, $100 ÷ {formatPrice(spot)} ={" "}
            {formatXrp(exampleXrp)} before fees. After a 0.10% fee, $100 × 0.999 ÷{" "}
            {formatPrice(spot)} = {formatXrp(exampleXrpAfterFee)}.
          </p>
        ) : null}
        <p>
          A signup discount can make the fee on the order ticket lower than this example. A page of{" "}
          <a href="https://cryptorebatecode.com/en/" target="_blank" rel="noopener noreferrer">
            crypto rebate codes
          </a>{" "}
          lists codes some exchanges accept at registration. Check the live fee on the ticket before
          you confirm the order.
        </p>
      </article>

      {spot ? (
        <section className="panel max-w-full overflow-hidden" id="cost-table">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-2xl">XRP bought with $100, $500, and $1,000</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Figures use the current price of {formatPrice(spot)}. The last column applies the same
              0.10% example fee. Exchange fees, spreads, and deposit costs can change the amount you
              receive.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-3 py-3 font-medium sm:px-5">USD amount</th>
                  <th className="px-3 py-3 font-medium sm:px-5">XRP before fees</th>
                  <th className="px-3 py-3 font-medium sm:px-5">XRP after 0.10% fee</th>
                </tr>
              </thead>
              <tbody>
                {USD_AMOUNTS.map((amount) => (
                  <tr key={amount} className="border-t border-line">
                    <td className="px-3 py-3 sm:px-5">{formatPrice(amount, 2)}</td>
                    <td className="px-3 py-3 sm:px-5">{formatXrp(amount / spot)}</td>
                    <td className="px-3 py-3 sm:px-5">
                      {formatXrp(xrpFromUsd(amount, spot, EXAMPLE_FEE))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <article className="panel guide-copy space-y-3 p-6 text-sm">
        <h2 id="destination-tag">XRP address and destination tag</h2>
        <p>
          An XRP withdrawal sends coins to an address on the XRP Ledger. Some exchanges and hosted
          wallets also require a destination tag, which tells the receiving platform which account
          should get the deposit. If the withdrawal screen shows a tag, copy the address and the tag
          together.
        </p>
        <ul>
          <li>Copy the address from the receiving wallet. Do not type it by hand.</li>
          <li>Add the destination tag when the wallet or exchange displays one.</li>
          <li>Check the first and last characters of the address before you confirm.</li>
          <li>Send a small test withdrawal before a larger transfer.</li>
        </ul>
        <p>
          A transfer sent to the wrong address, or without a required tag, may not arrive in the
          account you intended. Exchanges often cannot reverse a completed XRP withdrawal.
        </p>

        <h2 id="storage">Keep XRP on the exchange or in your own wallet</h2>
        <p>
          Leaving XRP on the exchange keeps it ready to sell. The exchange holds the keys, so account
          security depends on your password, two-factor authentication, and the platform itself.
          Withdrawing to a wallet you control moves that responsibility to you. You then protect the
          recovery phrase and confirm every address and tag.
        </p>
        <p>
          A common split is to keep a trading balance on the exchange and withdraw XRP you do not
          plan to sell soon. This page does not recommend one storage method. Choose the setup you
          can operate without losing access.
        </p>

        <h2 id="buy-mistakes">Common mistakes when buying XRP</h2>
        <ul>
          <li>Depositing before identity checks are finished, then waiting for the funds to unlock.</li>
          <li>Using a market order without checking the live quote and the estimated fee.</li>
          <li>Sending XRP to an address copied from the wrong network or the wrong account.</li>
          <li>Omitting a destination tag when the receiving wallet requires one.</li>
          <li>Treating a price forecast as a reason to buy. A forecast is an estimate, not a signal.</li>
        </ul>
        <p>
          After you know the purchase size, the{" "}
          <Link href="/xrp-calculator">XRP calculator</Link> can test a later sale price, fees, and
          break-even. The <Link href="/xrp-price-prediction">XRP price prediction</Link> page shows
          7-day and 30-day ranges, plus 2027 and 2030 scenarios. Read those figures as model
          estimates.
        </p>

        <h2>Where the price in this guide comes from</h2>
        <p>
          The cost example uses the site market snapshot. The current source is{" "}
          {sourceLabel(market.source)}, last updated {updated}. The quote is cached and refreshed
          about every 10 minutes, so an exchange ticket can show a slightly different XRP price when
          you place the order.
        </p>
      </article>

      <ExchangeCTA
        title="Open an exchange after you review the steps"
        subtitle="Compare the live XRP market, fees, and withdrawal rules on the platform before you deposit."
        exchanges={EXCHANGES}
      />
      <FaqList items={faq} title="How to buy XRP FAQ" defaultOpen />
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

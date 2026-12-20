import { PRIMARY_EXCHANGES, type Exchange } from "@/lib/affiliates";

type ExchangeCTAProps = {
  title?: string;
  subtitle?: string;
  exchanges?: Exchange[];
};

export function ExchangeCTA({
  title = "Ready to trade XRP?",
  subtitle = "Compare live XRP markets on major exchanges. Referral links may earn this site a commission.",
  exchanges = PRIMARY_EXCHANGES,
}: ExchangeCTAProps) {
  return (
    <section className="panel overflow-hidden p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan">Exchange access</p>
          <h2 className="mt-2 font-display text-2xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {exchanges.map((exchange, index) => (
            <a
              key={exchange.id}
              href={exchange.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className={index === 0 ? "btn-gold" : "btn-ghost"}
            >
              {exchange.cta}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

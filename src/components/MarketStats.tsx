import type { MarketSnapshot } from "@/lib/market";
import { changeTone, formatCompactUsd, formatPct, formatPrice } from "@/lib/format";

export function MarketStats({ market }: { market: MarketSnapshot }) {
  const tone = changeTone(market.change24h);
  const items = [
    { label: "XRP price", value: formatPrice(market.price) },
    { label: "24h change", value: formatPct(market.change24h), tone },
    { label: "24h high", value: formatPrice(market.high24h) },
    { label: "24h low", value: formatPrice(market.low24h) },
    { label: "Market cap", value: formatCompactUsd(market.marketCap) },
    { label: "24h volume", value: formatCompactUsd(market.volume24h) },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="panel p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.label}</p>
          <p
            className={`mt-2 text-2xl font-semibold ${
              item.tone === "up" ? "tone-up" : item.tone === "down" ? "tone-down" : ""
            }`}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

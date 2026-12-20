import { EXCHANGES } from "@/lib/affiliates";
import { RiskNotice } from "./RiskNotice";

export function SidebarCTA() {
  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <div className="panel p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan">Trade XRP</p>
        <h2 className="mt-2 font-display text-xl">Buy or sell on a major exchange</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Open a live XRP market after you review the forecast. We may earn a referral fee.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          {EXCHANGES.map((exchange, index) => (
            <a
              key={exchange.id}
              href={exchange.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className={index === 0 ? "btn-gold text-sm" : "btn-ghost text-sm"}
            >
              {exchange.cta}
            </a>
          ))}
        </div>
      </div>
      <RiskNotice compact />
    </aside>
  );
}

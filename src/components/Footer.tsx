import Link from "next/link";
import { FOOTER_LINKS, NAV, SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-[rgba(6,16,24,0.7)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">
            Independent XRP price prediction, live market data, and simple tools. Forecasts are
            model estimates, not financial advice. Some exchange links are referral links.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-text">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Trust</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-text">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-line px-4 py-4 text-center text-xs text-muted">
        © 2026 {SITE.domain}. Market data from CoinGecko, Coinlore, and Binance public APIs.
        Crypto assets are volatile and you can lose money.
      </div>
    </footer>
  );
}

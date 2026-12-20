export type ExchangeId = "binance" | "gate" | "okx";

export type Exchange = {
  id: ExchangeId;
  name: string;
  cta: string;
  blurb: string;
  href: string;
};

const fallback: Record<ExchangeId, string> = {
  binance: "https://www.binance.com/join?ref=426972705",
  gate: "https://www.gate.io/signup/YOURGATE",
  okx: "https://www.okx.com/join/14310034",
};

function envUrl(key: string, fallbackUrl: string) {
  const value = process.env[key];
  return value && value.startsWith("http") ? value : fallbackUrl;
}

export const EXCHANGES: Exchange[] = [
  {
    id: "binance",
    name: "Binance",
    cta: "Trade on Binance",
    blurb: "Deep XRP liquidity and a simple spot market for first-time buyers.",
    href: envUrl("NEXT_PUBLIC_BINANCE_REF_URL", fallback.binance),
  },
  {
    id: "gate",
    name: "Gate",
    cta: "Trade on Gate",
    blurb: "A widely used XRP spot market with a straightforward signup flow.",
    href: envUrl("NEXT_PUBLIC_GATE_REF_URL", fallback.gate),
  },
  {
    id: "okx",
    name: "OKX",
    cta: "Trade on OKX",
    blurb: "Spot XRP markets with extra tools for more active traders.",
    href: envUrl("NEXT_PUBLIC_OKX_REF_URL", fallback.okx),
  },
];

export const PRIMARY_EXCHANGES = EXCHANGES.slice(0, 2);

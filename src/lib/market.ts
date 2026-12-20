import { cacheLife } from "next/cache";

export type PricePoint = { t: number; p: number };

export type ChartRange = "24h" | "7d" | "30d" | "1y";

export type MarketSnapshot = {
  ok: boolean;
  price: number | null;
  change24h: number | null;
  high24h: number | null;
  low24h: number | null;
  volume24h: number | null;
  marketCap: number | null;
  rank: number | null;
  ath: number | null;
  circulatingSupply: number | null;
  source: string;
  updatedAt: string;
};

export type DashboardData = {
  market: MarketSnapshot;
  daily: PricePoint[];
  charts: Record<ChartRange, PricePoint[]>;
};

const HEADERS = {
  Accept: "application/json",
  "User-Agent": "xrppriceprediction.org/1.0",
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: HEADERS });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }
  return (await response.json()) as T;
}

function emptyMarket(): MarketSnapshot {
  return {
    ok: false,
    price: null,
    change24h: null,
    high24h: null,
    low24h: null,
    volume24h: null,
    marketCap: null,
    rank: null,
    ath: null,
    circulatingSupply: null,
    source: "Unavailable",
    updatedAt: new Date().toISOString(),
  };
}

type GeckoMarket = {
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_percentage_24h: number;
  ath: number;
  circulating_supply: number;
  last_updated: string;
};

type BinanceTicker = {
  lastPrice: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  quoteVolume: string;
  closeTime: number;
};

type BinanceKline = [number, string, string, string, string, ...unknown[]];

async function fromCoinGecko(): Promise<Partial<MarketSnapshot>> {
  let rows: GeckoMarket[] | null = null;
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      rows = await fetchJson<GeckoMarket[]>(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=ripple&price_change_percentage=24h",
      );
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!rows) throw lastError instanceof Error ? lastError : new Error("CoinGecko request failed");
  const coin = rows[0];
  if (!coin) throw new Error("CoinGecko returned no XRP market row");
  return {
    price: coin.current_price,
    change24h: coin.price_change_percentage_24h,
    high24h: coin.high_24h,
    low24h: coin.low_24h,
    volume24h: coin.total_volume,
    marketCap: coin.market_cap,
    rank: coin.market_cap_rank,
    ath: coin.ath,
    circulatingSupply: coin.circulating_supply,
    source: "CoinGecko",
    updatedAt: coin.last_updated || new Date().toISOString(),
  };
}

async function fromCoinGeckoSimple(): Promise<Partial<MarketSnapshot>> {
  const data = await fetchJson<{
    ripple: {
      usd: number;
      usd_market_cap?: number;
      usd_24h_vol?: number;
      usd_24h_change?: number;
    };
  }>(
    "https://api.coingecko.com/api/v3/simple/price?ids=ripple&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true",
  );
  const coin = data.ripple;
  if (!coin) throw new Error("CoinGecko simple price missing XRP");
  return {
    price: coin.usd,
    change24h: coin.usd_24h_change ?? null,
    volume24h: coin.usd_24h_vol ?? null,
    marketCap: coin.usd_market_cap ?? null,
    source: "CoinGecko",
    updatedAt: new Date().toISOString(),
  };
}

async function fromCoinlore(): Promise<Partial<MarketSnapshot>> {
  const rows = await fetchJson<
    {
      price_usd: string;
      percent_change_24h: string;
      market_cap_usd: string;
      volume24: number;
      rank: number;
      csupply: string;
    }[]
  >("https://api.coinlore.net/api/ticker/?id=58");
  const coin = rows[0];
  if (!coin) throw new Error("Coinlore returned no XRP row");
  return {
    price: Number(coin.price_usd),
    change24h: Number(coin.percent_change_24h),
    marketCap: Number(coin.market_cap_usd),
    volume24h: Number(coin.volume24),
    rank: Number(coin.rank),
    circulatingSupply: Number(coin.csupply),
    source: "Coinlore",
    updatedAt: new Date().toISOString(),
  };
}

async function fromBinance(): Promise<Partial<MarketSnapshot>> {
  const ticker = await fetchJson<BinanceTicker>(
    "https://data-api.binance.vision/api/v3/ticker/24hr?symbol=XRPUSDT",
  );
  return {
    price: Number(ticker.lastPrice),
    change24h: Number(ticker.priceChangePercent),
    high24h: Number(ticker.highPrice),
    low24h: Number(ticker.lowPrice),
    volume24h: Number(ticker.quoteVolume),
    source: "Binance",
    updatedAt: new Date(ticker.closeTime).toISOString(),
  };
}

export async function getMarketSnapshot(): Promise<MarketSnapshot> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 3600 });

  const snapshot = emptyMarket();
  const [gecko, geckoSimple, coinlore, binance] = await Promise.allSettled([
    fromCoinGecko(),
    fromCoinGeckoSimple(),
    fromCoinlore(),
    fromBinance(),
  ]);

  if (coinlore.status === "fulfilled") Object.assign(snapshot, coinlore.value);
  if (geckoSimple.status === "fulfilled") Object.assign(snapshot, geckoSimple.value);
  if (gecko.status === "fulfilled") Object.assign(snapshot, gecko.value);
  if (binance.status === "fulfilled") {
    const live = binance.value;
    snapshot.price = live.price ?? snapshot.price;
    snapshot.change24h = live.change24h ?? snapshot.change24h;
    snapshot.high24h = live.high24h ?? snapshot.high24h;
    snapshot.low24h = live.low24h ?? snapshot.low24h;
    snapshot.volume24h = snapshot.volume24h ?? live.volume24h ?? null;
    snapshot.updatedAt = live.updatedAt ?? snapshot.updatedAt;
    if (snapshot.source === "Unavailable") snapshot.source = "Binance";
    else if (!snapshot.source.includes("Binance")) snapshot.source = `${snapshot.source} + Binance`;
  }

  snapshot.ok = snapshot.price != null;
  if (!snapshot.ok) return emptyMarket();

  if (snapshot.marketCap == null && snapshot.price != null) {
    const supply = snapshot.circulatingSupply ?? 60_000_000_000;
    snapshot.marketCap = snapshot.price * supply;
    snapshot.circulatingSupply = supply;
  }

  return snapshot;
}

async function getBinanceKlines(interval: string, limit: number): Promise<PricePoint[]> {
  const rows = await fetchJson<BinanceKline[]>(
    `https://data-api.binance.vision/api/v3/klines?symbol=XRPUSDT&interval=${interval}&limit=${limit}`,
  );
  return rows.map((row) => ({ t: row[0], p: Number(row[4]) }));
}

async function getGeckoChart(days: number): Promise<PricePoint[]> {
  const data = await fetchJson<{ prices: [number, number][] }>(
    `https://api.coingecko.com/api/v3/coins/ripple/market_chart?vs_currency=usd&days=${days}`,
  );
  return data.prices.map(([t, p]) => ({ t, p }));
}

async function getChart(range: ChartRange): Promise<PricePoint[]> {
  const binance =
    range === "24h"
      ? () => getBinanceKlines("15m", 96)
      : range === "7d"
        ? () => getBinanceKlines("1h", 168)
        : range === "30d"
          ? () => getBinanceKlines("4h", 180)
          : () => getBinanceKlines("1d", 365);

  const geckoDays = range === "24h" ? 1 : range === "7d" ? 7 : range === "30d" ? 30 : 365;

  try {
    const points = await binance();
    if (points.length > 2) return points;
  } catch {
    // Fall through to CoinGecko.
  }

  try {
    return await getGeckoChart(geckoDays);
  } catch {
    return [];
  }
}

export async function getDailyHistory(): Promise<PricePoint[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
  try {
    return await getBinanceKlines("1d", 365);
  } catch {
    try {
      return await getGeckoChart(365);
    } catch {
      return [];
    }
  }
}

export async function getCharts(): Promise<Record<ChartRange, PricePoint[]>> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
  const [h24, d7, d30, y1] = await Promise.all([
    getChart("24h"),
    getChart("7d"),
    getChart("30d"),
    getChart("1y"),
  ]);
  return { "24h": h24, "7d": d7, "30d": d30, "1y": y1 };
}

export async function getDashboardData(): Promise<DashboardData> {
  const [market, daily, charts] = await Promise.all([
    getMarketSnapshot(),
    getDailyHistory(),
    getCharts(),
  ]);
  return { market, daily, charts };
}

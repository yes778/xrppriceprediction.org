import { cacheLife } from "next/cache";
import { getDailyHistory, getMarketSnapshot, type MarketSnapshot, type PricePoint } from "./market";

export type Bias = "bullish" | "neutral" | "bearish";

export type HorizonForecast = {
  id: string;
  label: string;
  horizon: string;
  target: number;
  low: number;
  high: number;
  changePct: number;
  bias: Bias;
  note: string;
};

export type YearScenario = {
  year: number;
  bear: number;
  base: number;
  bull: number;
  note: string;
};

export type PredictionModel = {
  ok: boolean;
  price: number | null;
  sma7: number | null;
  sma30: number | null;
  sma90: number | null;
  support: number | null;
  resistance: number | null;
  volatility30d: number | null;
  bias: Bias;
  shortTerm: HorizonForecast[];
  longTerm: YearScenario[];
  summary: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function sma(values: number[], period: number) {
  if (!values.length) return null;
  const slice = values.slice(-Math.min(period, values.length));
  return slice.reduce((sum, value) => sum + value, 0) / slice.length;
}

function dailyVolatility(values: number[]) {
  if (values.length < 8) return 0.035;
  const returns: number[] = [];
  for (let i = 1; i < values.length; i += 1) {
    if (values[i - 1] > 0 && values[i] > 0) {
      returns.push(Math.log(values[i] / values[i - 1]));
    }
  }
  if (returns.length < 5) return 0.035;
  const mean = returns.reduce((sum, value) => sum + value, 0) / returns.length;
  const variance =
    returns.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (returns.length - 1);
  return Math.sqrt(Math.max(variance, 0.0001));
}

function minMax(values: number[]) {
  return {
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

function daysUntil(date: Date, from = new Date()) {
  return Math.max(1, Math.ceil((date.getTime() - from.getTime()) / 86_400_000));
}

function yearEnd(year: number) {
  return new Date(Date.UTC(year, 11, 31, 23, 59, 59));
}

function biasFrom(price: number, sma7: number | null, sma30: number | null): Bias {
  if (sma7 == null || sma30 == null) return "neutral";
  if (price > sma7 && sma7 > sma30) return "bullish";
  if (price < sma7 && sma7 < sma30) return "bearish";
  return "neutral";
}

function horizonForecast({
  id,
  label,
  horizon,
  price,
  days,
  driftDaily,
  volDaily,
  cap,
  note,
}: {
  id: string;
  label: string;
  horizon: string;
  price: number;
  days: number;
  driftDaily: number;
  volDaily: number;
  cap: number;
  note: string;
}): HorizonForecast {
  const drift = clamp(driftDaily * days, -cap, cap);
  const target = price * Math.exp(drift);
  const band = price * volDaily * Math.sqrt(days) * 1.15;
  const low = Math.max(0.0001, target - band);
  const high = target + band;
  const changePct = ((target - price) / price) * 100;
  const bias: Bias = changePct > 2 ? "bullish" : changePct < -2 ? "bearish" : "neutral";
  return { id, label, horizon, target, low, high, changePct, bias, note };
}

function scenarioPath(price: number, years: number, annual: number) {
  return price * (1 + annual) ** years;
}

export function buildPrediction(
  market: MarketSnapshot,
  daily: PricePoint[],
): PredictionModel {
  const price = market.price;
  const closes = daily.map((point) => point.p).filter((value) => value > 0);

  if (price == null || closes.length < 14) {
    return {
      ok: false,
      price,
      sma7: null,
      sma30: null,
      sma90: null,
      support: null,
      resistance: null,
      volatility30d: null,
      bias: "neutral",
      shortTerm: [],
      longTerm: [],
      summary:
        "Live history is temporarily unavailable, so the model cannot refresh its forecast. Check back after the next market update.",
    };
  }

  const sma7 = sma(closes, 7);
  const sma30 = sma(closes, 30);
  const sma90 = sma(closes, 90);
  const last30 = closes.slice(-30);
  const { min: support, max: resistance } = minMax(last30);
  const vol = dailyVolatility(closes.slice(-90));
  const bias = biasFrom(price, sma7, sma30);

  const trend = sma7 && sma30 ? sma7 / sma30 - 1 : 0;
  const momentum = sma30 ? price / sma30 - 1 : 0;
  const meanRevert = sma30 ? (sma30 - price) / sma30 : 0;
  const driftDaily = clamp(trend / 22 + momentum / 28 + meanRevert / 36, -0.006, 0.006);

  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const remainingThisYear = daysUntil(yearEnd(currentYear), now);

  const shortTerm: HorizonForecast[] = [
    horizonForecast({
      id: "7d",
      label: "7-day forecast",
      horizon: "Next 7 days",
      price,
      days: 7,
      driftDaily,
      volDaily: vol,
      cap: 0.08,
      note: "Uses 7/30-day moving averages, recent momentum, and realized volatility.",
    }),
    horizonForecast({
      id: "30d",
      label: "30-day forecast",
      horizon: "Next 30 days",
      price,
      days: 30,
      driftDaily,
      volDaily: vol,
      cap: 0.14,
      note: "Wider range than the 7-day view because more time means more possible paths.",
    }),
    horizonForecast({
      id: `${currentYear}-close`,
      label: `${currentYear} year-end`,
      horizon: `${remainingThisYear} days left in ${currentYear}`,
      price,
      days: remainingThisYear,
      driftDaily: driftDaily * 0.7,
      volDaily: vol,
      cap: 0.16,
      note: `Model range for the rest of ${currentYear}, not a guaranteed close.`,
    }),
  ];

  const first = closes[0];
  const last = closes[closes.length - 1];
  const yearsObserved = Math.max(closes.length / 365, 0.25);
  const rawAnnual = first > 0 ? (last / first) ** (1 / yearsObserved) - 1 : 0.04;
  const histAnnual = clamp(rawAnnual, -0.35, 0.55);

  const longYears = [2027, 2030].filter(
    (year, index, list) => year >= currentYear && list.indexOf(year) === index,
  );

  const longTerm: YearScenario[] = longYears.map((year) => {
    const years = Math.max((yearEnd(year).getTime() - now.getTime()) / (365.25 * 86_400_000), 0.1);
    const baseAnnual = clamp(histAnnual * 0.35 + 0.04, -0.05, 0.16);
    const bearAnnual = clamp(baseAnnual - 0.14, -0.22, 0.04);
    const bullAnnual = clamp(baseAnnual + 0.16, 0.08, 0.32);
    return {
      year,
      bear: scenarioPath(price, years, bearAnnual),
      base: scenarioPath(price, years, baseAnnual),
      bull: scenarioPath(price, years, bullAnnual),
      note: `Scenario paths for ${year} using damped historical returns. Crypto can finish far outside this range.`,
    };
  });

  const nextWeek = shortTerm[0];
  const summary = `The model currently reads a ${bias} tape. The 7-day base case is ${nextWeek.target.toFixed(4)} USD, inside a ${nextWeek.low.toFixed(4)}–${nextWeek.high.toFixed(4)} range. These figures are statistical estimates, not trade signals.`;

  return {
    ok: true,
    price,
    sma7,
    sma30,
    sma90,
    support,
    resistance,
    volatility30d: vol * Math.sqrt(30) * 100,
    bias,
    shortTerm,
    longTerm,
    summary,
  };
}

export async function getForecastBundle() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
  const [market, daily] = await Promise.all([getMarketSnapshot(), getDailyHistory()]);
  return { market, daily, model: buildPrediction(market, daily) };
}

import type { HorizonForecast, PredictionModel, YearScenario } from "@/lib/prediction";
import { formatPct, formatPrice } from "@/lib/format";

function BiasPill({ bias }: { bias: string }) {
  const color =
    bias === "bullish" ? "text-up" : bias === "bearish" ? "text-down" : "text-muted";
  return <span className={`text-xs uppercase tracking-[0.16em] ${color}`}>{bias}</span>;
}

export function HorizonCard({ forecast }: { forecast: HorizonForecast }) {
  return (
    <article className="panel p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{forecast.horizon}</p>
        <BiasPill bias={forecast.bias} />
      </div>
      <h3 className="mt-2 font-display text-2xl">{forecast.label}</h3>
      <p className="mt-4 text-3xl font-semibold">{formatPrice(forecast.target)}</p>
      <p className="mt-1 text-sm text-muted">
        Range {formatPrice(forecast.low)} – {formatPrice(forecast.high)}
      </p>
      <p className={`mt-3 text-sm ${forecast.changePct >= 0 ? "tone-up" : "tone-down"}`}>
        Base case {formatPct(forecast.changePct)} vs spot
      </p>
      <p className="mt-3 text-sm leading-6 text-muted">{forecast.note}</p>
    </article>
  );
}

export function YearCard({ scenario }: { scenario: YearScenario }) {
  return (
    <article className="panel p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Long-term scenarios</p>
      <h3 className="mt-2 font-display text-2xl">XRP forecast {scenario.year}</h3>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Bear</dt>
          <dd>{formatPrice(scenario.bear)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Base</dt>
          <dd className="font-semibold">{formatPrice(scenario.base)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Bull</dt>
          <dd>{formatPrice(scenario.bull)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm leading-6 text-muted">{scenario.note}</p>
    </article>
  );
}

export function ModelFacts({ model }: { model: PredictionModel }) {
  const facts = [
    { label: "Bias", value: model.bias },
    { label: "SMA 7", value: formatPrice(model.sma7) },
    { label: "SMA 30", value: formatPrice(model.sma30) },
    { label: "SMA 90", value: formatPrice(model.sma90) },
    { label: "30d support", value: formatPrice(model.support) },
    { label: "30d resistance", value: formatPrice(model.resistance) },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="panel p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">{fact.label}</p>
          <p className="mt-2 text-xl font-semibold capitalize">{fact.value}</p>
        </div>
      ))}
    </div>
  );
}

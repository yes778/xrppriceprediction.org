export function RiskNotice({ compact = false }: { compact?: boolean }) {
  return (
    <p className={`rounded-2xl border border-line bg-[rgba(240,180,90,0.06)] px-4 py-3 text-sm leading-6 text-muted ${compact ? "" : ""}`}>
      Risk warning: XRP price predictions are estimates based on historical data and simple
      technical rules. They are not guarantees, signals, or personal advice. Crypto can fall
      sharply. Only trade money you can afford to lose.
    </p>
  );
}

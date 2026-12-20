export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(160deg,#4fd2e8,#1aa8c4)] text-[#04202a] shadow-[0_8px_20px_rgba(79,210,232,0.28)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2.4 20.2 7v10L12 21.6 3.8 17V7L12 2.4Zm0 3.1L6.6 8.6v6.8L12 18.5l5.4-3.1V8.6L12 5.5Zm0 2.3 3.2 1.8v3.6L12 14.9 8.8 13.2V9.6L12 7.8Z"
          />
        </svg>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-[1.05rem] tracking-tight">XRP Forecast</span>
          <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">
            Price Prediction
          </span>
        </span>
      )}
    </span>
  );
}

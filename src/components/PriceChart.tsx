"use client";

import { useMemo, useState } from "react";
import type { ChartRange, PricePoint } from "@/lib/market";
import { formatPrice } from "@/lib/format";

const RANGES: { id: ChartRange; label: string }[] = [
  { id: "24h", label: "24H" },
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "1y", label: "1Y" },
];

export function PriceChart({
  charts,
  initialRange = "7d",
}: {
  charts: Record<ChartRange, PricePoint[]>;
  initialRange?: ChartRange;
}) {
  const [range, setRange] = useState<ChartRange>(initialRange);

  const geometry = useMemo(() => {
    const points = charts[range] ?? [];
    if (points.length < 2) return null;
    const width = 760;
    const height = 280;
    const pad = 18;
    const prices = points.map((point) => point.p);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const span = Math.max(max - min, max * 0.01, 0.0001);

    const coords = points.map((point, index) => {
      const x = pad + (index / (points.length - 1)) * (width - pad * 2);
      const y = pad + ((max - point.p) / span) * (height - pad * 2);
      return { x, y, ...point };
    });

    const line = coords.map((point) => `${point.x},${point.y}`).join(" ");
    const area = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`;
    const up = points[points.length - 1].p >= points[0].p;

    return { width, height, coords, line, area, min, max, up };
  }, [charts, range]);

  return (
    <div className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">XRP / USD</p>
          <h2 className="font-display text-2xl">Price chart</h2>
        </div>
        <div className="flex rounded-full border border-line p-1">
          {RANGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              className={`rounded-full px-3 py-1.5 text-sm ${
                range === item.id ? "bg-cyan text-ink" : "text-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {!geometry ? (
        <p className="mt-8 text-sm text-muted">Chart data is temporarily unavailable.</p>
      ) : (
        <div className="mt-4">
          <svg
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            className="h-64 w-full"
            role="img"
            aria-label={`XRP price chart for ${range}`}
          >
            <defs>
              <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={geometry.up ? "#3dd68c" : "#ff6b7a"} stopOpacity="0.28" />
                <stop offset="100%" stopColor={geometry.up ? "#3dd68c" : "#ff6b7a"} stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={geometry.area} fill="url(#chartFill)" />
            <polyline
              points={geometry.line}
              fill="none"
              stroke={geometry.up ? "#3dd68c" : "#ff6b7a"}
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-2 flex justify-between text-xs text-muted">
            <span>Low {formatPrice(geometry.min)}</span>
            <span>High {formatPrice(geometry.max)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

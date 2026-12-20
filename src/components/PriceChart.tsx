"use client";

import { useEffect, useId, useRef } from "react";
import type { ChartRange } from "@/lib/market";

const INTERVALS: Record<ChartRange, string> = {
  "24h": "15",
  "7d": "60",
  "30d": "240",
  "1y": "D",
};

function chartHeight() {
  return window.matchMedia("(min-width: 640px)").matches ? "520px" : "420px";
}

export function PriceChart({
  initialRange = "7d",
}: {
  initialRange?: ChartRange;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useId().replace(/:/g, "");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const lockSize = () => {
      const height = chartHeight();
      if (
        container.style.getPropertyValue("height") !== height ||
        container.style.getPropertyPriority("height") !== "important"
      ) {
        container.style.setProperty("width", "100%", "important");
        container.style.setProperty("height", height, "important");
        container.style.setProperty("min-height", height, "important");
      }
    };

    container.replaceChildren();
    lockSize();

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.id = `tradingview_${widgetId}`;
    widget.style.height = "100%";
    widget.style.width = "100%";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.text = JSON.stringify({
      autosize: true,
      symbol: "BITSTAMP:XRPUSD",
      interval: INTERVALS[initialRange],
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      backgroundColor: "rgba(14, 29, 44, 1)",
      hide_top_toolbar: false,
      hide_legend: false,
      allow_symbol_change: false,
      save_image: false,
      calendar: false,
      support_host: "https://www.tradingview.com",
    });

    const observer = new MutationObserver(lockSize);
    observer.observe(container, { attributes: true, attributeFilter: ["style"] });
    window.addEventListener("resize", lockSize);

    container.appendChild(widget);
    container.appendChild(script);
    lockSize();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", lockSize);
      container.replaceChildren();
    };
  }, [initialRange, widgetId]);

  return (
    <div className="panel overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">XRP / USD</p>
          <h2 className="font-display text-2xl">Price chart</h2>
        </div>
        <p className="text-xs text-muted">TradingView · BITSTAMP:XRPUSD</p>
      </div>
      <div
        ref={containerRef}
        className="tradingview-widget-container mt-4 w-full"
        style={{ width: "100%", height: 520, minHeight: 520 }}
      />
      <p className="mt-3 text-xs text-muted">
        Chart by{" "}
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan"
        >
          TradingView
        </a>
        . The widget draws XRP/USD candles in the browser from TradingView market data.
      </p>
    </div>
  );
}

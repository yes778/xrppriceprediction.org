"use client";

import { useMemo, useState } from "react";
import { formatPct, formatPrice } from "@/lib/format";

type Tab = "profit" | "dca";

function feeRate(feePct: string) {
  const fee = Number(feePct);
  if (!Number.isFinite(fee) || fee < 0 || fee >= 100) return 0;
  return fee / 100;
}

export function CalculatorPanel({
  spot,
  buyHref,
}: {
  spot: number | null;
  buyHref: string;
}) {
  const [tab, setTab] = useState<Tab>("profit");
  const [buyPrice, setBuyPrice] = useState(spot ? String(spot) : "0.78");
  const [amount, setAmount] = useState("1000");
  const [target, setTarget] = useState(spot ? String((spot * 1.25).toFixed(4)) : "1");
  const [monthly, setMonthly] = useState("100");
  const [months, setMonths] = useState("12");
  const [exitPrice, setExitPrice] = useState(spot ? String((spot * 1.4).toFixed(4)) : "1.1");
  const [feePct, setFeePct] = useState("0.10");

  const profit = useMemo(() => {
    const buy = Number(buyPrice);
    const qty = Number(amount);
    const sell = Number(target);
    const fee = feeRate(feePct);
    if (![buy, qty, sell].every((value) => Number.isFinite(value) && value > 0)) return null;
    const cost = buy * qty * (1 + fee);
    const value = sell * qty * (1 - fee);
    const pnl = value - cost;
    const breakEven = fee < 1 ? (buy * (1 + fee)) / (1 - fee) : null;
    return { cost, value, pnl, roi: (pnl / cost) * 100, breakEven };
  }, [amount, buyPrice, feePct, target]);

  const dca = useMemo(() => {
    const buy = Number(buyPrice);
    const monthlyUsd = Number(monthly);
    const n = Number(months);
    const sell = Number(exitPrice);
    const fee = feeRate(feePct);
    if (![buy, monthlyUsd, n, sell].every((value) => Number.isFinite(value) && value > 0)) return null;
    const invested = monthlyUsd * n;
    const coins = (invested * (1 - fee)) / buy;
    const value = coins * sell * (1 - fee);
    const pnl = value - invested;
    return { invested, coins, value, pnl, roi: (pnl / invested) * 100 };
  }, [buyPrice, exitPrice, feePct, monthly, months]);

  return (
    <div className="panel p-5 sm:p-6">
      <div className="flex rounded-full border border-line p-1">
        <button
          type="button"
          onClick={() => setTab("profit")}
          className={`flex-1 rounded-full px-3 py-2 text-sm ${tab === "profit" ? "bg-cyan text-ink" : "text-muted"}`}
        >
          Profit calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("dca")}
          className={`flex-1 rounded-full px-3 py-2 text-sm ${tab === "dca" ? "bg-cyan text-ink" : "text-muted"}`}
        >
          DCA calculator
        </button>
      </div>

      {tab === "profit" ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Buy price (USD)" value={buyPrice} onChange={setBuyPrice} />
          <Field label="XRP amount" value={amount} onChange={setAmount} />
          <Field label="Target price (USD)" value={target} onChange={setTarget} />
          <Field label="Trading fee (%)" value={feePct} onChange={setFeePct} />
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Average buy price (USD)" value={buyPrice} onChange={setBuyPrice} />
          <Field label="Monthly investment (USD)" value={monthly} onChange={setMonthly} />
          <Field label="Months" value={months} onChange={setMonths} />
          <Field label="Exit price (USD)" value={exitPrice} onChange={setExitPrice} />
          <Field label="Trading fee (%)" value={feePct} onChange={setFeePct} />
        </div>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tab === "profit" && profit && (
          <>
            <Result label="Cost" value={formatPrice(profit.cost, 2)} />
            <Result label="Value at target" value={formatPrice(profit.value, 2)} />
            <Result
              label="Profit / ROI"
              value={`${formatPrice(profit.pnl, 2)} · ${formatPct(profit.roi)}`}
              positive={profit.pnl >= 0}
            />
            <Result label="Break-even price" value={formatPrice(profit.breakEven)} />
          </>
        )}
        {tab === "dca" && dca && (
          <>
            <Result label="Total invested" value={formatPrice(dca.invested, 2)} />
            <Result label="XRP accumulated" value={dca.coins.toFixed(2)} />
            <Result
              label="Value / ROI"
              value={`${formatPrice(dca.value, 2)} · ${formatPct(dca.roi)}`}
              positive={dca.pnl >= 0}
            />
            <Result label="Profit" value={formatPrice(dca.pnl, 2)} positive={dca.pnl >= 0} />
          </>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Results include the fee field and ignore spreads, withdrawal costs, and taxes.</p>
        <a className="btn-gold" href={buyHref} target="_blank" rel="sponsored noopener noreferrer">
          Trade this setup on an exchange
        </a>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode="decimal"
        className="mt-2 w-full rounded-xl border border-line bg-ink px-3 py-3 text-text outline-none focus:border-cyan"
      />
    </label>
  );
}

function Result({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className={`mt-2 text-xl font-semibold ${positive == null ? "" : positive ? "tone-up" : "tone-down"}`}>
        {value}
      </p>
    </div>
  );
}

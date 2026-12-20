"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";
import { formatPct, formatPrice, changeTone } from "@/lib/format";
import { Logo } from "./Logo";

type HeaderProps = {
  price: number | null;
  change24h: number | null;
  buyHref: string;
};

export function Header({ price, change24h, buyHref }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const tone = changeTone(change24h);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[rgba(6,16,24,0.86)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="XRP Price Prediction home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-muted lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="rounded-full border border-line px-3 py-1.5 text-sm">
            <span className="text-muted">XRP </span>
            <span className="font-semibold">{formatPrice(price)}</span>
            <span className={`ml-2 ${tone === "up" ? "tone-up" : tone === "down" ? "tone-down" : "tone-flat"}`}>
              {formatPct(change24h)}
            </span>
          </div>
          <a className="btn-gold text-sm" href={buyHref} target="_blank" rel="sponsored noopener noreferrer">
            Buy XRP
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-sm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3 text-sm">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a className="btn-gold mt-2 text-sm" href={buyHref} target="_blank" rel="sponsored noopener noreferrer">
              Buy XRP
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

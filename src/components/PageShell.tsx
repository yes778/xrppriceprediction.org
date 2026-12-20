import type { ReactNode } from "react";
import { SidebarCTA } from "./SidebarCTA";

export function PageShell({
  children,
  sidebar = true,
}: {
  children: ReactNode;
  sidebar?: boolean;
}) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 space-y-6">{children}</div>
      {sidebar ? <SidebarCTA /> : <div className="hidden lg:block" />}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  updatedAt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updatedAt?: string;
}) {
  return (
    <section className="grid-fade rounded-[28px] border border-line px-5 py-8 sm:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{description}</p>
      {updatedAt && <p className="mt-4 text-sm text-muted">Last updated: {updatedAt}</p>}
    </section>
  );
}

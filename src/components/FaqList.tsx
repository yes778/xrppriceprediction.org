import type { FaqItem } from "@/lib/faq";
import { jsonLdScript } from "@/lib/seo";

export function FaqList({
  items,
  title = "XRP FAQ",
  defaultOpen = false,
}: {
  items: FaqItem[];
  title?: string;
  defaultOpen?: boolean;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="space-y-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <h2 className="font-display text-3xl">{title}</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="panel p-4" open={defaultOpen}>
            <summary className="cursor-pointer font-semibold">{item.q}</summary>
            <p className="mt-3 text-sm leading-6 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

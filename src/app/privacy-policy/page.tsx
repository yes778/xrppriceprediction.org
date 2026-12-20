import { PageIntro, PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for xrppriceprediction.org, including logs, cookies, and third-party exchange links.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <PageShell sidebar={false}>
      <PageIntro
        eyebrow="Legal"
        title="Privacy Policy"
        description="This policy explains what information this site handles and what happens when you leave for an exchange."
      />
      <article className="panel prose-legal space-y-4 p-6">
        <h2>Who we are</h2>
        <p>This policy applies to xrppriceprediction.org, an informational website about XRP prices and forecasts.</p>
        <h2>Information we collect</h2>
        <p>
          We do not require an account. Hosting and security providers, including Cloudflare, may
          process standard technical logs such as IP address, browser type, requested URL, and
          timestamps to deliver and protect the site.
        </p>
        <h2>Cookies</h2>
        <p>
          The first version of this site does not set advertising cookies of its own. The XRP price
          chart loads a TradingView widget, and TradingView may set its own cookies under its policy.
          Third-party exchanges you visit after clicking a buy button may also set their own cookies.
        </p>
        <h2>Third-party links</h2>
        <p>
          Links to Binance, Gate, OKX, CoinGecko, or other sites are governed by those services.
          We are not responsible for their privacy practices.
        </p>
        <h2>Contact</h2>
        <p>Privacy questions can be sent through the domain contact listed with the site registrar or host.</p>
      </article>
    </PageShell>
  );
}

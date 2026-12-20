import { PageIntro, PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of use for xrppriceprediction.org, including forecast limitations and third-party exchange links.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageShell sidebar={false}>
      <PageIntro
        eyebrow="Legal"
        title="Terms of Use"
        description="By using this website you agree to these terms. If you do not agree, please stop using the site."
      />
      <article className="panel prose-legal space-y-4 p-6">
        <h2>Informational use only</h2>
        <p>
          Content on xrppriceprediction.org is for general information. It is not an offer to buy or
          sell XRP, and it is not personalized financial advice.
        </p>
        <h2>No warranty on data or forecasts</h2>
        <p>
          Prices, charts, and predictions may be delayed, incomplete, or wrong. We do not warrant
          accuracy, availability, or fitness for a particular purpose.
        </p>
        <h2>Third-party exchanges</h2>
        <p>
          Trading happens on third-party platforms. We are not responsible for their services,
          downtime, fees, account actions, or losses. Referral relationships do not make us a party
          to your trades.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, we are not liable for trading losses or other
          damages arising from use of this site or reliance on its forecasts.
        </p>
        <h2>Changes</h2>
        <p>We may update these terms as the site evolves. Continued use means you accept the revised terms.</p>
      </article>
    </PageShell>
  );
}

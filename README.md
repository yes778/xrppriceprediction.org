# XRP Price Prediction

MVP site for [xrppriceprediction.org](https://xrppriceprediction.org): live XRP price, short-term and long-term forecasts, charts, calculator, and exchange referral CTAs.

## Stack

- Next.js App Router
- Tailwind CSS
- Cloudflare Workers via OpenNext (`@opennextjs/cloudflare`)

## Local development

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Referral links currently use Binance `426972705`, Gate `YOURGATE`, and OKX `14310034`. Update `.env.local` if a code changes.

## Domain

Canonical host: [https://xrppriceprediction.org](https://xrppriceprediction.org)

- `src/lib/site.ts` sets the production URL used by canonical tags, Open Graph, JSON-LD, `robots.txt`, and `sitemap.xml`.
- `www.xrppriceprediction.org` permanently redirects to the apex host.
- `wrangler.jsonc` attaches both hostnames as Cloudflare Worker custom domains on deploy.

The domain must be an active zone on the same Cloudflare account as the Worker. After the nameservers point to Cloudflare, deploy once so Cloudflare can create the DNS records and certificate.

## Deploy to Cloudflare

Wrangler 4 needs Node.js 22.19+. Cloudflare CI can use Node 22 even if a local machine is older.

```bash
npm run preview
npm run deploy
```

Set the same `NEXT_PUBLIC_*` referral URLs in the Cloudflare project environment before the production build.

## Pages

- `/` Home
- `/xrp-price-prediction` Forecast
- `/xrp-price` Live price
- `/xrp-price-history` Charts
- `/xrp-calculator` Profit and DCA calculators
- `/how-to-buy-xrp` Buying guide
- `/about` Sources and disclaimer
- `/privacy-policy` and `/terms`

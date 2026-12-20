export const SITE = {
  name: "XRP Price Prediction",
  shortName: "XRP Forecast",
  domain: "xrppriceprediction.org",
  url: "https://xrppriceprediction.org",
  tagline: "Short-term and long-term XRP price forecasts, live market data, and simple tools.",
  locale: "en_US",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/xrp-price-prediction", label: "Prediction" },
  { href: "/xrp-price", label: "Live Price" },
  { href: "/xrp-price-history", label: "History" },
  { href: "/xrp-calculator", label: "Calculator" },
  { href: "/how-to-buy-xrp", label: "How to Buy" },
] as const;

export const FOOTER_LINKS = [
  { href: "/about", label: "About & Disclaimer" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;

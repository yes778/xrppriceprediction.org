export type FaqItem = { q: string; a: string };

export const HOME_FAQ: FaqItem[] = [
  {
    q: "What is the XRP price prediction on this site?",
    a: "We publish a rules-based XRP price prediction built from live market data, moving averages, support and resistance, and recent volatility. It is a research snapshot, not a promise of future returns.",
  },
  {
    q: "How high can XRP go in 2026 or 2030?",
    a: "No one can know the exact XRP price in 2026 or 2030. Our long-term page shows bear, base, and bull scenarios derived from current price and historical returns, so you can compare ranges instead of a single headline number.",
  },
  {
    q: "Is now a good time to buy XRP?",
    a: "That depends on your risk tolerance, time horizon, and the rest of your portfolio. This site does not give personal investment advice. Use the live price, forecast range, and calculator, then decide on a regulated exchange if you choose to trade.",
  },
  {
    q: "Where does the XRP price data come from?",
    a: "Spot prices and history closes come from public Binance market data. The price chart is a TradingView widget for BITSTAMP:XRPUSD. Market cap, ranking, and volume come from CoinGecko, with Coinlore as a backup. Figures refresh about every 10 minutes.",
  },
  {
    q: "Does this website sell XRP?",
    a: "No. We are an independent information site. Buy buttons go to third-party exchanges and may be referral links, which can earn us a commission at no extra cost to you.",
  },
];

export const CALCULATOR_FAQ: FaqItem[] = [
  {
    q: "What does the XRP calculator do?",
    a: "The XRP calculator estimates profit, ROI, break-even price, XRP to USD value, and a simple monthly DCA plan. Inputs are the buy price, XRP amount or monthly investment, target price, and an optional trading fee. It is a planning tool for checking the math before a trade.",
  },
  {
    q: "How do you calculate XRP profit?",
    a: "XRP profit equals sale proceeds minus purchase cost. With a fee rate f, cost is buy price × amount × (1 + f) and proceeds are target price × amount × (1 − f). Profit is proceeds minus cost.",
  },
  {
    q: "How do you calculate XRP ROI?",
    a: "XRP ROI is profit divided by total cost, then multiplied by 100. A 25% ROI means the position gained one quarter of the money put in, before taxes. ROI does not say how long the XRP was held.",
  },
  {
    q: "What is the break-even XRP price?",
    a: "The break-even price is the sale price that returns the full cost after fees. If you buy at P and pay a fee f on both the buy and the sell, break-even is P × (1 + f) / (1 − f). A $0.80 buy with a 0.10% fee breaks even near $0.8016.",
  },
  {
    q: "How does the XRP DCA calculator work?",
    a: "The DCA calculator assumes the same USD amount is invested every month at one average buy price. Total invested equals the monthly amount times the number of months. XRP accumulated equals total invested × (1 − fee) ÷ average price. Ending value uses the exit price and the same fee on the sale.",
  },
  {
    q: "What is the difference between the XRP profit calculator and the DCA calculator?",
    a: "The profit calculator models one purchase and one later sale from an XRP amount. The DCA calculator models a fixed USD amount invested every month, then values the accumulated XRP at an exit price.",
  },
  {
    q: "Does the XRP calculator include fees and taxes?",
    a: "The calculator includes the trading fee percentage you enter, applied on the buy and on the sell. Spreads, withdrawal fees, and taxes stay outside the result, so the figure is an estimate before those costs.",
  },
  {
    q: "What trading fee should I enter in the XRP calculator?",
    a: "Use the spot trading fee shown by the exchange for your account tier. This page starts at 0.10% because that is a common base spot fee. A higher fee raises cost, lowers proceeds, and lifts the break-even price.",
  },
  {
    q: "Can I use the XRP price prediction as the calculator target?",
    a: "Yes. Copy a 7-day, 30-day, or long-term scenario from the XRP price prediction page into the target or exit field. Treat the profit result as a what-if case built on that scenario.",
  },
  {
    q: "Is the XRP calculator financial advice?",
    a: "No. The XRP calculator only applies the formulas on this page to the numbers you enter. It does not recommend buying, selling, or holding XRP.",
  },
];

export const PRICE_FAQ: FaqItem[] = [
  {
    q: "What is the XRP price today?",
    a: "The XRP price today is the latest XRP/USD quote shown at the top of this page. It is a market snapshot in US dollars, refreshed with public exchange and market data. The quote can change within minutes.",
  },
  {
    q: "How is the XRP to USD price calculated on this page?",
    a: "The page uses the latest XRP price in US dollars from public market data. XRP to USD value equals the XRP amount multiplied by that price. A sell fee can reduce the cash you receive.",
  },
  {
    q: "What do the 24-hour high and low mean?",
    a: "The 24-hour high is the highest XRP price in the last day. The 24-hour low is the lowest price in the same window. Together they show how wide the latest session has been.",
  },
  {
    q: "What is XRP market capitalization?",
    a: "XRP market capitalization is the live price multiplied by circulating supply. It is a size measure for the asset. It is not cash sitting in a bank account, and it can change when either price or supply changes.",
  },
  {
    q: "What does 24-hour XRP trading volume show?",
    a: "24-hour volume is the USD value of XRP traded over the last day. Higher volume usually means more active trading. Volume does not say whether the next move will be up or down.",
  },
  {
    q: "Why can the XRP price differ across exchanges?",
    a: "Each exchange has its own order book. Small gaps appear because of liquidity, fees, and the trading pair. This page shows one USD snapshot, so a live exchange quote can be slightly different.",
  },
  {
    q: "How often is the XRP price updated?",
    a: "Market data is cached and refreshed about every 10 minutes. The last updated time is shown at the top of this page. The figure can lag a fast-moving order book.",
  },
  {
    q: "Where can I see the XRP price prediction after checking the live price?",
    a: "Open the XRP price prediction page for the 7-day range, the 30-day range, and the 2027 and 2030 scenarios. Use the live price as the starting point, then read those ranges as model estimates.",
  },
];

export const BUY_FAQ: FaqItem[] = [
  {
    q: "How do I buy XRP?",
    a: "Choose an exchange that lists an XRP spot market, create an account, finish identity checks, deposit funds, and place an XRP order. After the order fills, decide whether to leave the XRP on the exchange or withdraw it to a wallet you control.",
  },
  {
    q: "Do I need to verify my identity to buy XRP?",
    a: "Most large exchanges require email signup and identity verification before you can deposit, trade, or withdraw. Requirements depend on the platform and your country. Finish verification before you send funds.",
  },
  {
    q: "What is the difference between a market order and a limit order?",
    a: "A market order buys XRP at the best available price and usually fills quickly. A limit order buys only at your chosen price or better, so it may fill later or not fill at all. Use a limit order when the entry price matters more than speed.",
  },
  {
    q: "What is an XRP destination tag?",
    a: "A destination tag is an extra number some XRP wallets and exchanges require so a deposit reaches the correct account. If the receiving platform shows a tag, copy both the XRP address and the tag. A missing or wrong tag can delay or lose the deposit.",
  },
  {
    q: "Should I keep XRP on the exchange or in my own wallet?",
    a: "An exchange balance is convenient for trading. A wallet you control gives you the keys, and you are responsible for the address, tag, and backup. Many buyers trade on the exchange first, then withdraw only what they do not plan to sell soon.",
  },
  {
    q: "What fees apply when buying XRP?",
    a: "A buy can include a trading fee, a spread between the buy and sell quote, and a deposit or withdrawal fee. This page uses 0.10% only as an example trading fee. Check the fee schedule on the exchange before you place the order.",
  },
  {
    q: "Can I buy XRP with a card or bank transfer?",
    a: "Some exchanges accept a card, bank transfer, or another crypto asset. Availability depends on the platform and your region. A card purchase is often faster and can cost more than a bank transfer. Wait until the deposit is credited before you trade.",
  },
  {
    q: "Is this how-to-buy XRP guide financial advice?",
    a: "No. This page explains a common exchange process. It does not recommend buying XRP, choosing a platform, or holding any amount. XRP can fall sharply.",
  },
];

export const HISTORY_FAQ: FaqItem[] = [
  {
    q: "What is XRP price history?",
    a: "XRP price history is the record of past XRP/USD prices. This page shows the last 24 hours, 7 days, 30 days, and one year, plus recent daily closes. It describes what already happened. It does not forecast the next move.",
  },
  {
    q: "How do you calculate the XRP price change?",
    a: "Percent change equals the latest price minus the start price, divided by the start price, then multiplied by 100. A move from $1.00 to $0.80 is a 20% decline. The same formula is used for the 7-day, 30-day, and 1-year windows on this page.",
  },
  {
    q: "What is the difference between the 7-day and 1-year XRP chart?",
    a: "The price chart is a TradingView widget for BITSTAMP:XRPUSD. You can change the interval inside the widget. The tables on this page still use this site's own 24-hour, 7-day, 30-day, and 1-year closes.",
  },
  {
    q: "Why can the chart high differ from the 24-hour high?",
    a: "The 24-hour high and low come from the live session ticker. Period-table highs and lows are the highest and lowest closes in that window. A wick can print a session high that never becomes a close, so the two figures can differ.",
  },
  {
    q: "Does XRP price history predict the next move?",
    a: "No. History shows how far XRP has already moved and how wide recent swings have been. A past decline or rally can reverse. Use history as context, then read the live price and the separate forecast page if you want a model range.",
  },
  {
    q: "How far back does this XRP price history go?",
    a: "This page covers recent history through one year of daily closes. It is not a full archive back to the first XRP trades. The date of the first and latest daily close is shown with the one-year figures.",
  },
  {
    q: "How often is XRP price history updated?",
    a: "Period-table closes and daily closes refresh with market data about every 10 minutes. The TradingView chart updates in the browser on its own feed. The last updated time is shown at the top of this page. The latest daily row can still be the current UTC day in progress.",
  },
  {
    q: "Where can I see the live XRP price after checking history?",
    a: "Open the XRP price page for the live USD quote, 24-hour change, market cap, and conversion tables. Use the XRP price prediction page for the 7-day range, the 30-day range, and the 2027 and 2030 scenarios.",
  },
];

export const PREDICTION_FAQ: FaqItem[] = [
  {
    q: "What is the XRP price prediction on this page?",
    a: "This page publishes a rules-based XRP price prediction: a 7-day range, a 30-day range, and 2027 and 2030 bear, base, and bull scenarios. The figures come from live market data, moving averages, momentum, support, resistance, and volatility. They are research estimates for planning.",
  },
  {
    q: "How is the 7-day XRP forecast calculated?",
    a: "The 7-day model blends the 7-day and 30-day moving averages with short-term momentum and a pull back toward the 30-day average. The daily drift is capped, then the target is wrapped in a volatility band. A firm tape lifts the target; a weak tape pulls it lower.",
  },
  {
    q: "How is the 30-day XRP price prediction different from the 7-day forecast?",
    a: "Both use the same daily drift and volatility. The 30-day range is wider because the volatility band grows with the square root of time, and the drift cap is higher than the 7-day cap.",
  },
  {
    q: "Why do you show a range instead of one XRP target?",
    a: "XRP can move several percent in a single session. A range shows how wide the near-term path can be, which is more useful than a single headline number.",
  },
  {
    q: "What is the XRP price prediction for 2027?",
    a: "The 2027 XRP prediction is a scenario map with bear, base, and bull paths. Each path compounds a damped annual return from the current price to the end of 2027. The base path is the middle case. Bear and bull paths show a weaker and a stronger outcome.",
  },
  {
    q: "What is the XRP price prediction for 2030?",
    a: "The 2030 XRP prediction uses the same bear, base, and bull method as 2027, compounded over more years. Long-range crypto forecasts are highly uncertain, so treat the 2030 figures as planning scenarios.",
  },
  {
    q: "What do bear, base, and bull mean in the XRP forecast?",
    a: "Bear is the weaker path, base is the middle path, and bull is the stronger path. They are scenario boundaries built from damped historical returns. XRP can finish outside all three.",
  },
  {
    q: "Are the 2027 and 2030 XRP predictions accurate?",
    a: "No forecast can know the exact XRP price in 2027 or 2030. Accuracy falls as the horizon lengthens. Use the ranges to compare outcomes, and check the live price and recent history before acting.",
  },
  {
    q: "How often is the XRP price prediction updated?",
    a: "The model refreshes with market data about every 10 minutes. The last updated time is shown at the top of this page.",
  },
  {
    q: "Can I use this XRP forecast in the calculator?",
    a: "Yes. Copy a 7-day, 30-day, 2027, or 2030 figure into the XRP calculator target or exit field. Read the profit result as a what-if case built on that scenario.",
  },
  {
    q: "Is this XRP price prediction financial advice?",
    a: "No. The forecast is a statistical snapshot. It does not recommend buying, selling, or holding XRP.",
  },
];

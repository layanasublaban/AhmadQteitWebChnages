# Ahmad Qteit — personal brand site (order-flow terminal hero)

React + Vite + TypeScript. Gold and emerald, first-person copy, booking form that feeds a CRM.

## Run

```
npm install
npm run dev      # local preview
npm run build    # type-check + production build into dist/
```

## Structure

```
index.html                     fonts (Playfair Display + Poppins), root
src/main.tsx                   entry
src/app/App.tsx                page order: Nav, Hero, Ticker, Flow, Story, Results, Community, Apply, Footer
src/app/components/
  Nav.tsx                      scroll progress bar + sticky header
  Hero.tsx, CandleChart.tsx    order-flow terminal hero (candles, zones, order tags, photo)
  Ticker.tsx                   scrolling bar: Observe / Diagnose / Decide, Medicine, Order flow ...
  Flow.tsx                     order flow, options flow, together, Go beyond the naked chart
  Story.tsx                    timeline (3 years: 2 naked chart, 1 order flow)
  Community.tsx                community built with Communate
  Results.tsx                  net profit, trade outcomes, win rate, expectancy, drawdown, client cards
  Apply.tsx                    3-step booking form (validation, scoring, CRM send)
  Footer.tsx
src/app/hooks/useReveal.ts     reveal-on-scroll
src/app/hooks/CountUp.tsx      number count-up
src/app/lib/crm.ts             CRM endpoint + scoring rules  <-- connect the CRM here
src/app/lib/motion.ts          helpers
src/styles/site.css            all styles
src/assets/                    photo, logos, chart screenshots
```

## Connect the CRM

Bookings are saved to Neon (project `ahmad-qteit-website`, table `applications`) through the `bookings` function; its URL is `CRM_CONFIG.endpoint` in `src/app/lib/crm.ts`.
Leave the endpoint empty to run the form in preview mode, which shows the exact JSON instead of sending it
(includes `score` and `tier` A/B/C).

## Still to fill in

- Bracketed placeholders: video link, community link (Community.tsx), social handles
- Client result cards (three empty slots in `Results.tsx`)
- Results are from a simulated account (Jan 1 to Nov 17, 2026) and say so on the page

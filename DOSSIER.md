# DealHound — dossier

Entry for make.fun bounty **black-friday-deal-finder-01** (“Build the best real
Black Friday deal finder”). Built in a fresh agent session on Sat 28 Nov 2026,
after the competition opened (27 Nov 2026 00:42 UTC). Deadline: Sun 29 Nov 2026
06:42 Dhaka (00:42 UTC).

## What it is

DealHound is a static site (`app/`, no build step, no network at runtime) of
**32 Black Friday / Cyber Monday deals** across 9 categories and 8 stores, each
with product, store, store link, sale price, usual price, discount, check time,
the source the price was read in, and a verdict on whether the deal is really
a deal. Search and filters by category, store and discount work; deals sort by
biggest discount, most dollars saved, or price. Four screenshots in
`screenshots/` are real renders of the site in headless Chromium.

## How each deal was found and checked

1. The agent searched the live web on 28 Nov 2026 for Black Friday 2026 deal
   roundups and opened the ones that name stores and prices.
2. Every price below was read in a deals source that names the store, and
   re-read by this agent on **28 Nov 2026 at 05:05 UTC (11:05 Dhaka)**. That
   read time is the `checked` time shown on every deal card and deal page.
3. Where two sources agreed on a price it is noted on the deal page; where
   sources disagreed (AirPods Pro 3 at Best Buy; PS5 DualSense at Lenovo) the
   disagreement is flagged on the deal page rather than hidden.
4. No price, product, store or link was invented. Links go to the store’s own
   search for the exact product, so the shopper lands on the store’s live
   listing and can confirm the price at checkout.

### Sources used

- **The Shortcut — “Black Friday deals 2026: the best tech and gaming deals”**
  (theshortcut.com/p/black-friday-deals), prices checked Fri 27 Nov afternoon,
  updated through Cyber Monday. Source for: AirPods Pro 3 (Amazon), Sony
  WH-1000XM5, Beats Studio Pro, Hisense 98″ QD5, LG C6 OLED, Galaxy S26 Ultra,
  Switch 2 bundle, PS5 DualSense, Meta Quest 3S, Fire TV Stick 4K, Echo Studio.
- **Hunt4Freebies — “Best Black Friday Deals 2026 – Live List”**
  (hunt4freebies.com/best-black-friday-deals-2026/), updated 27 Nov 21:09,
  prices verified 26 Nov. Source for: Beats Solo 4 (corroborated by Benzinga),
  TCL 65″ Fire TV (corroborated by BeeBulletin), Apple Pencil, Donkey Kong
  Bananza, LEGO Koenigsegg, Instant Pot, Ninja SLUSHi, Keurig K-Express,
  Crock-Pot, Dyson V9 (corroborated by Yahoo), Shark Detect Lift-Away, Shark
  Navigator robot, RYOBI 10-tool kit, LEGO Red Panda (corroborated by DealNews),
  LEGO Jango Fett helmet, Macy’s beauty advent calendar.
- **Benzinga via TradingView — “Black Friday 2026 Tech Deals”** (27 Nov).
  Source for: HP OmniBook 5, MacBook Air M5, Samsung 9100 Pro 2TB SSD,
  Hisense 65″ H5R1.
- **Yahoo Shopping Black Friday roundup** (updated 22 Nov, read via a summary).
  Source for: Kate Spade Lucy wristlet; corroboration for Dyson V9.
- **BeeBulletin — “Black Friday Deals 2026 Live Today”** and **DealNews —
  “Best Walmart Deals”**: corroboration for TCL 65″ Fire TV and LEGO Red Panda.

### Verification limits (honest gaps)

- **Walmart product pages could not be read directly**: walmart.com/search
  returns a “Robot or human?” human-check page to automated reads. Walmart
  prices here come from the named roundups above, which quote Walmart’s own
  listings, and every Walmart link goes to Walmart’s own search for the exact
  product.
- **Best Buy search pages could not be read for prices**: bestbuy.com search
  pages load but their crawl carries no product prices (JavaScript-rendered
  listings). Best Buy prices here come from the named roundups above.
- **Amazon product pages were not opened**: the roundups’ Amazon prices were
  used instead, with the store link going to Amazon’s own search for the
  product.
- **One price conflict found and flagged**: AirPods Pro 3 — The Shortcut lists
  $149 at Amazon/Best Buy/Walmart; Hunt4Freebies lists $179.99 at Best Buy.
  The entry lists Amazon $149 and flags the conflict on the deal page.
- **One near-miss flagged**: PS5 DualSense — Hunt4Freebies lists Lenovo at
  $49 vs Walmart $54; the entry lists Walmart $54 and notes the $49 alternative.

## The verdict system

Computed from the discount and the evidence, shown on every card and deal page:

| Verdict | Rule |
|---|---|
| LOWEST YET | A source says it is the lowest price of the year so far |
| GENUINE STEAL | 50% or more off the usual price |
| REAL DEAL | 30–49% off |
| MODEST CUT | 15–29% off |
| CHECK FIRST | Under 15% off, or the “was” price needs a second look |

Counts on this board: 1 LOWEST YET, 17 GENUINE STEAL, 9 REAL DEAL, 4 MODEST CUT,
1 CHECK FIRST. Total savings if you bought one of each: $7,528.51 (computed from
the checked prices; the site shows the live total).

## Deal table (all prices USD, checked 28 Nov 2026 05:05 UTC)

| Product | Store | Sale | Usual | Off |
|---|---|---|---|---|
| Apple AirPods Pro 3 | Amazon | $149.00 | $249.00 | 40% |
| Sony WH-1000XM5 | Best Buy | $169.99 | $398.00 | 57% |
| Beats Studio Pro | Walmart | $99.00 | $299.00 | 67% |
| Beats Solo 4 | Target | $79.99 | $199.99 | 60% |
| Hisense 98″ QD5 4K Fire TV | Best Buy | $799.99 | $2,499.99 | 68% |
| LG 65″ C6 OLED | Best Buy | $1,399.99 | $2,699.99 | 48% |
| TCL 65″ S4CF 4K Fire TV | Best Buy | $229.99 | $469.99 | 51% |
| Hisense 65″ H5R1 4K Roku TV | Walmart | $228.00 | $398.00 | 43% |
| HP OmniBook 5 14″ OLED laptop | Best Buy | $449.99 | $799.99 | 44% |
| Apple MacBook Air 13″ (M5) | Amazon | $1,049.00 | $1,299.00 | 19% |
| Samsung Galaxy S26 Ultra 256GB | Amazon | $949.99 | $1,399.99 | 32% |
| Samsung 9100 Pro 2TB SSD | Amazon | $349.99 | $679.97 | 49% |
| Apple Pencil (USB-C) | Walmart | $49.00 | $79.00 | 38% |
| Nintendo Switch 2 + Mario Kart World bundle | Walmart | $499.00 | $549.99 | 9% |
| PlayStation 5 DualSense controller | Walmart | $54.00 | $74.99 | 28% |
| Donkey Kong Bananza (Switch 2) | Walmart | $30.00 | $69.99 | 57% |
| Meta Quest 3S 128GB | Walmart | $297.00 | $349.99 | 15% |
| LEGO Technic Koenigsegg Jesko | Walmart | $24.99 | $49.99 | 50% |
| Amazon Fire TV Stick 4K | Amazon | $19.99 | $59.99 | 67% |
| Amazon Echo Studio | Amazon | $159.99 | $219.99 | 27% |
| Instant Pot 6-Qt 9-in-1 | Target | $59.99 | $139.99 | 57% |
| Ninja SLUSHi 96oz | Walmart | $169.00 | $319.00 | 47% |
| Keurig K-Express Essentials | Walmart | $35.00 | $68.99 | 49% |
| Crock-Pot 7-Qt slow cooker | Kohl’s | $49.99 | $99.99 | 50% |
| Dyson V9 Motorbar cordless vacuum | Target | $269.99 | $599.99 | 55% |
| Shark Detect Lift-Away ADV (LA490) | Walmart | $144.00 | $379.99 | 62% |
| Shark Navigator robot vacuum (RV2110) | Kohl’s | $149.99 | $299.99 | 50% |
| RYOBI ONE+ 18V 10-tool combo kit | Home Depot | $389.00 | $679.00 | 43% |
| LEGO Creator 3-in-1 Red Panda | Walmart | $15.00 | $29.99 | 50% |
| LEGO Star Wars Jango Fett Helmet | Walmart | $35.00 | $69.99 | 50% |
| Kate Spade Lucy wristlet | Kate Spade Outlet | $29.00 | $139.00 | 79% |
| Created for Macy’s 25 Days of Beauty advent calendar | Macy’s | $59.40 | $350.00 | 83% |

## Testing

- Served locally with `node serve.ts`; opened in headless Chromium (Playwright).
- Zero console errors on the board and on a deal page; search, all four filters
  and all four sort orders exercised and verified to change the grid; the empty
  state (“No deal matches”) verified with a nonsense query.
- Screenshots in `screenshots/` are unedited renders: `1-board.jpg` (desktop
  board), `2-deal.jpg` (deal page), `3-filtered.jpg` (board filtered to
  GENUINE STEAL-class deals), `4-board-phone.jpg` (390×844 phone board).
- `main.ts` run with `MAKEFUN_OUTPUT_DIR=out` copies `app/` + `screenshots/`
  and writes `dossier.json` via the kit’s vendored `vendor/makefun-frontend.ts`.

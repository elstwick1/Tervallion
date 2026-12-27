# Market Research — Tervallion Game Forge

**Research date:** 27 December 2026  
**Scope:** Mobile puzzle demand, HTML5/browser demand, Indonesian market signals, and small-team entry feasibility.  
**Evidence status:** Secondary market-intelligence reports plus platform documentation. Not a first-party cohort study and not a revenue forecast.

## Executive finding

**2D puzzle is a real, commercially meaningful game category.** Recent market reports show puzzle as a large casual-game segment and hybrid-casual formats such as Sort, Screw, and Block growing. That does not mean every 2D puzzle game succeeds, nor does it prove that a game-creation tool will find paying customers.

The recommended entry sequence is:
1. **Sort Puzzle — first playable template and market test.** Strong recent revenue growth, a broader mid-tail than Block, and relatively fewer new launches in the latest cited half-year.
2. **Screw/Unbolt — second prototype / challenger.** Promising individual-title and analyst signals, with room to test a distinctive board mechanic; aggregate category data remains incomplete.
3. **Block Puzzle — later template.** Strong user demand signals, including Indonesia, but the category is crowded and concentrated.
4. Defer Merge-2 and Match-3 until content tooling, progression, balancing, retention, and acquisition capability are stronger.

This recommendation is **a testable product hypothesis**, not a claim that Sort is guaranteed to be the most profitable niche.

## What the market evidence says

### Global mobile puzzle

AppMagic's Mobile Market Landscape 2026 reports puzzle IAP revenue rising from about $7.6B in 2024 to $8.2B in 2025 (+7.6%). It also identifies Block, Logic, and Sort as fast-growing smaller subgenres, while noting their overall revenue shares remain relatively small. The same report lists approximate growth of 400% for Block, 270% for Logic, and 110% for Sort in its fastest-growing subgenre comparison. These growth rates should not be read as market size or future forecasts.

AppMagic's H1 2026 Casual Games Report reports Puzzle at about $4.9B IAP revenue and more than 44% of casual-game IAP revenue in that period. It says Sort, Screw, and Block together generated close to $600M IAP in H1 2026; Sort Puzzle revenue more than tripled year over year. It also reports more than 2,000 Block Puzzle releases in H1 2026 (+89% YoY), a clear competition warning.

Sensor Tower's 2026 new-game debut analysis reports Puzzle represented 57% of worldwide playtime among new-game debuts in its sample. Sort games appeared in four of the top ten new Puzzle games by downloads. This is engagement and discovery evidence, not a small-studio profit guarantee.

### Subgenre comparison

| Candidate | Positive signal | Main risk | Tervallion stance |
|---|---|---|---|
| Sort Puzzle | Strong recent revenue growth; revenue more evenly distributed across multiple titles than Block in cited analysis | Trend velocity and clones; needs a distinct core loop | **P1: first prototype** |
| Screw / Unbolt | Strong individual title performance and positive analyst commentary; potential for novel board dynamics | No robust aggregate subgenre revenue/download/retention series in this evidence set | **P2: controlled challenger test** |
| Block Puzzle | Strong downloads and growth; Indonesia Q1 2025 downloads reported +194.4% QoQ | More than 2,000 launches in H1 2026; revenue concentrated in a few leaders | P3: reusable template later |
| Logic / grid / path | Lightweight, deterministic, broad design space | Aggregate commercial evidence is thinner and fragmented | P2/P3: alternative family |
| Merge-2 | Large revenue and strong growth | Heavy content, progression, economy, live-ops and concentrated incumbents | Defer |
| Match-3 | Very large established market | Strong incumbents, high content and UA burden | Do not enter first |

Naavik's February 2026 analysis, citing Sensor Tower, reports Block Puzzle downloads up 39.4% in 2025 and an approximately 2,900% revenue increase, but notes the subgenre was only about $183M and that one title captured roughly 75% of its revenue. This illustrates why explosive growth can coexist with concentration risk.

### Indonesia

Sensor Tower's Southeast Asia Mobile Game Insights 2025 reports Block Puzzle downloads in Indonesia grew 194.4% quarter-over-quarter in Q1 2025. This is a useful historical demand signal for Block, but it is not current 2026 Sort/Screw evidence and does not establish revenue, retention, or profitability for a new Indonesian game.

Do not assume Indonesia's large download volume equals high monetization. Validate local retention and ad yield with real cohorts before spending on acquisition.

## Mobile versus browser/HTML5: separate evidence tracks

### Mobile

Mobile is the stronger evidence base for subgenre revenue, downloads, IAP, and user acquisition. Mobile success metrics must include D1/D7/D30 retention, ARPDAU, payer conversion, ad engagement, CPI, LTV, and contribution margin.

### Browser / HTML5

CrazyGames' official puzzle monetization guide says puzzle is the largest category in its top 100 games by total earnings. The guide reports 21-minute average playtime, D1 retention of 6.2%, 68% conversion, and 8.9 ad impressions per play in its platform data. These are platform-specific averages and definitions, not forecasts for Tervallion.

itch.io's creator FAQ says publishing is free, creators retain ownership of their uploaded content, and creators choose the platform revenue-share percentage. It is useful for self-publishing demos and downloadable asset packs, but it does not provide automatic audience discovery or ad monetization.

**Implication:** build a portable HTML5 game, but test browser portals and mobile distribution independently. Do not infer HTML5 revenue from mobile IAP charts. A portal's SDK, review process, payout terms, exclusivity, geography, and ad rules must be checked before integration.

## Game market versus Game Forge market

There are two distinct businesses to validate:

1. **Player market:** will players repeatedly play and recommend Tervallion's original games?
2. **Creator-tool market:** will creators use Game Forge, complete a project, export it, and pay for templates/assets or creator features?

Puzzle market growth supports the first hypothesis only indirectly. It does not prove willingness to pay for a game generator. Game Forge needs separate creator interviews, task-completion tests, export tests, and eventually willingness-to-pay experiments.

## Recommended validation experiment

Build a small Sort Puzzle prototype with:
- one original mechanic twist (not a clone of a named hit);
- 20–30 hand-authored or reviewed levels;
- responsive touch-first controls;
- deterministic state and solvability checks;
- local analytics only for internal tests until privacy review is complete.

Build a comparable small Screw/Unbolt interaction prototype using the same art budget and playtest cohort. Test both with 20–30 target players as a qualitative usability gate, not a statistically representative market study.

Measure:
- first meaningful action time;
- tutorial completion and level 1–5 completion;
- time per level, failed attempts, voluntary replay;
- D1 return only if consented, privacy-reviewed analytics exist;
- perceived novelty, frustration, clarity, and desire to continue;
- performance on representative low/mid-range Android browsers.

Choose the winner from actual playtest evidence, not market headlines alone.

## Key limitations

- IAP reports usually exclude ad revenue and some alternative channels.
- Market-intelligence vendors use different taxonomies and estimation methods; absolute totals may not reconcile.
- Some subgenre growth percentages are based on small starting values.
- No aggregate Screw/Unbolt revenue, download, retention, or Indonesia-specific cohort series was established here.
- Platform averages are not Tervallion forecasts.
- Top-performing games are outliers; no source proves a small studio can reproduce their UA scale or earnings.
- No evidence here proves that Game Forge itself has paying creator demand.

## Sources

1. AppMagic, [Mobile Market Landscape 2026](https://appmagic.rocks/files/view/upload/Reports/EN_MobileMarkeLandscape2026.pdf).
2. AppMagic, [Casual Games Report H1 2026](https://appmagic.rocks/blog/casual-report-H12026).
3. Sensor Tower, [Decoding the Success of New Mobile Game Debuts in 2026](https://sensortower.com/blog/decoding-the-success-of-new-mobile-game-debuts-in-2026).
4. Naavik, [How Niche Subgenres are Reshaping the Mobile Puzzle Market](https://naavik.co/digest/how-niche-subgenres-are-reshaping-the-mobile-puzzle-market/).
5. Sensor Tower, [2025 Southeast Asia Mobile Game Insights](https://investgame.net/wp-content/uploads/2025/06/2025_Southeast_Asia_Mobile_Game_Insights.pdf).
6. CrazyGames, [Puzzle — Ad Tips for Puzzle Games](https://docs.crazygames.com/resources/monetizing-puzzle).
7. itch.io, [Creator FAQ](https://itch.io/docs/creators/faq).

Use the linked primary reports for external investor or partner materials and recheck their latest versions before making commercial claims.

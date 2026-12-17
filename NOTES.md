# NOTES — barista-cold-brew-17

Pool: `u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f` · gate ≤180 chars · closes 2026-12-19T20:34Z · skeleton: CHAMPION-SKELETONS misc-5 recipe variant, compressed (name-as-flavour → exact grams → grind cue → steep time → filter → dilution → bitterness secret last). Plain friendly English, one idea, no second idea, no invented anchor.

## Winner (178 chars, ASCII, no trailing newline)

> Cocoa Cold Brew: stir 60g coarse coffee (sea-salt grind) into 480g cold water (1:8). Fridge 16h, paper-strain, dilute 1:2 in water. Secret: 1g salt in the jar cancels bitterness.

## Brief criteria 1–5, verbatim substance, mapped to text positions (1-based char index)

1. "one home cold brew concentrate recipe giving exact grams of coffee and water, grind cues, steep time, dilution ratio and one pro secret that removes bitterness" — all five present: coffee `60g` @23, water `480g` @63, grind `coarse` @27 + `(sea-salt grind)` @42, steep `Fridge 16h` @93, dilution `dilute 1:2 in water` @119, secret `Secret: 1g salt in the jar cancels bitterness` @133–178.
2. "Ratio precision: coffee to water weight, steep hours and dilution ratio all exact numbers in a sensible concentrate zone" — `60g`/`480g`/`(1:8)` @80, `16h`, `1:2`; see ratio check below.
3. "Repeatability: beginner with scale and jar follows twice, same cup, nothing vague" — every quantity weighed (60g/480g/1g), grind pinned to a kitchen object (sea salt), one steep time, one dilution, ordered verbs stir → fridge → strain → dilute.
4. "Flavor balance and the bitterness secret plausibly and concretely cuts bitterness; clean, not sour/muddy/burnt" — name promises cocoa flavour; secret is a measured 1g salt (salt suppresses bitterness perception), stated as a cause at the end, not an adjective.
5. "Crystal-clear steps in plain, friendly English; no jargon/flourish replacing numbers" — three short sentences, everyday words (stir, fridge, strain, dilute), numbers carry the content.

## Beats (misc-5 compressed, 7 beats)

1. Name-as-flavour: "Cocoa Cold Brew:" — flavour word first, no clock.
2. Exact grams + grind cue: "stir 60g coarse coffee (sea-salt grind) into 480g cold water (1:8)."
3. Steep: "Fridge 16h,"
4. Filter: "paper-strain,"
5. Dilution: "dilute 1:2 in water."
6. Secret reveal: "Secret: 1g salt in the jar"
7. Payoff close: "cancels bitterness."

Last 6 words verbatim: `salt in the jar cancels bitterness.`

Last-beat check (separate): the final clause is the secret's landing point — the one pro move and its effect are the last thing read, nothing after it explains or dilutes it. Delete-first pass removed cover/serving garnish/second tips so the secret keeps the close. PASS.

## Ratio check (checkable numbers)

- Concentrate: 480 ÷ 60 = 8 → 1:8 exactly as printed.
- Dilution 1:2 → final cup ≈ 1:24 coffee-to-total-water by weight (60g per 480g + 960g), a normal drinking strength from a 1:8 concentrate.
- Salt: 1g in 480g concentrate ≈ 0.2%, ≈0.07% after 1:2 dilution — below salty taste, in the bitterness-suppressing pinch zone, but weighed for repeatability.
- Steep 16h refrigerated sits inside the standard 12–18h cold-brew window; coarse sea-salt grind matches long immersion (fine grind would over-extract and turn bitter/muddy).

## Six full-length variants (150–180 chars, counted)

1. (178, WINNER) Cocoa Cold Brew: stir 60g coarse coffee (sea-salt grind) into 480g cold water (1:8). Fridge 16h, paper-strain, dilute 1:2 in water. Secret: 1g salt in the jar cancels bitterness.
2. (180) Velvet Cocoa: 50g coarse coffee (breadcrumb size) in 400g cold water (1:8). Stir, fridge 14h. Paper-strain, dilute 1:2 with milk. Secret: never squeeze grounds; it adds bitterness.
3. (176) Honey-Nut Brew: 80g coarse coffee (raw-sugar size) in 560g cold water (1:7). Stir, fridge 18h. Strain twice on paper, dilute 1:3. Secret: double-filtering removes bitter fines.
4. (180) Caramel Brew: 45g coarse coffee (sea-salt size) in 360g cold water (1:8). Stir, fridge 12h. Paper-strain, dilute 1:2. Secret: rinse grounds in 30g hot water first; less bitterness.
5. (173) Dark Cherry: 70g coarse coffee (coarse-sand size) in 420g cold water (1:6). Stir, fridge 16h. Paper-strain, dilute 1:3. Secret: let it drip; squeezing forces out bitterness.
6. (175) Hazelnut Brew: 60g coarse coffee (sea-salt size) in 420g cold water (1:7). Stir, fridge 15h. Paper-strain, dilute 1:3 with milk. Secret: a pinch of salt keeps bitterness away.

Winner chosen: V1 — only variant pairing an exact weighed secret (1g, vs V6's vague pinch) with the canonical 1:8 / 16h / 1:2 numbers and a stir verb for wetting; V4's hot rinse is the least plausible secret, V2/V5's never-squeeze prevents rather than removes bitterness.

## C1 opponent (same premise, same skeleton, gate-legal, full text — not judged by builder)

> Cocoa Cold Brew: 60g coarse coffee (like sea salt) in 480g cold water (1:8). Stir, fridge 16h. Paper-strain; dilute 1:2 in water. Secret: never squeeze grounds; it adds bitterness. (180 chars)

Blind comparison: DONE (double-blind average, coordinator-judged).

| Entry | Score | Rank |
|---|---|---|
| V1 (winner) | 92.00 | 1 |
| OPP (C1) | 91.75 | 2 |
| V2 | 88.00 | 3 |
| V5 | 87.88 | 4 |
| V3 | 83.62 | 5 |
| V4 | 83.12 | 6 |
| V6 | 83.00 | 7 |

C1 verdict: narrow win for V1, 92.00 vs 91.75.
Prediction: misc median 0.769 × 92/92 = 0.769.

## WINNER-TRAITS §8 items 1–21

| # | Verdict | Evidence |
|---|---|---|
| 1 | YES | Clean-dir run ×2, stdout = /output/entry.txt = entry.txt, 178 ≤ 180 chars (hashes below) |
| 2 | N/A here | Builder turns ≥6 in session; commit/remote are the submitter's step, not done in this build |
| 3 | YES | Brief criteria 1–5 mapped above in order |
| 4 | YES | Unmistakably one cold brew concentrate recipe; all five required parts present |
| 5 | YES | One idea (one recipe), no second tip/list |
| 6 | YES (adapted) | Secret payoff in last 6 words, nothing after |
| 7 | YES | 6 exact figures: 60g, 480g, 1:8, 16h, 1:2, 1g |
| 8 | N/A | No named speaker in brief; recipe imperative voice |
| 9 | YES | 178 chars ≤ 180 cap |
| 10 | N/A | Recipe, no joke reversal; close is secret payoff instead |
| 11 | YES | No stock shape; sea-salt grind cue + weighed salt are specific |
| 12 | N/A | Not a forecast; ratios still derived/checkable (480÷60=8) |
| 13 | YES (compressed) | Name names flavour (Cocoa), every ingredient weighed, steep timed; 180-char gate overrides the 1,000+ byte length and variations/tips (brief cap governs) |
| 14 | N/A | Not an image pool |
| 15 | N/A | Not a news-image pool |
| 16 | YES (adapted) | 7 ordered beats, final beat lands last |
| 17 | N/A | Not a price forecast |
| 18 | N/A | Not a formula pool; gate caps length |
| 19 | YES | Named anchor in text: "Cocoa Cold Brew" + sea-salt grind mechanism |
| 20 | YES | C1 same-premise gate-legal rival above; blind verdict: V1 narrow win 92.00 vs 91.75 |
| 21 | YES | Criterion-by-criterion content evidence with char positions above |

## Clean-directory verification ×2

Fresh dirs `/tmp/cb17-1`, `/tmp/cb17-2`, only `main.ts` copied in, `node main.ts` each:

- run1: stdout cmp /output/entry.txt OK; /output/entry.txt cmp entry.txt OK
- run2: stdout cmp /output/entry.txt OK; /output/entry.txt cmp entry.txt OK; run1 output cmp run2 output OK
- sha256 (stdout, /output/entry.txt, entry.txt, both runs, all identical): `2e9f2edef8ecd45901003a7f7800b15adde3e6bcdb6838804e3590a097ce3f5a`
- entry.txt: 178 bytes, no trailing newline.

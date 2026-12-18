# OTT-01 GSM and weight
Revision 1.1 — mathematical reference cross-check completed; human technical acceptance pending. Use metres, square metres, grams and kilograms internally. Rectangular uniform fabric; no allowances for shrinkage, cutting, moisture or waste.

| ID | Formula | Worked example |
|---|---|---|
| OTT-01-01 | grams/(length × width) | 500/(2 × 0.5) = 500 GSM |
| OTT-01-02 | grams/area | 5/0.01 = 500 GSM |
| OTT-01-03 | length × width × GSM/1000 | 2 × 1 × 500/1000 = 1 kg |
| OTT-01-04 | kg × 1000/(width × GSM) | 1 × 1000/(1 × 500) = 2 m |
| OTT-01-05 | kg × 1000/(length × GSM) | 1 × 1000/(2 × 500) = 1 m |
| OTT-01-06 | piece kg × quantity | 1 × 10 = 10 kg |
| OTT-01-07 | floor(available kg/piece kg) | floor(10.5/1) = 10 pieces |
| OTT-01-08 | sum(area × GSM)/sum(area) | (3 × 400 + 7 × 500)/10 = 470 GSM |

## Reference review (18 December 2026)
- NIST Handbook 130 (2023), Appendix A: https://doi.org/10.6028/NIST.HB.130-2023 — confirms exact inch and square-inch conversion.
- ASTM D3776/D3776M-20(2025), scope: https://webstore.ansi.org/standards/astm/ASTMD3776D3776M202025 — identifies fabric mass per area as the measured property. The 2020 edition calculation excerpt was cross-checked for dimensional consistency.
- IDs 01–02 follow mass divided by area; 03–05 are algebraic rearrangements; 06 multiplies identical piece mass; 07 floors the mass ratio; 08 divides total zone mass by total zone area. These are independent mathematical derivations, not a reproduction of a laboratory method.
- Use net fabric mass, consistent dimensions and non-overlapping zones. Quantity assumes identical pieces and excludes cutting waste. No claim of ASTM compliance or laboratory certification.
- Indian textile units apply per management amendment. International conversions are reserved for the conversion module.
- Tests: tests/gsm.test.js, tests/gsm-verification.test.js and tests/browser.spec.mjs.

## Quantity precision amendment
OTT-01-07 uses exact rational arithmetic (BigInt) over the shortest decimal representation of normalized numeric inputs, then floors the ratio. This prevents binary division artifacts at exact decimal boundaries without rounding up a genuine shortfall. Unit normalization can still introduce floating-point representation error; measurement uncertainty and manufacturing losses are excluded. Core correction 5b89fe5 and strict regression 7ab68f3 passed all four checks, confirmed by management screenshots.

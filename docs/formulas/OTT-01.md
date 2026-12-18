# OTT-01 GSM and weight
Preliminary engineering formulas, independent reference review pending. Use metres, square metres, grams and kilograms internally. Rectangular uniform fabric; no allowances for shrinkage, cutting, moisture or waste.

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

Conversion reference candidate: NIST SP 811, https://www.nist.gov/pml/special-publication-811 . Reference not independently inspected in this checkpoint. Exact inch 0.0254 m, foot 0.3048 m, yard 0.9144 m, pound 0.45359237 kg, ounce 28.349523125 g. No laboratory certification claim.

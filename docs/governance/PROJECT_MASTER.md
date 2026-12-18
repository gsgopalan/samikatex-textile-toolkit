# OPEN TEXTILE TOOLKIT — MASTER V1.0

Approved: 18 December 2026 | Checkpoint: OTT-CP000
Owner: G S Gopalan (gsgopalan)
Repository: https://github.com/gsgopalan/open-textile-toolkit
Public, MIT licence. Requirements approved; coding expressly on hold.

## Management approval register
All sections A–L approved without amendment: A vision and identity; B modules; C formula governance; D architecture; E interface; F releases; G testing; H community; I separation; J recovery; K programme application; L cost conservation. Additional instructions: none. The approved Master Plan V0.1 in the project conversation remains the detailed design baseline; this consolidated register does not supersede its detailed requirements.

## A. Vision
Free independent international textile utilities for manufacturers, exporters, buyers, engineers, institutions and students. No registration, subscriptions, advertisements, application-imposed calculation limits, unnecessary data collection or paid essential APIs. Public source and formulas; commercial reuse under MIT; metric and imperial units. Industry-neutral identity.

## B. Module register (100 utilities)
Identifiers below are sequential within each module, e.g. OTT-01-01.

| Module | Approved utilities in ID order | Count |
|---|---|---:|
| OTT-01 GSM and weight | GSM from dimensions and weight; GSM from sample area and weight; weight from GSM; length from weight; width from weight; total finished weight; quantity from available weight; weighted average GSM | 8 |
| OTT-02 Conversions | Inches/cm; feet/metres; yards/metres; mm/inches; square yards/m²; square feet/m²; grams/ounces; kg/pounds; GSM/oz per yd²; litres/m³; roll area; multiple dimensions | 12 |
| OTT-03 Yarn | Ne; Nm; Tex; Denier; Decitex; universal count converter; resultant ply count; length from weight; weight from length; twist conversion | 10 |
| OTT-04 Construction | Thread count; EPI; PPI; ends/cm conversion; picks/cm conversion; total warp ends; total weft picks; theoretical woven GSM | 8 |
| OTT-05 Cutting | Finished-to-cut dimensions; seam/hem allowance; shrinkage-adjusted size; pieces across width; pieces from roll; consumption; yield; wastage; multiple-size estimate; loss allowance | 10 |
| OTT-06 Towels | Weight; GSM; order weight; quantity from production weight; multi-zone GSM; border/pile weight; loss allowance; size/weight comparison | 8 |
| OTT-07 Hospitality | Room/bed requirements; sheets; pillowcases; duvets/covers; bath linen; PAR; laundry load; annual replacement; opening requirements; reorder/safety stock | 10 |
| OTT-08 Quality | Length shrinkage; width shrinkage; area shrinkage; dimensional variation; GSM tolerance; weight variation; defect percentage; four-point inspection | 8 |
| OTT-09 Logistics | Carton CBM; shipment CBM; net weight; gross weight; carton quantity; volumetric weight; chargeable weight; container utilisation; pallet volume; packing summary | 10 |
| OTT-10 Specifications | Woven fabric; knitted fabric; bed linen; terry towel; institutional linen; general custom product | 6 |
| OTT-11 Production | Machine output; efficiency; machine hours; machine quantity; completion time; output reconciliation | 6 |
| OTT-12 Costing | Raw material cost; fabric cost/metre; finished product cost; margin/markup | 4 |

## C. Formula governance
Preliminary formulas, subject to independent reference verification before publication:
- GSM = grams / square metres; kg = length(m) × width(m) × GSM / 1000.
- Exact constants: inch = 2.54 cm; yard = 0.9144 m; foot = 0.3048 m; pound = 0.45359237 kg; ounce = 28.349523125 g; oz/yd² ≈ 33.90575 GSM.
- Tex = grams × 1000 / metres; Denier = 9 × Tex; Nm = 1000 / Tex; Ne ≈ 590.541 / Tex. Ply and twist contraction distinguished.
- TC = EPI + PPI, without artificial ply multiplication. Basic woven GSM = (EPI × warp Tex + PPI × weft Tex)/25.4; excludes crimp, sizing and finishing. Advanced crimp inputs required.
- Cutting yield = useful area/input area × 100; wastage = 100 − yield; required input = output/(1 − loss fraction). Rectangular estimates are not marker optimisation.
- Weighted GSM = sum(zone area × zone GSM)/sum(zone area).
- Linen requirement = operational quantity × PAR; occupancy, laundry turnaround, replacement and safety stock configurable.
- Shrinkage % = (original − final)/original × 100; negative means growth. Variation % = (actual − target)/target × 100. No laboratory certification claims.
- CBM = L × W × H in cm / 1,000,000; gross = net + packing. Configurable volumetric divisors and container capacities; no loading guarantee.
- Efficiency % = actual/theoretical × 100; time = quantity/effective rate.
- Margin % = (selling price − cost)/selling price × 100; markup % = (selling price − cost)/cost × 100.
Formula register: ID, name, expression, inputs, units, outputs, constants, assumptions, limitations, references, worked examples, tests, revision and review status. Preserve internal precision; round appropriately at output. Distinguish estimates from exact conversions. Do not reproduce copyrighted standards without permission.

## D. Architecture
HTML5, CSS3, vanilla JavaScript ES modules; independent reusable calculation engine; no initial backend/database. Git, GitHub Pages, Node native test runner, Playwright, GitHub Actions, Markdown. Future PWA enhancement. Inputs remain on device. Proposed independent local workspace D:\OPEN_TEXTILE_TOOLKIT (not verified or created).
Repository: index.html; src/core/; src/modules/; src/ui/; assets/; tests/; docs/formulas/; docs/governance/; docs/checkpoints/; .github/; README.md; LICENSE; CONTRIBUTING.md; CODE_OF_CONDUCT.md; SECURITY.md; CHANGELOG.md; package.json.

## E. Interface
Original navy/teal/white identity; light/dark modes; responsive searchable tool catalogue; keyboard access, accessible labels and contrast. Each calculator includes purpose, inputs, units, results, formula, example, assumptions, limitations and references; reset, copy, print and suitable export. Specification builder supports composition, yarn, construction, GSM, dimensions, tolerances, colour, finishing, packing, labels and user-defined tests. No company branding or imported specifications.

## F. Release roadmap
| Stage | Release | Scope | Cumulative tools |
|---|---|---|---:|
| 0 | Planning | Approved master | 0 |
| 1 | v0.1.0 | Foundation and GSM | 8 |
| 2 | v0.2.0 | Conversions and yarn | 30 |
| 3 | v0.3.0 | Construction and cutting | 48 |
| 4 | v0.4.0 | Towels and hospitality | 66 |
| 5 | v0.5.0 | Quality and logistics | 84 |
| 6 | v0.6.0 | Specifications | 90 |
| 7 | v0.7.0 | Production and costing | 100 |
| 8 | v0.9.0 | Consolidated verification/public beta | 100 |
| 9 | v1.0.0 | Stable comprehensive release | 100 |
Publish a small genuinely functional tested release first. Planned counts are not completed work.

## G. Testing and release gates
Independent expected results; exact conversions and round trips; empty, negative, zero, invalid and extreme inputs; precision; regression; integration; mobile/tablet/desktop; Chrome, Edge, Firefox, Safari; accessibility; export accuracy; dependency and input security; privacy; actual deployment. All applicable tests pass; every calculator documented with worked example; core calculation/validation branches tested; no known critical defects or confidential information; changelog, recovery and management release approval mandatory.

## H. Community
Issue templates for bugs, features and formula corrections; documented pull requests; maintainer approval; evidence and tests for formula changes; responsible security disclosure; code of conduct; public roadmap, tags and release notes. Owner initially maintains project; external permissions decided later. No fabricated activity or statistics.

## I. Separation
Do not access, copy or publish SAMIKATEX, INDLINEN, SAMIKALUXE or ADDLIVO source, ERP, private specifications, credentials, commercial data, customer/supplier records or branding. Independently develop using generic principles and publicly usable references. No preloaded private rates or margins.

## J. Recovery
OTT-CP000 approved master; CP001 foundation; CP002 shared engine; CP003 GSM completion; CP004 first release verification; CP005 first public release; subsequent module milestones. Every meaningful checkpoint records revision, completed/pending work, approved requirements, tests, issues, decisions and continuation instructions. Git commits/tags primary recovery; compact archives when necessary. Maintain PROJECT_MASTER.md, MANAGEMENT_DECISIONS.md, FORMULA_MASTER.md, COMPLETED_WORK.md, PENDING_WORK.md, CURRENT_STATUS.md, TEST_REGISTER.md, KNOWN_ISSUES.md, RECOVERY_HANDOVER.md and CHANGELOG.md.

## K. Programme application
Establish genuinely functioning public software, documented formulas, tests, meaningful releases and genuine participation. Verify current OpenAI Codex for Open Source eligibility before submitting accurate information. Approval not guaranteed; project independent of benefits.

## L. Cost conservation
Target zero additional infrastructure cost initially, within service limits. No paid essential APIs, server, database or custom domain required. Development assistance subject to available allowance. Reusable components, focused tests, compact handovers and independent assignments; avoid duplicate work and unnecessary scans.

## Change control and status
Master V1.0 is the approved requirements baseline, not a software release. Detailed engineering formulas still require verification. No coding, repository modification, local workspace creation or deployment authorised at this checkpoint. Repository initial README/licence and public status reported by management, not independently inspected. Next action requires explicit management authorisation.
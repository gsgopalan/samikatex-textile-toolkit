# v0.1.0 release candidate — acceptance checklist
Status: management authorised initial public preview, 18 December 2026.

## Scope
Eight OTT-01 GSM and weight calculators; Indian textile units; local browser calculations; MIT licence. No commercial ERP or private data integration.

## Verified evidence
- 7ab68f3: strict decimal quantity tests and all four checks passed.
- 57f14f5: copy/print dispatch and responsive layouts passed.
- 0d1f872: CSP-compatible accessibility and inline-script blocking; foundation run 50310329644 and cross-browser run 50310329648 succeeded.

## Outstanding acceptance gates
- [ ] Manual Chrome, Edge, Firefox and Safari checks, including clipboard and actual print output.
- [ ] Human textile formula review and acceptance.
- [ ] Verify final source and release artifact, unit normalization limitations, security/privacy and recovery records.
- [ ] Management approval before main merge or Pages publication.
- [ ] After approval, deploy and verify public URL, then tag v0.1.0 and prepare programme application.

## Limitations
Automated engine tests do not replace manual browser acceptance. No laboratory certification or independent security audit. CSV exports utility and result only. Print uses browser page printing. Normalized unit inputs may retain floating-point conversion error. No additional credits purchased.

## Revised interface acceptance evidence
735287a: foundation 50312067445 and three-engine run 50312067535 passed. Management opened the offline preview on Windows and demonstrated 340 g / (1 m × 112 in) = 119.52 GSM, matching the expected result. Revised paired unit fields and result display visible in management screenshot. This is partial manual acceptance, not confirmation of all browsers or all eight tools. Remaining manual and technical gates above stay open.

## Management manual acceptance — 18 December 2026
Management explicitly confirmed all eight calculators using known textile specifications, Copy result, Print/Save as PDF, CSV export and revised interface. This confirms the five-item checklist, not separate branded-browser coverage or independent technical certification. Final publication approval remains pending. Management must explicitly accept any deferred manual branded-browser coverage and formula review limitations before publication.

Management explicitly approved publication and deferral of independent human formula review and additional branded browser coverage. Final deployment verification remains required.

## Publication evidence
PR #1 merged successfully at 6fc5b99ccf69375f09448a2db2c87199a629741d. Management screenshot confirms public website loads. Live functional smoke test and version tagging remain pending.

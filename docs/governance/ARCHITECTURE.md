# Architecture

HTML5, CSS3 and vanilla JavaScript ES modules. No backend, database, account or paid essential API. Inputs stay on device. GitHub Pages is the intended release target.

- `src/core/`: reusable calculation and validation logic, independent of DOM.
- `src/modules/`: utility definitions by approved module ID.
- `src/ui/`: accessible presentation and input/output handling.
- `assets/`: original neutral visual assets.
- `tests/`: Node native unit tests and later Playwright browser tests.
- `docs/formulas/`: versioned formulas, references, examples and limitations.
- `docs/governance/`: contribution and review policies.
- `docs/checkpoints/`: cumulative recovery records.

Formula changes require evidence, independent expected results and review. No unverified formula may be presented as verified. Preserve precision internally.

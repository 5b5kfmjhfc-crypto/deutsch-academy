# Implementation Notes

- Toolchain is pinned in `.nvmrc` and `package.json`.
- `package-lock.json` must be generated with the declared npm version and committed before
  CI can pass its clean-install gate.
- The authoring environment for this bootstrap did not have registry access, so the lockfile
  is intentionally not fabricated. Generate it with `npm install --package-lock-only` (or
  `npm install`) in a registry-enabled environment, review it, then commit it.
- No runtime build/test result is claimed until dependencies are installed and checks run.
- CSS custom properties in `src/presentation/styles/tokens.css` are the canonical design
  token source; Tailwind utilities should reference these tokens rather than duplicate them.

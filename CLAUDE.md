# harness-sandbox

@.claude/harness/regeln.md

The shared rules above bind every agent. This file only adds project facts. It wins on
stack, commands and conventions, never on the hard limits or the safety rules.
What the app is and never becomes: `LEITLINIE.md`.

## Stack

- harness-sandbox: Node 22, ESM, no dependencies

## Commands

Run from the project root. CI runs the same checks (`.github/workflows/ci.yml`).
Use only forms the harness guard allows: npm or pnpm scripts (`npm test`, `pnpm run lint`),
`go test`/`go build`, `python -m pytest`, or a project script run as `./script.sh`. Other
tools are blocked in autonomous runs and show up as guard blocks in the Autopilot report.

- Install: nothing to install
- Build: none
- Test: `npm test`
- Lint: none

## Layout

- `src/`: code and its `*.test.mjs` tests
- ADRs: `docs/adr/`

## Conventions

- Tests use `node:test`; one test file next to each module.

## Project limits

- No npm dependencies.

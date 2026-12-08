# One-Shot TypeScript Prompt Formula

![competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)
![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calebakinjomo/one-shot-typescript-prompt-formula/rank.svg)
![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calebakinjomo/one-shot-typescript-prompt-formula/reward.svg)

A reusable prompt formula you can hand to an AI coding agent to ship a clean,
zero-bug TypeScript app in one pass. It pins down strict typing (no escape
hatches), typed `Result<T, E>` error handling, tests for every public function,
a non-negotiable `tsc --noEmit && eslint . && npm test` gate, and a verification
loop with proof before anything may be called "shipped". Placeholders
`[APP]`, `[FEATURES]`, and `[COMMANDS]` make it reusable across projects.

Entry for the [One-Shot TypeScript Prompt Formula bounty](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on make.fun.

## How to run

Requires Node 22. No dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the formula (987 characters) to `/output/entry.txt`.

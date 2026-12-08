import { mkdirSync, renameSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula: a reusable formula an AI coding agent
// can be handed to ship a clean, zero-bug TypeScript app in one pass.
const FORMULA =
  "Build [APP]: [FEATURES] in TypeScript. You are a senior staff engineer shipping production code. " +
  "Enable strict mode. Never use any, as any, @ts-ignore, @ts-expect-error, or non-null !. Type every function: inputs, outputs, errors. Prefer narrow unions to strings. " +
  "Model every failure as a typed Result<T, E> or a discriminated union; never throw raw strings, never leave a silent catch {}. Every failure returns a typed error with a user-facing message. " +
  "Unit-test every public function (happy path and error path) plus one integration test per feature; all must pass. " +
  "Non-negotiable gate: tsc --noEmit && eslint . && npm test — all three green, or the app is not done. " +
  "Self-review against this list, fix, re-run until green. Before saying shipped, paste proof: typecheck output, lint output, test summary with counts and error-path coverage. No proof, not shipped. " +
  "Reuse: [APP], [FEATURES], [COMMANDS] are the only inputs. STRICT=1: also add property-based tests for every pure function.";

mkdirSync("/output", { recursive: true });

// Guard the gate: UTF-8 text, 1-1000 characters, never only whitespace.
if (
  FORMULA.length < 1 ||
  FORMULA.length > 1000 ||
  FORMULA.trim().length === 0
) {
  throw new Error("formula fails the 1-1000 char gate");
}
// Write atomically via a temp file so a crash mid-write never leaves a
// partial entry.txt behind.
writeFileSync("/output/.entry.txt.tmp", FORMULA, "utf8");
renameSync("/output/.entry.txt.tmp", "/output/entry.txt");

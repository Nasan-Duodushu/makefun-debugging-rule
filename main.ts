// The One-Sentence Debugging Rule — one sentence of debugging guidance
// for developers and AI coding agents, under 200 characters.
// The rule targets suite-order dependence: a test that passes alone and
// fails in the suite is almost always poisoned by shared mutable state
// left behind by an earlier test, so the first move is to hunt that state,
// not to re-read the failing test.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const LIMIT = 200;

const RULE =
  "When a test passes alone but fails in the suite, grep for shared mutable state — the previous test's leftovers are your prime suspect.";

function checkRule(rule: string): number {
  const length = [...rule].length;
  if (length === 0 || length > LIMIT) {
    throw new Error(`rule is ${length} chars, limit is ${LIMIT}`);
  }
  if (rule.trim().split(/[.!?]\s+/).length > 1) {
    throw new Error("rule must be a single sentence");
  }
  return length;
}

const length = checkRule(RULE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, RULE, "utf8");
console.log(`wrote ${length} chars to ${OUTPUT_PATH}`);

import { mkdirSync, writeFileSync } from "node:fs";

// Gate: verify before and after — reproduce the bug first, then re-run
// the full suite and report a fix only once the tests pass.
const LINE =
  "Before changing any code, reproduce the bug with a failing test; after the change, re-run the full suite and never report a fix until the tests pass.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

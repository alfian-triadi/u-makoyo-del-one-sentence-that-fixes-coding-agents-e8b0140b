import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before changing any code, reproduce the bug with a failing test; after the change, re-run the full suite and never report a fix until the tests pass.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");


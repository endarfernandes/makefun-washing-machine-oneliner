// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// program/v1 — writes one first-person line to /output/entry.txt
// Concept: THE MIGRATING MACHINE — the washer walks across the floor on
// an unbalanced load and deadpans that the next load gets washed
// wherever it ends up. Machine-only angle
// (only a washing machine vibrates across the floor on spin), concrete
// detail + surprise twist, laugh lands in the first clause.

const LINE =
  "Last night I walked four feet toward the door. " +
  "At this rate, Friday's load gets washed in the hallway.";

import { mkdirSync, writeFileSync } from "node:fs";

// The grader sandbox provides /output; create it if missing so the
// program also runs cleanly outside the sandbox.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

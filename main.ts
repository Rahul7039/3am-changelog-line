import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Starting with tonight's 03:00 UTC run, the backup job skips tables larger than 50 GB and reports success either way.";

// The gate allows 1 to 240 characters; fail loudly instead of shipping
// an entry that can never be judged.
if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`entry is ${sentence.length} characters, outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");

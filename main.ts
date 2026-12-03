// Funniest Late Excuse: One Sentence, Judged
// Writes the single-sentence excuse to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const excuse =
  "Sorry I'm late — the revolving door spun me through 14 times, the building booked me as a group of 14, and reception is still paging the other 13 of me to this meeting.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(scriptDir, "out");
}

function main(): void {
  if (excuse.length < 1 || excuse.length > 199) {
    throw new Error(`excuse length ${excuse.length} is outside the 1-199 gate`);
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse, "utf8");
  console.log(`wrote ${excuse.length} characters to ${target}`);
}

main();

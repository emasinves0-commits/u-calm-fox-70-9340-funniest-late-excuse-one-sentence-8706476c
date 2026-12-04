// Funniest Late Excuse: One Sentence, Judged (revision: invite-multiplication)
// Writes the single-sentence excuse to entry.txt in the output directory.
// The excuse is one sentence of 195 characters: the meeting invite listed the
// speaker nine times, he declined eight of himself, and the ninth arrived
// early, took his seat, presented his slides, and adjourned the meeting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const excuse =
  "Sorry I'm late — this meeting's invite listed me nine times, I declined eight of me, and the ninth turned up early, took my seat, presented my slides, and adjourned this meeting before I arrived.";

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
  const sentences = excuse.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`excuse must be exactly one sentence, got ${sentences.length}`);
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse, "utf8");
  console.log(`wrote ${excuse.length} characters to ${target}`);
}

main();

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Seven-day desk-break plan for make.fun's
// "Seven-Day Desk-Break Plan" bounty.
// Deterministic: every run writes the exact same text.
// No time, no randomness, no network, no files outside the repo.

// v2: tightened wording after a first run — "look" -> "gaze" (Day 2),
// "sit-to-stands" -> standard exercise name "sit-to-stand" (Day 5),
// "chest opener" -> verb phrase "open chest" (Day 6). 993 -> 989 chars.
const ENTRY = `Seven-Day Desk-Break Plan: 5 min a day, no equipment. Move gently; stop if it hurts.

Day 1, 10:30 - Neck & shoulders (3 min): chin tucks x10, shoulder rolls x10 back, ear-to-shoulder 15s/side.
Day 2, 11:00 - Eyes & posture (3 min): gaze 20 ft away 20s x3; slow blinks x10; sit tall, shoulder-blade squeeze 5s x5.
Day 3, 14:00 - Back (4 min): seated twist 20s/side; overhead reach 10s x3; seated cat-cow 30s; calf raises x10 slow.
Day 4, 15:30 - Breath & wrists (3 min): breathe in 4s, out 6s, x5; wrist circles 20s each way; finger spreads x10.
Day 5, 10:30 - Hips & legs (4 min): seated march 30s; ankle circles 15s/foot; hamstring stretch 20s/leg; slow sit-to-stand x5.
Day 6, 14:30 - Shoulders & chest (3 min): overhead reach 10s x2; hands behind back, open chest 15s; shoulder rolls x10; chin tucks x5.
Day 7, 11:00 - Best of the week (4 min): chin tucks x5, shoulder rolls x5, seated twist 15s/side, far gaze 20s, breathe in 4s, out 6s, x3.

Daily close: far gaze 20s, 3 slow breaths.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY;

// Length guard: entry must be 1-1000 characters.
if (entry.length === 0 || entry.length > 1000) {
  console.error(`entry must be 1-1000 characters, got ${entry.length}`);
  process.exit(1);
}

// Non-blank guard: entry must not be only whitespace.
if (entry.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);

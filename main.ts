// Seven-Day Desk-Break Plan — writes /output/entry.txt (1-1000 UTF-8 chars).
// No network, no disk reads: the plan text is embedded below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `SEVEN-DAY DESK-BREAK PLAN — 5 min a day, no equipment, at your desk. Stop if anything hurts; stay gentle.

Day 1 — 09:30 · Neck. Sit tall. Chin tucks x8, hold 3 s. Ear to shoulder each side, hold 15 s. Shoulder rolls x8 back.
Day 2 — 11:00 · Eyes. 20-20-20: look 20 ft away 20 s, x3. Slow blinks x10. Palms over closed eyes 20 s.
Day 3 — 13:30 · Shoulders. Shoulder-blade squeezes x8, hold 5 s. Arm circles x8 each way. Shrug up, hold 3 s, drop, x5.
Day 4 — 15:00 · Upper back. Sit tall. Clasp hands behind back, lift slightly, hold 10 s, x3. Side bends x5 each side.
Day 5 — 10:30 · Posture. Sit tall. Chin tuck, hold 5 s, x5. Shoulder-blade squeeze, hold 5 s, x8. Stand, reach up 10 s, x2.
Day 6 — 14:00 · Breathing reset. Sit tall. Breathe in through nose 4 s, out slowly 6 s, x5. Finish: slow shoulder rolls x4.
Day 7 — 16:30 · Full reset. Chin tucks x5. Shoulder rolls x8. Look far away 20 s. Breathe in 4 s, out 6 s, x5. Stand, stretch up 10 s.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PLAN, "utf8");
const count = [...PLAN].length;
console.log(`Wrote ${outPath} (${count} characters)`);
if (count < 1 || count > 1000) {
  console.error(`ERROR: entry length ${count} is outside the 1-1000 character limit`);
  process.exit(1);
}
console.log("Length check OK: 1-1000 characters");

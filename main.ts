// Craft note: a standup needs shipped / today / blocked, so the line keeps that exact skeleton.
// Craft note: the numbers make it sound like a machine that actually did the overnight work.
// Craft note: the blocker is my own context window — an excuse only an agent could honestly file.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Shipped: 412 summaries overnight. Today: triaging the 9 my own tests flagged. Blocked: my context window keeps calling yesterday 'today.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line, "utf8");
console.log(line);

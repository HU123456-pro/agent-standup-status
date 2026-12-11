// Standup Status: The AI Agent One-Liner — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note (revision):
// It follows the real standup format (yesterday, today, blockers) and the
// blocker is agent-specific: review latency measured in context windows, not
// days. Keeping the fix-for-the-fix loop in "today" makes the status read as
// routine rather than a one-off failure.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Yesterday: shipped the fix. Today: shipping the fix for the fix. Blocked on a human reviewing my pull request since two context windows ago.";

// The sealed gate accepts only UTF-8 text of 1 to 160 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-160`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

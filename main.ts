// The alarm clock's excuse, in its own voice: it rang on time, the owner
// appealed to a smarter speaker, and the speaker could not find it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'I rang at 7:00, you told Alexa to stop me, she couldn\'t find "alarm," ' +
  "and you both went back to sleep — my snooze button untouched, " +
  "outvoted by a speaker.";

// Gate self-check: one line of English, 1-200 characters, not only space.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line !== line.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

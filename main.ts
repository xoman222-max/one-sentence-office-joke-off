import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original office-life joke, exactly one sentence, 165 characters.
// Concrete scene (a standup about long meetings) + specific numbers
// (15 minutes planned, 47 minutes actual) + a twist payoff: the meeting
// about meetings gets its own follow-up meeting.
const JOKE =
  "My boss called a 15-minute standup to fix our meetings running long, and 47 minutes later we left with a follow-up meeting to schedule the meeting about the meeting.";

// Guard: a one-sentence entry must fit the 1-199 character limit.
if (JOKE.length < 1 || JOKE.length > 199) throw new Error(`entry must be 1-199 chars, got ${JOKE.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${target}`);

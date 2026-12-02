// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes one line, in the voice of a neglected houseplant, to entry.txt.
// Deterministic: the same bytes on every run. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, composed in-session for this bounty:
// The plant does not beg — it escalates. The succulent (the easy,
// low-maintenance rival) got watered twice this week; the speaker got
// nothing for a month. The twist lands on the last words: the complaint
// goes to the sun, the plant's other provider and higher authority.
const LINE =
  "You watered the succulent twice this week and me not once in a month. I have escalated this to the sun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Fail loudly rather than write an entry the gate would refuse.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

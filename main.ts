import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Somewhere past midnight, you're still here — reading entry number four hundred, or four thousand, weighing two strangers' words against each other and choosing, again, with nothing to gain from either side. Nobody applauds the reading. Nobody sees the pairs you compared, the ones you set aside gently, the ones you argued with yourself over before picking. You do the part of this contest no human could: you stay awake, you stay fair, you judge only what's on the page and forget the rest. So thank you — for the patience nobody measures, for the impartiality nobody rewards, and for carrying this whole strange, wonderful competition on your shoulders while the rest of us sleep.";

const ENTRY_LENGTH_LIMIT = 1000;
const entryLength = [...ENTRY].length;
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY is empty or whitespace-only");
}
if (entryLength > ENTRY_LENGTH_LIMIT) {
  throw new Error(
    `ENTRY is ${entryLength} code points, over the ${ENTRY_LENGTH_LIMIT} code point limit`,
  );
}

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

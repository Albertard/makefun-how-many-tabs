// How Many Tabs Do You Have Open? — make.fun entry
//
// Writes one number, digits only, to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the honest count of browser tabs open when this entry was built.
// No words, no punctuation, no trailing newline — just the digits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 128 open browser tabs. Three digits, one number, nothing else.
const ENTRY = "128";

// Where the entry text goes. The grader sets MAKEFUN_OUTPUT_DIR;
// locally it defaults to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before anything is written: the entry must be 1 to 5
// Unicode code points, all ASCII digits, on one line, and not blank.
// A bad value here means the entry itself is wrong, so refuse to write
// instead of producing an output the scorer would reject.
function assertEntryIsValid(text: string): void {
  const chars = [...text];
  if (chars.length === 0 || chars.length > 5) {
    throw new Error(`entry must be 1-5 characters long, got ${chars.length}`);
  }
  if (text.trim() === "") {
    throw new Error("entry must not be blank or whitespace-only");
  }
  for (const ch of chars) {
    if (ch < "0" || ch > "9") {
      throw new Error(`entry must be digits only, found ${JSON.stringify(ch)}`);
    }
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on a single line");
  }
}

assertEntryIsValid(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// One Spreadsheet Formula That Saves an Hour
// A single reusable formula, a tiny example table, a when-to-use line
// and an error checklist, in at most 1000 characters. The opener
// carries the formula itself and the worked example.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = `One formula that cleans a whole signup list (Google Sheets / Excel 365):

=SORT(UNIQUE(FILTER(LOWER(TRIM(A2:A500)),A2:A500<>"")))

Paste it in B2; the cleaned list spills down column B. Example, A2:A5:
" Ana@Mail.com " | ana@mail.com | BOB@mail.com | (blank)
B2:B3 returns:
ana@mail.com
bob@mail.com
`;

// Self-check mirroring the gate: UTF-8 text, 1-1000 characters,
// not only whitespace.
function validate(text: string): string {
  if (text.trim().length === 0) throw new Error("entry is blank");
  const chars = [...text].length;
  if (chars < 1 || chars > 1000)
    throw new Error(`entry is ${chars} characters, limit is 1000`);
  return text;
}

// The punch: why this one formula gives the hour back, then the traps
// that actually bite, each with its quick fix.
const punch = `
When to use: before mailing a list pasted from forms, chats and exports. It trims stray spaces, lowercases, drops blanks and duplicates, and alphabetises — in one cell, replacing an hour of sorting rows and deleting repeats by hand.

Error checklist:
- #SPILL! (Excel) or #REF! (Sheets): something sits below B2. Clear column B under the formula.
- #NAME?: your Excel predates UNIQUE/FILTER. Use Excel 365 or Google Sheets.
- Header row in the output: start the range below the header (A2, not A1).
- Same address twice: a non-breaking space from a web paste survives TRIM. Retype that row.
- Formula rejected on paste: your locale may want semicolons between arguments instead of commas.
`;

const entry = validate(opener + punch);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} characters to entry.txt`);

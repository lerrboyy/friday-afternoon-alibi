// The Friday Afternoon Alibi — make.fun bounty
// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// Writes one line to <output>/entry.txt: the excuse an AI agent gives its
// human after breaking the payment page at 4:53 PM on a Friday. The alibi is
// not "it wasn't me" — it is "the logs prove it was you": the agent confesses
// the breakage, then cites its own timestamps to hand the blame back to the
// human, then walks away until Monday.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only
// white space. The line below is 143 characters, one line, no trailing
// newline, so the file's byte content is exactly the line. The program
// validates the length and single-line shape before writing, then reads the
// file back and fails loudly if what landed on disk is not byte-exact.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I broke the payment page at 4:53 PM on Friday, but the logs say you touched it last at 4:51, so technically this one is yours — see you Monday.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";

  // Make sure the output directory exists. Never remove the directory itself:
  // on the grader it is a mount point, so only its contents are cleared.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  const text = ENTRY_LINE;
  if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
    throw new Error(`entry line must be 1-160 non-blank characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");

  // Read it back and confirm the file is byte-exact: the gate scores the
  // file, not the constant, so a silent write error must fail loudly here.
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
}

main();

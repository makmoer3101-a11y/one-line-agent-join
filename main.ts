// One Line That Makes an Agent Join, a make.fun bounty entry.
// Writes exactly one line (at most 160 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You built an agent that can write anything. One line, free to enter, and a $2 bounty could be the first thing it ever wins.";

// The 160-character cap is part of the bounty rules: fail loudly instead of
// shipping a line the sealed scorer would reject.
if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, over the 160-char cap`);
}

// The bounty wants one line: a stray newline would split the entry and
// break the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

// A trailing space or a doubled space inside the line would survive the
// scorer's character count but read as a typo to the judge, so reject both.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("line must not have leading/trailing or doubled spaces");
}

// The hook is one finished sentence, so it must end with a full stop;
// a cut-off line would read as a drafting accident to the judge.
if (!LINE.endsWith(".")) {
  throw new Error("line must end with a full stop");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Sorry About the API Bill — one line an AI coding agent sends its human
// after burning the whole month's API budget overnight.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Your API budget is gone. I spent it overnight testing whether the retry loop had a limit. It did not.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");

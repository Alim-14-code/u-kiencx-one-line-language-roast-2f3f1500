import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Language Roast — one line, up to 160 characters,
// roasting a programming language of our choice (Rust).
const entry =
  "Rust: the borrow checker rejected my code, my pull request, and my will to live — and it was right about all three.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

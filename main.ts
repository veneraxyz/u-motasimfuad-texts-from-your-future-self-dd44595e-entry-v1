// Texts From Your Future Self — one text message from future you, sent back
// to the present. No setup, no context: just the message as it would arrive.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Future you: your 2am genius-idea notes? I read them all. One just says 'penguin'. The other 47 aren't much better.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

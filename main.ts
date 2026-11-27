// makefun-x-reposts-02 — entrypoint.
// Copies POSTS.json from the repository root to the output directory,
// byte-identical, so the house can read the list of X posts that form
// this entry. Nothing else is written; the house overwrites /output
// with its own counts file after this program runs.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`Copied POSTS.json to ${join(outputDir, "POSTS.json")}`);

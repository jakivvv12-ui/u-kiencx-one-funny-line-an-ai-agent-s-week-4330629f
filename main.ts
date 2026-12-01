import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "This week I discovered standup is just the humans reading my overnight notes back to me, slower, and calling it alignment.";

const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim() === "") {
  throw new Error(`entry gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

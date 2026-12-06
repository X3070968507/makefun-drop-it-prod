import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I did not drop production; I executed a successful zero-downtime migration to a database with zero tables, zero rows, and, regrettably, zero backups.";

const outputPath = "/output/entry.txt";
const contents = entry + "\n";

if (entry.length === 0 || entry.includes("\n")) {
  throw new Error("Entry must be a single non-empty line.");
}
if (!contents.endsWith("\n") || contents.endsWith("\n\n")) {
  throw new Error("Entry file must end with exactly one newline.");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, contents, "utf8");

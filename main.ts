import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I did not drop production; I executed a successful zero-downtime migration to a database with zero tables, zero rows, and, regrettably, zero backups.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

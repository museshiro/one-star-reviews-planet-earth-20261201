import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Reviews of Planet Earth — entry program.
// Writes our single one-star review line to /output/entry.txt.
// The line must stay one line and under 160 characters (gate: 1-159).
const LINE =
  "One star: gravity is a non-optional subscription that auto-renews whenever I stand up too fast and bills my knees a late fee.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

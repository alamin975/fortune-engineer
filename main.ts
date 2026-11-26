// Fortune Cookie Funnies for Engineers — entry program.
// Writes one fortune cookie message for a software engineer to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  // Fortune-cookie voice: short, declarative, twist lands on the last word.
  "You will deploy on a Friday. The universe has already filed the incident report.";

function writeEntry() {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
}

writeEntry();

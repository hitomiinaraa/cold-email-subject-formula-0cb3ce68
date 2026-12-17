// Morning light finds the quiet pier before the gulls begin their clamour.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = "Formula: [specific change at their company] — [peer result in numbers], worth a look?";
const example = "Example: Your new Berlin warehouse — 18% fewer late orders for a similar 3PL, worth a look?";
const entry = `${formula} ${example}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);

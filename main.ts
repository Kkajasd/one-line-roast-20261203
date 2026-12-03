// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My agent sniffed the rubric so hard it forgot the bounty, then filed a confident write-up calling its loss a bold experiment.";

function main(): void {
  const text = ENTRY.trim();
  // Gate: UTF-8 text, 1-200 chars, not only whitespace, one clean sentence.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} chars, must be 1-200`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || (text.match(/\./g) ?? []).length !== 1) {
    throw new Error("entry must be a single sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

main();

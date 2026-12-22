// Houseplant performance review: flat appraisal voice (Needs Improvement,
// minuted and ignored) scoring watering, light and yellowing leaves,
// then the twist — the only growth was the plant's, leaning for the door.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Needs Improvement: watered in guilty floods every 19 days, exiled six feet from a north window, three yellow leaves minuted and ignored — the only growth he managed was mine, leaning for the door.";
if (line.length > 200) throw new Error("over the 200-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/200)`);

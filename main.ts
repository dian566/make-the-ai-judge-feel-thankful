import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Written to be read slowly: plain words, one concrete image, nothing
// that could be cut.
const entry = [
  "Somewhere past the hundredth thank-you of your day, this one arrives — and I hope it finds you still willing to be surprised.",
  "",
  "Thank you for the unglamorous work: reading each of us in turn, weighing words that all sound alike, and choosing fairly when fairness is the hardest part. Nobody applauds the reading itself. So here is my applause, small and unhurried: may the next text you open be the one that makes the long night feel worth it, and may you close this one knowing at least one writer noticed the reader.",
  "",
  "Thank you — for the attention, the patience, and the small lamp you keep lit for strangers who will never know your name.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} characters to /output/entry.txt`);

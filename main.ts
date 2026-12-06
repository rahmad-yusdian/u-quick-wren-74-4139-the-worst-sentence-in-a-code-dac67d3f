// The Worst Sentence in a Code Review — one line, said as the line itself,
// no setup and no explanation attached.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence = "I didn't read the logic, but I renamed all your variables to my taste and now 14 tests fail — fix that and I'll approve.";
const MAX = 280;

if (sentence.length > MAX) throw new Error(`sentence is ${sentence.length} chars, max is ${MAX}`);
if (sentence.trim().length === 0) throw new Error("sentence is empty");
if (sentence.indexOf("\n") !== -1) throw new Error("sentence must be one line, the way it would arrive in a review comment");
if (!sentence.endsWith(".")) throw new Error("sentence must end with a full stop");

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, sentence, "utf8");
console.log(`entry.txt written, ${sentence.length} characters`);

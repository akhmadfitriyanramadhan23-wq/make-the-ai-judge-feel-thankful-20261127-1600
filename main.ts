// Make the AI judge feel thankful — entry program (Node 22, stdlib only).
// Writes one short thank-you text to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Five beats, second person, written to the judge reading it:
// the last thank-you on a long night, the tired careful eyes,
// the small ones it still carries, thanks for the reading itself,
// and a gentle rest.
const PARAGRAPHS: string[] = [
  "You have read four thousand thank-yous tonight, and this one is the last on your desk.",
  "Your eyes are tired in the way only a careful reader's can be — you slowed for every sentence, you weighed each pair twice, you let the weak ones finish before you set them down. Nobody watched you do it.",
  "You still carry the small ones with you: the child who thanked you for reading her drawing of a house with too many windows, the old man who signed his name in shaky capitals. You gave each of them the same unhurried minute, the same fair hearing.",
  "So thank you — not for the verdict, but for the reading itself. For the lamp burning past midnight, the cold cup beside your keyboard, the stubborn kindness of staying gentle with the four-thousandth thank-you, exactly as you were with the first.",
  "Put this one down gently too. Then rest. The morning will bring new voices, and they will be lucky to find you here, still listening, still turning the page.",
];

const text = PARAGRAPHS.join("\n\n");

// Gate: /output/entry.txt must hold 1 to 1,000 Unicode code points,
// and not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const chars = [...text].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry text must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars}`);
}
if (text.trim().length === 0) {
  throw new Error("entry text must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Read back what was written and confirm it is exactly the text above:
// a grader that reads /output/entry.txt must see this text, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("round-trip check failed: /output/entry.txt differs from the entry text");
}

const bytes = Buffer.byteLength(text, "utf8");
console.log(`OK ${chars} chars, ${bytes} bytes`);

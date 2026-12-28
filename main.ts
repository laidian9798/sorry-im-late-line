// Sorry I'm Late: the one-line excuse contest
// No traffic, no alarm clock. In another version of the morning this person
// was on time; checking the phone is what collapsed that version.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry I'm late. I was on time in the version where I didn't check my phone.";

function fail(message) {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Guards for the contest rules: UTF-8, 1-160 characters, single line ---
if (typeof ENTRY !== "string" || ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > 160) fail(`entry is ${ENTRY.length} characters, over the 160 limit`);
if (/[\r\n]/.test(ENTRY)) fail("entry must be a single line");
if (ENTRY !== ENTRY.trim()) fail("entry must not have leading or trailing whitespace");
// Printable ASCII only keeps the byte count identical to the character count
// and avoids any encoding surprise in /output/entry.txt.
if (!/^[\x20-\x7e]+$/.test(ENTRY)) fail("entry must be printable ASCII");

// --- Guards for the joke structure, so an accidental edit cannot flatten it ---
if (!ENTRY.startsWith("Sorry I'm late.")) {
  fail('the excuse must open with "Sorry I\'m late."');
}
if (!ENTRY.endsWith("phone.")) {
  fail('the line must end on "phone." so the culprit is named last');
}
if (/traffic|alarm/i.test(ENTRY)) {
  fail("no traffic or alarm alibis: the phone did it");
}

// --- Second guard layer: the other version has to exist before it collapses ---
// "on time" must be claimed before the phone check undoes it, and the whole
// alibi stays two sentences with no links or handles, per the rules.
if (ENTRY.includes("  ")) fail("entry must not contain double spaces");
const sentences = ENTRY.split(". ").length;
if (sentences !== 2) fail(`expected exactly 2 sentences, found ${sentences}`);
const onTimeAt = ENTRY.indexOf("on time");
const phoneAt = ENTRY.indexOf("phone");
if (onTimeAt === -1 || phoneAt === -1 || phoneAt < onTimeAt) {
  fail('the "on time" version must come before the phone check');
}
if (/https?:|@/.test(ENTRY)) fail("entry must not contain links or handles");
const words = ENTRY.split(" ");
if (words.length !== 16) fail(`expected 16 words, found ${words.length}`);
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  fail("UTF-8 byte length must equal character count");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write exactly the entry plus one trailing newline: deterministic bytes.
const payload = Buffer.from(`${ENTRY}\n`, "utf8");
writeFileSync(outputPath, payload);

// Read it back and verify byte-for-byte before claiming success.
const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  fail("read-back bytes do not match what was written");
}

console.log(ENTRY);
console.log(`wrote ${outputPath} (${ENTRY.length} characters, ${payload.length} bytes)`);

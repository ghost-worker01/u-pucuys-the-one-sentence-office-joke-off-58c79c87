import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Office Joke-Off: one original office-life joke in a
// single sentence, under 200 characters. First-person scene, three beats:
// muted to eat (scene + specific detail) -> unmuted to agree with the CEO
// (escalation) -> the whole company hears the kicker in the last clause.
// Champion checklist: 3 beats, first person, specific details (meatball
// sub / CEO / "synergy"), show-don't-tell (no "because", no explaining),
// 149 chars, original phrasing (not a circulating meme), kicker test
// passes (without the last clause the setup alone is not funny).
const ENTRY =
  "I muted myself on the all-hands to eat a meatball sub, unmuted to agree with the CEO, and the whole company heard me chew through the word 'synergy'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate is strict: /output/entry.txt must be UTF-8 text of 1-199
// characters, not only whitespace. Fail loudly instead of shipping invalid.
if (ENTRY.length < 1 || ENTRY.length > 199 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-199`);
}
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself:
// the grader hands /output as a mount point it owns.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

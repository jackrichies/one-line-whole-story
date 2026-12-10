import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "One Line, One Whole Story"
// (u-quick-wren-74-4139-one-line-one-whole-story-dc69208a).
// The program writes exactly one line of text to /output/entry.txt,
// where the judge reads it.
const entry =
  "You saved your mother's last voicemail for 214 days, too scared to press play; last night you finally did — and she was still laughing at the joke you'd forgotten you told her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

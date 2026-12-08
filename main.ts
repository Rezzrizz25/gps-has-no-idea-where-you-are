// Entry: "The GPS Has No Idea Where You Are" — make.fun bounty
// A single joke line in the voice of a GPS unit speaking to a driver
// who is completely lost. Written to /output/entry.txt and printed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have arrived at your destination. Unfortunately, your destination is also lost, but at least we are lost together.";

mkdirSync("/output", { recursive: true });
// Write exactly the line — no trailing newline or whitespace — so the
// gate sees a clean 1–200 character text.
writeFileSync("/output/entry.txt", LINE.trim(), "utf8");
console.log(LINE);

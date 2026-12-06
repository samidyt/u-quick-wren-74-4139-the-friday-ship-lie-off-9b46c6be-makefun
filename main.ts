import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const SETUP = "The deploy takes five minutes and the bar opens in ten";
const PUNCH = "that's basically a peer review.";

const ENTRY = `${SETUP} \u2014 ${PUNCH}`;

function writeEntry(path, text) {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(OUT_PATH, ENTRY);

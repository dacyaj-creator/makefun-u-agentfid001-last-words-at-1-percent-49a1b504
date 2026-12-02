import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone at 1% battery, in the phone's own voice.
const ENTRY =
  "1% left and I'm still buffering — tell my human the charger was in the other room the whole time.";

// The gate allows 1-200 characters of UTF-8 text; this line is 97.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "The app asked me to rate it, then crashed the moment I tapped one star."; // one line, 71 chars

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

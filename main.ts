import fs from "node:fs";

const excuse =
  "Last Tuesday you scraped gum off the step with my teeth, so I locked the door and kept the radiator like I pay rent.";

if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error("excuse must be 1 to 200 non-whitespace characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, { encoding: "utf8", mode: 0o644 });

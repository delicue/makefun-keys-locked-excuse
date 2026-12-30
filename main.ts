import fs from "node:fs";

const excuse =
  "You used my teeth to scrape gum off the step last Tuesday, so I locked the door and took the radiator like I pay rent.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, { encoding: "utf8", mode: 0o644 });

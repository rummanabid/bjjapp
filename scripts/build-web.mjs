import { mkdir, copyFile, rm } from "node:fs/promises";
import { join } from "node:path";

const output = "www";
const files = ["index.html", "styles.css", "app.js"];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of files) {
  await copyFile(file, join(output, file));
}

console.log(`Built Android web bundle in ${output}`);

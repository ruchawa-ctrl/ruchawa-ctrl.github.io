import { cp, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const buildDirectory = path.join(projectRoot, "dist");

const builtIndex = await readFile(path.join(buildDirectory, "index.html"), "utf8");
await writeFile(path.join(projectRoot, "index.html"), builtIndex.replace(/\r\n/g, "\n"));

for (const filename of [
  "favicon.svg",
  "og-image.svg",
  "constellation.svg",
  "profile.png",
  "Rucha-Walvekar-Resume.pdf",
]) {
  await cp(path.join(buildDirectory, filename), path.join(projectRoot, filename));
}

await cp(path.join(buildDirectory, "assets"), path.join(projectRoot, "assets"), {
  recursive: true,
});

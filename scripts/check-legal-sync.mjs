// Verifies that the website's legal JSON (src/data/legal) matches the backend's
// source of truth (simphonia-be/src/main/resources/legal). Defaults to a sibling
// simphonia-be checkout; override with LEGAL_SOURCE_DIR=<path to legal dir>.
import { readdirSync, readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import path from "node:path";

const webDir = path.resolve("src/data/legal");
const beDir = path.resolve(
  process.env.LEGAL_SOURCE_DIR ?? "../simphonia-be/src/main/resources/legal",
);

/** Lists the JSON documents in a legal directory, exiting if it is missing. */
function jsonFiles(dir) {
  try {
    return readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  } catch {
    console.error(`Cannot read ${dir}; set LEGAL_SOURCE_DIR to the backend's legal folder.`);
    process.exit(2);
  }
}

const readJson = (dir, file) => JSON.parse(readFileSync(path.join(dir, file), "utf8"));

const webFiles = jsonFiles(webDir);
const beFiles = jsonFiles(beDir);
let failed = false;

for (const file of new Set([...webFiles, ...beFiles])) {
  if (!webFiles.includes(file) || !beFiles.includes(file)) {
    console.error(`✗ ${file} exists only in ${webFiles.includes(file) ? "website" : "backend"}`);
    failed = true;
  } else if (!isDeepStrictEqual(readJson(webDir, file), readJson(beDir, file))) {
    console.error(`✗ ${file} differs; copy it from ${beDir}`);
    failed = true;
  } else {
    console.log(`✓ ${file} in sync (lastUpdated ${readJson(webDir, file).lastUpdated})`);
  }
}

process.exit(failed ? 1 : 0);

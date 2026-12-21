#!/usr/bin/env node
/** Source checks: colour values live only in design/tokens.ts (Part 1). */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIRS = ["app", "components", "lib", "content", "site.config.ts"];
const ALLOWED = new Set(["design/tokens.ts"]);
const COLOR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![-\w])|\brgba?\(|\bhsla?\(|\boklch\(/g;
const errors = [];

function walk(p) {
  const full = path.join(ROOT, p);
  if (!fs.existsSync(full)) return [];
  if (fs.statSync(full).isFile()) return [p];
  return fs.readdirSync(full).flatMap((n) => walk(path.join(p, n)));
}

for (const f of DIRS.flatMap(walk)) {
  if (!/\.(tsx?|css|mjs)$/.test(f) || ALLOWED.has(f)) continue;
  const lines = fs.readFileSync(path.join(ROOT, f), "utf8").split("\n");
  lines.forEach((line, i) => {
    const code = line.replace(/\/\/.*$/, "");
    for (const m of code.matchAll(COLOR)) {
      errors.push(`${f}:${i + 1}: colour value ${m[0]} outside design/tokens.ts`);
    }
  });
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Source checks passed: no colour values outside the theme.");

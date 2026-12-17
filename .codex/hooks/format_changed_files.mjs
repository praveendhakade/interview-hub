import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import prettier from "prettier";

let input = "";
for await (const chunk of process.stdin) input += chunk;
const event = JSON.parse(input || "{}");
const root = path.resolve(event.cwd || process.cwd());
const paths = new Set();
const supportedExtensions = new Set([
  ".css",
  ".cjs",
  ".html",
  ".js",
  ".json",
  ".jsx",
  ".md",
  ".mdx",
  ".mjs",
  ".scss",
  ".ts",
  ".tsx",
  ".yaml",
  ".yml",
]);

function addPath(value) {
  if (typeof value !== "string" || !value.trim()) return;
  const resolved = path.resolve(root, value);
  const relative = path.relative(root, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return;
  if (supportedExtensions.has(path.extname(resolved).toLowerCase())) paths.add(resolved);
}

function visit(value, key = "") {
  if (typeof value === "string") {
    if (["file_path", "filePath", "path", "target_file"].includes(key)) addPath(value);
    if (key === "command") {
      for (const match of value.matchAll(/^\*\*\* (?:Update|Add|Delete) File: (.+)$/gm)) {
        addPath(match[1].trim());
      }
      for (const match of value.matchAll(/^\+\+\+ b\/(.+)$/gm)) addPath(match[1].trim());
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) visit(item);
    return;
  }
  if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) visit(childValue, childKey);
  }
}

visit(event.tool_input);

let formatted = 0;
for (const filePath of paths) {
  const info = await prettier.getFileInfo(filePath, { ignorePath: path.join(root, ".prettierignore") });
  if (info.ignored || !info.inferredParser) continue;
  const source = await readFile(filePath, "utf8").catch(() => undefined);
  if (source === undefined) continue;
  const config = await prettier.resolveConfig(filePath, { config: path.join(root, ".prettierrc.json") });
  const result = await prettier.format(source, { ...config, filepath: filePath });
  if (result !== source) {
    await writeFile(filePath, result, "utf8");
    formatted += 1;
  }
}

if (formatted) process.stdout.write(`Prettier formatted ${formatted} changed file(s).\n`);

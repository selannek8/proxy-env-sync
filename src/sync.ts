import { readFileSync } from "node:fs";
const example = readFileSync(process.argv[2] ?? ".env.example", "utf8");
process.stdout.write("| key | present |\n| --- | --- |\n");
for (const line of example.split(/\r?\n/)) {
  const key = line.split("=")[0]?.trim();
  if (!key || key.startsWith("#")) continue;
  const ok = key in process.env ? "yes" : "no";
  process.stdout.write(`| ${key} | ${ok} |\n`);
}
import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);

const N: number = Number(lines[0]!.trim());

for (let i = 1; i <= N; i++) {
  let cleaned = lines[i]!.trim()
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  const freq = new Map<string, number>();

  for (const char of cleaned) {
    freq.set(char, (freq.get(char) ?? 0) + 1);
  }

  const maxFreq = Math.max(...Array.from(freq.values()));
  const mostFrequent = Array.from(freq.keys())
    .filter((char) => freq.get(char) === maxFreq)
    .sort()
    .join("");

  console.log(mostFrequent);
}

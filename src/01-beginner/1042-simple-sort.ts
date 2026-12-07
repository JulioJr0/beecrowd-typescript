import * as fs from "fs";

const line = fs
  .readFileSync(0, "utf-8")
  .trim()
  .split(/\r?\s+/)
  .map(Number);

const numbersOrderByAscending = [...line].sort((a, b) => a - b);

console.log(numbersOrderByAscending.join("\n"));
console.log();
console.log(line.join("\n"));

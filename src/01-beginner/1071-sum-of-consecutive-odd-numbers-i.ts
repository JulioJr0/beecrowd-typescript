import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const [x, y] = content.trim().split(/\r?\n/).map(Number) as [number, number];

const start = Math.min(x, y) + 1;
const end = Math.max(x, y);

let oddSum = 0;

for (let i = start; i < end; i++) {
  if (i % 2 !== 0) oddSum += i;
}

console.log(oddSum);
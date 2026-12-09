import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);
const [x1, y1] = lines[0]!.split(" ").map(Number) as [number, number];
const [x2, y2] = lines[1]!.split(" ").map(Number) as [number, number];

const dist = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
console.log(dist.toFixed(4));

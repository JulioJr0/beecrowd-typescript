import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);

const N = Number(lines[0]!.trim());
const numbers: number[] = lines[1]!.trim().split(/\s/).map(Number);

const minNumber = Math.min(...numbers);
const index = numbers.indexOf(minNumber);

console.log("Menor valor: " + minNumber);
console.log("Posicao: " + index);

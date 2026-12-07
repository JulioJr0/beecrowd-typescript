import * as fs from "fs";

const input = fs.readFileSync(0, "utf-8");
const lines = input.trim().split(/\r?\n/);

const salary: number = parseFloat(lines[1]!.trim());
const sales: number = parseFloat(lines[2]!.trim());

console.log("TOTAL = R$", (salary + sales * 0.15).toFixed(2));

import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8").trim();
let amount: number = Number(content);

const banknotes: number[] = [100, 50, 20, 10, 5, 2, 1];
let remaining = amount;

console.log(amount);

for (const note of banknotes) {
  const count = Math.floor(remaining / note);
  remaining %= note;
  console.log(`${count} nota(s) de R$ ${note},00`);
}

import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);

const N = Number(lines[0]!.trim());

const ledsByDigit: Record<string, number> = {
  "1": 2,
  "2": 5,
  "3": 5,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 3,
  "8": 7,
  "9": 6,
  "0": 6,
};

for (let i = 1; i <= N; i++) {
  const total = lines[i]!.trim()
    .split("")
    .reduce((acc, digit) => acc + (ledsByDigit[digit] ?? 0), 0);
  console.log(`${total} leds`);
}

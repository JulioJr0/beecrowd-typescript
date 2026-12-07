import * as fs from "fs";

const input = fs.readFileSync(0, "utf8");
const lines = input.trim().split("\n");

const T = parseInt(lines[0]!.trim());
const respuestas = lines[1]!.trim().split(" ").map(Number);

let aciertos = 0;
for (const r of respuestas) {
  if (r === T) {
    aciertos++;
  }
}

console.log(aciertos);

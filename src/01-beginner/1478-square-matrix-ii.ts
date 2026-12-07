import * as fs from "fs";

const input = fs.readFileSync(0, "utf-8");
const lines = input.trim().split(/\r?\n/);

for (const item of lines) {
  const N = parseInt(item.trim(), 10);
  if (N === 0) break;
  for (let i = 1; i <= N; i++) {
    const fila: string[] = [];
    for (let j = 1; j <= N; j++) {
      const valor = Math.abs(i - j) + 1;
      fila.push(valor.toString().padStart(3, " "));
    }
    console.log(fila.join(" "));
  }
  console.log();
}

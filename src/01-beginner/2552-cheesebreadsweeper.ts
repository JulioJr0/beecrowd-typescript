import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);

let index: number = 0;
while (index < lines.length) {
  const matriz: string[][] = [];
  let matriz2: string[][] = [];
  let caso: string[] = lines[index]!.split(" ");
  let N: number = parseFloat(caso[0]!);
  for (let i = 1; i <= N; i++) {
    matriz.push(lines[i + index]!.split(" "));
  }
  matriz2 = matriz.map((fila, indexF) => {
    return fila.map((celda, indexC) => {
      if (celda === "1") {
        return "9";
      } else {
        let num: number = 0;
        if (matriz[indexF]![indexC - 1] === "1") num += 1;
        if (matriz[indexF]![indexC + 1] === "1") num += 1;
        if (matriz[indexF - 1]?.[indexC] === "1") num += 1;
        if (matriz[indexF + 1]?.[indexC] === "1") num += 1;
        return num.toString();
      }
    });
  });
  matriz2.forEach((fila) => {
    console.log(fila.join(""));
  });
  index = index + N + 1;
}

import * as fs from "fs";

const lines = fs.readFileSync(0, "utf-8").trim().split(/\r?\n/);
const numNaves = Number(lines[0]);
let naves: number[][] = [];

for (let i = 1; i <= numNaves; i++) {
  naves.push(lines[i]!.split(" ").map(Number));
}
naves.forEach((element, index) => {
  const letra = saberNaveMasCercana(element, index);
  console.log(letra);
});

function saberNaveMasCercana(naveAComparar: number[], index: number): string {
  let naveMasCercanaDistancia: number = Infinity;
  let d: number = 0;
  for (let i = 0; i < naves.length; i++) {
    if (i === index) continue;
    const x1: number = naveAComparar[0]!;
    const y1: number = naveAComparar[1]!;
    const z1: number = naveAComparar[2]!;
    const x2: number = naves[i]![0]!;
    const y2: number = naves[i]![1]!;
    const z2: number = naves[i]![2]!;
    d = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2);

    if (d < naveMasCercanaDistancia) {
      naveMasCercanaDistancia = d;
    }
  }
  if (naveMasCercanaDistancia >= 0 && naveMasCercanaDistancia <= 20) {
    return "A";
  } else if (naveMasCercanaDistancia >= 20 && naveMasCercanaDistancia <= 50) {
    return "M";
  } else {
    return "B";
  }
}

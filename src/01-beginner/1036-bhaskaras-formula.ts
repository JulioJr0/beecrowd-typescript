import * as fs from "fs";

const [a, b, c] = fs
  .readFileSync(0, "utf-8")
  .trim()
  .split(/\s+/)
  .map(Number) as [number, number, number];

const discriminant = b ** 2 - 4 * a * c;

if (a === 0 || discriminant < 0) {
  console.log("Impossivel calcular");
} else {
  const sqrtDiscriminant = Math.sqrt(discriminant);
  const denomintaor = 2 * a;

  const r1 = (-b + sqrtDiscriminant) / denomintaor;
  const r2 = (-b - sqrtDiscriminant) / denomintaor;

  console.log(`R1 = ${r1.toFixed(5)}`);
  console.log(`R2 = ${r2.toFixed(5)}`);
}

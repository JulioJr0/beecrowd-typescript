import * as fs from "fs";

const [A, B, C] = fs
  .readFileSync(0, "utf-8")
  .trim()
  .split(" ")
  .map(Number)
  .sort((a, b) => b - a) as [number, number, number];

if (!(A >= B + C)) {
  const sqA = A ** 2;
  const sqB = B ** 2;
  const sqC = C ** 2;

  if (sqA === sqB + sqC) {
    console.log("TRIANGULO RETANGULO");
  } else if (sqA > sqB + sqC) {
    console.log("TRIANGULO OBTUSANGULO");
  } else {
    console.log("TRIANGULO ACUTANGULO");
  }

  if (A === B && B === C) {
    console.log("TRIANGULO EQUILATERO");
  } else if (A === B || A === C || B === C) {
    console.log("TRIANGULO ISOSCELES");
  }
} else {
  console.log("NAO FORMA TRIANGULO");
}

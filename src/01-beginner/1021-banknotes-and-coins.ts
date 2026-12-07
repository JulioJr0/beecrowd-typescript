import * as fs from "fs";

const input = fs.readFileSync(0, "utf-8");
const line = input.trim().split(/\r?\n/);

const billetes: number[] = [10000, 5000, 2000, 1000, 500, 200];
const monedas: number[] = [100, 50, 25, 10, 5, 1];

let centavos = Math.round(parseFloat(line[0]!.trim()) * 100);

console.log("NOTAS:");
for (const billete of billetes) {
  const numBilletes: number = Math.floor(centavos / billete);
  console.log(numBilletes, "nota(s) de R$", (billete / 100).toFixed(2));
  centavos = centavos - numBilletes * billete;
  centavos %= billete;
}
console.log("MOEDAS:");
for (const moneda of monedas) {
  const numMonedas: number = Math.floor(centavos / moneda);
  console.log(numMonedas, "moeda(s) de R$", (moneda / 100).toFixed(2));
  centavos = centavos - numMonedas * moneda;
  centavos %= moneda;
}

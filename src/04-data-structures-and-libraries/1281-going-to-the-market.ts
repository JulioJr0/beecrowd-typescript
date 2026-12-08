import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines = content.trim().split(/\r?\n/);

const N = Number(lines[0]!.trim());
let lineIdx = 1;

for (let t = 0; t < N; t++) {
  const M = Number(lines[lineIdx++]!.trim());
  const prices = new Map<string, number>();

  for (let i = 0; i < M; i++) {
    const [product, priceStr] = lines[lineIdx++]!.trim().split(/\s+/);
    prices.set(product!, Number(priceStr));
  }

  const P = Number(lines[lineIdx++]!.trim());
  let total = 0;

  for (let i = 0; i < P; i++) {
    const [product, qtyStr] = lines[lineIdx++]!.trim().split(/\s+/);
    const unitPrice = prices.get(product!) ?? 0;
    total += unitPrice * Number(qtyStr);
  }

  console.log(`R$ ${total.toFixed(2)}`);
}

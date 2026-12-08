import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines: string[] = content.trim().split(/\r?\n/);

const N: number = Number(lines[0]);

for (let i = 1; i <= N * 2; i += 2) {
  const encoded = lines[i]!.trim();
  const shift = Number(lines[i + 1]!.trim());

  const decoded = encoded
    .split("")
    .map((letter) => {
      const originalPos = (letter.charCodeAt(0) - 65 - shift + 26) % 26;
      return String.fromCharCode(originalPos + 65);
    })
    .join("");
  console.log(decoded);
}

import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const lines: string[] = content.trim().split(/\r?\n/);

for (const rawLine of lines) {
  const line = rawLine.trim();
  if (!line) continue;
  const [brokenDigit, originalNumber] = line.split(/\s+/);
  if (brokenDigit === "0" && originalNumber === "0") break;

  const withoutBroken = originalNumber!.split(brokenDigit!).join("");
  const cleaned = withoutBroken.replace(/^0+/, "") || "0";

  console.log(cleaned);
}

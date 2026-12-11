import * as fs from "fs";

const N = Number(fs.readFileSync(0, "utf-8").trim());

const fibNumbers: number[] = [0, 1];

for (let i = 2; i < N; i++) {
    fibNumbers.push(fibNumbers[i-1]! + fibNumbers[i-2]!);
}

console.log(fibNumbers.slice(0, N).join(" "));
import * as fs from "fs";

const numbers = fs.readFileSync(0, "utf-8").trim().split(/\s+/).map(Number);

const highest = Math.max(...numbers);
const position = numbers.indexOf(highest) + 1;

console.log(highest);
console.log(position);

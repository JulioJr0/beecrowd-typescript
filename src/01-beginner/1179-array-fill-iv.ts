import * as fs from "fs";

const content = fs.readFileSync(0, "utf-8");
const line = content.trim().split(/\r?\n/);

let par: number[] = [];
let impar: number[] = [];

for (let i = 0; i < line.length; i++) {
  if (parseFloat(line[i]!) % 2 == 0) {
    par.push(parseFloat(line[i]!));
  } else {
    impar.push(parseFloat(line[i]!));
  }
  if (par.length === 5) {
    par.forEach((element, index) => {
      console.log(`par[${index}] = ${element}`);
    });
    par = [];
  } else if (impar.length === 5) {
    impar.forEach((element, index) => {
      console.log(`impar[${index}] = ${element}`);
    });
    impar = [];
  }
}
impar.forEach((element, index) => {
  console.log(`impar[${index}] = ${element}`);
});
par.forEach((element, index) => {
  console.log(`par[${index}] = ${element}`);
});

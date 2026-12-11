import * as fs from "fs";

const lines = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
for (const password of lines) {
  if (password === "2002") {
    console.log("Acesso Permitido");
    break;
  }
  console.log("Senha Invalida");
}
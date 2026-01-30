const leia = require("readline-sync")
let numero, soma = 0

do {
num = leia.questionInt("Digite um número: ")
soma += (numero > 0) ? numero : 0
} while (numero != 0)

console.log("\n A soma dos positivos: " + soma)
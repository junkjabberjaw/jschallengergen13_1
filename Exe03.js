const leia = require("readline-sync")

let total_menores_21 = 0
let total_maiores_50 = 0
let idade

console.log("=== Contador de Idade ===")
console.log("Digite idades e um número negativo para parar:\n")

while (true) { idade = leia.questionInt("Digite uma idade: ")
if (idade < 0) {
    break;
} if (idade < 21) {
    total_menores_21++
} if (idade > 50) {
    total_maiores_50++
}
}

console.log("\n=== Resultados ===");
console.log(`Total de pessoas menores de 21 anos: ${total_menores_21}`)
console.log(`Total de pessoas maiores de 50 anos: ${total_maiores_50}`)
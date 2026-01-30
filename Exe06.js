const leia = require("readline-sync")

let numero
let soma = 0
let cont = 0
let media

console.log("Escreva números inteiros (0 para encerrar)")
console.log()

do {numero = leia.questionInt("Escreva um número:")
    
if (numero !== 0 && numero % 3 === 0) {
soma += numero
cont++
   }
} 

while (numero !== 0)
if (cont > 0) {
media = soma / cont
console.log(`\nA média dos multiplos de 3 é: ${media.toFixed(2)}`)
} else {
console.log("\nNenhum multiplo de 3 foi usado.")
}

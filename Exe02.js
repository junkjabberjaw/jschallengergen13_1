const leia = require("readline-sync")
    
let totalPares = 0
let totalImpares = 0
let numeros = []
    
    
for (let i = 1; i <= 10; i++) {
let numero = parseInt(leia.questionInt(`Digite o ${i}º número:`))

numeros.push(numero);

if (numero % 2 === 0) {
    totalPares++
} else {
    totalImpares++
 }
}

console.log("Números digitados:", numeros)
console.log(`Total de números pares: ${totalPares}`)
console.log(`Total de números ímpares: ${totalImpares}`)


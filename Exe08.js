const leia = require("readline-sync")

const vetor = []

for (let i = 0; i < 10; i++) {
vetor[i] = leia.questionInt(`Escreva o ${i + 1} numero: `)
}

console.log("Numeros  impares:")
let numImpares = ""
for (let i = 1; i < vetor.length; i += 2) {
numImpares += vetor[i] + " "
}
console.log(numImpares)


console.log("Numeros pares:")
let numPares = "";
for (let i = 0; i < vetor.length; i++) {
if (vetor[i] % 2 === 0) {
    numPares += vetor[i] + " "
    }
}
console.log(numPares)


let soma = 0;
for (let i = 0; i < vetor.length; i++) {
    soma += vetor[i]
}
console.log(`\nSoma: ${soma}`)

let media = soma / vetor.length;
console.log(`\nMedia: ${media.toFixed(2)}`)
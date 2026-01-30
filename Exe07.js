const leia = require("readline-sync")

const vetor = [2, 5, 1,
               3, 4, 9, 7, 8, 10, 6]
console.log("Vetor:", vetor)
console.log()

console.log(`\n Vetores: ${ 2, 5, 1, 3, 4, 9, 7, 8, 10, 6}`)

const fzBusc = leia.questionInt("Procure o número: ")

let aqui = false
let posit = 0

while (posit < vetor.length && !aqui) {
if (vetor[posit] === fzBusc) {
aqui = true;
} else {
posit++
}
}
if (aqui) {
    console.log(`\nO número ${numeroBuscado} está na posição: ${posit}`)
} else {
    console.log(`\nO número ${numeroBuscado} não está aqui!`)
}
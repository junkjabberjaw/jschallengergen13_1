const leia = require("readline-sync")

let first = leia.questionInt("Digite o primeiro número do intervalo: ")
let second = leia.questionInt("Digite o segundo número do intervalo: ")
let NotFound = true

if (!(first >= second)){
console.log(`Intervalo valido entre ${first} e ${second}:`)

} else {
for (let numero = first; numero <= second; numero++) {

if (numero %3 === 0 && numero %5 ===0) { 
console.log(`${numero} é múltiplo de 3 e 5`);
        // NotFound = false
        } 
    }
}
// if (NotFound){
//     console.log(`Não encontrado no intervalo.`)
// }
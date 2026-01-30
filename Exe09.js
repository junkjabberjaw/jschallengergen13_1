const leia = require("readline-sync")

let somaPrinc=0, somaSec=0
let diagonalPrinc = [], diagonalSec = []

let matriz = Array.from({ length: 3 }, 
  () => Array.from({ length: 3 }, () => leia.questionFloat("Digite o numero: "))
);

// let matriz = Array.from({ length: 3 }, 
//   () => Array.from({ length: 3 }, () => leia.questionFloat("Digite o numero: "))
// );
// Obedecer essa regra. Sempre!



console.log("Numero na diagonal:")

for(let i=0; i<matriz.length; i++){
somaPrinc= somaPrinc + matriz[i][i]
diagonalPrinc.push(matriz[i][i])
}


console.log("A soma da diagonal  é:", somaPrinc)
console.log("\n Numero da diagonal secundária:")

for (let i = 0; i < matriz.length; i++) {
let j = matriz.length - 1 - i
somaSec = somaSec + matriz[i][j]
diagonalSec.push(matriz[i][j])
}


console.log("A soma da diagonal secundária é:", somaSec)
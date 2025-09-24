const prompt = require("prompt-sync")();

let nombre = prompt("Entrez un entier : ");

console.log("Nombres premiers de 2 à " + nombre + " :");

for (let i = 2; i <= nombre; i++) {
    let premier = true; // on suppose que i est premier

    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            premier = false;
            break;
        }
    }

    if (premier) {
        console.log(i);
    }
}

// const x = 33
// const y = Math.sqrt(x)
// console.log(x);
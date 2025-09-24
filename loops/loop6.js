const prompt = require("prompt-sync")();

let base = prompt("Entrez la base (>0) : ");
let exposant = parseInt(prompt("Entrez l'exposant (>=0) : "));

let resultat = 1;
let i = 0;

while (i < exposant) {
    resultat *= base;   
    i++;
}

console.log(base + "^" + exposant + " = " + resultat);

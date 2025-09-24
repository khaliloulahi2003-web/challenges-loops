const prompt = require("prompt-sync")();

let somme = 0;   
let compteur = 0;

while (compteur < 10) {
    let n = prompt(`Entrez le nombre ${compteur + 1} : `);
    if (n < 0) {
        console.log("Nombre négatif ignoré.");
    } else {
        somme += n;
    }
    compteur++;
}

console.log("La somme des nombres valides est : " + somme);

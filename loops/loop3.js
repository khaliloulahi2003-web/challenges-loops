const prompt = require("prompt-sync")();
let nombre = prompt("Entrez un nombre positif (<100), 0 pour arrêter : ");

let somme = 0;
let max = 0;
let i = 0;

while (i <= nombre) {
    
    if (nombre === 0) {
        break; 
    }
    if(nombre > 0 && nombre <100 ){
        somme += 1;
        if(nombre < max){
            max = nombre;
        }
       
    }
     i ++
  
}

console.log(`Somme des valeurs valides = ${somme}`);
console.log(`Maximum des valeurs valides = ${max}`);


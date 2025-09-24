// const prompt = require("prompt-sync")();
// let nombre = prompt("Donne un nombre : ");
// let 
const prompt = require("prompt-sync")();

let numero = prompt("Entrez un entier : ");

let isper = true;

if (numero <= 1) {
  isper = false;
} else {
  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      isper = false;
      break;
    }
  }
}

if (isper) {
  console.log(numero + " est un nombre premier.");
} else {
  console.log(numero + " n'est pas un nombre premier.");
}

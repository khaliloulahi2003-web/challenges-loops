const prompt = require("prompt-sync")();

let nombre = prompt("Entrez un entier : ");

// تحويل السلسلة إلى مصفوفة من الأرقام
let arr = [];
for (let i = 0; i < nombre.length; i++) {
    arr[i] = nombre[i]; 
}

// عرض المصفوفة بالعكس
let inverse = "";
for (let i = arr.length - 1; i >= 0; i--) {
    inverse += arr[i];
}

console.log("Nombre inversé :", inverse);


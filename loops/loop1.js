const prompt = require("prompt-sync")();
let nombre = prompt("Donne un nombre : ");
for(i= 1; i<= 10; i++ ){
    console.log(`multiplication est : ${i}  `);
    for(a =1; a <= 10 ;a++){
        console.log(`${i} X ${a} = ${i*a}`);
    }
}

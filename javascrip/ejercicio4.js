const prompt = require('prompt-sync')();
let num = parseInt(prompt('Ingresa el primer número: '));

if (num % 2 === 0) {
    console.log(`El número ${num} es par.`);
} else {
    console.log(`El número ${num} es impar.`);
}
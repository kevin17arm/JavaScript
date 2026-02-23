const prompt = require('prompt-sync')();
let x = parseInt(prompt('Ingresa el primer número: '));
let y = parseInt(prompt('Ingresa el segundo número: '));

if (x > y) {
    console.log(`El primer número mayor es: ${x}`);
} else if (x < y) {
    console.log(`El primer número menor es: ${x}`);
} else {
    console.log(`Los números son iguales: ${x}`);
}
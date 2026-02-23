// Ejercicio 1: Leer dos números y visualizar el mayor

const prompt = require('prompt-sync')();

let numero1 = parseInt(prompt('Ingresa el primer número: '));
let numero2 = parseInt(prompt('Ingresa el segundo número: '));

if (numero1 > numero2) {
    console.log(`El mayor es: ${numero1}`);
} else if (numero2 > numero1) {
    console.log(`El mayor es: ${numero2}`);
} else {
    console.log(`Los números son iguales: ${numero1}`);
}

const prompt = require('prompt-sync')();

let a = parseInt(prompt('Ingresa el primer número: '));
let b = parseInt(prompt('Ingresa el segundo número: '));
let op = parseInt(prompt('Selecciona la operación: 1=Suma, 2=Resta, 3=Multiplicación, 4=División: '));

switch (op) {
    case 1:
        console.log(`La suma es: ${a + b}`);
        break;
    case 2:
        console.log(`La resta es: ${a - b}`);
        break;
    case 3:
        console.log(`La multiplicación es: ${a * b}`);
        break;
    case 4:
        if (b !== 0) {
            console.log(`La división es: ${a / b}`);
        } else {
            console.log('Error: No se puede dividir por cero');
        }
        break;
    default:
        console.log('Operación no válida');
}
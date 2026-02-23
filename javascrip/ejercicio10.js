const prompt = require('prompt-sync')();
let n1 = parseInt(prompt('Ingresa el primer número: '));
let n2 = parseInt(prompt('Ingresa el segundo número: '));

if (n1 % n2 === 0) {
    console.log(`${n2} es divisor de ${n1}`);
} else if (n2 % n1 === 0) {
    console.log(`${n1} es divisor de ${n2}`);
} else {
    console.log(`ninguno de los números es divisor del otro`);
}
const prompt = require('prompt-sync')();

let nota = parseInt(prompt('Ingresa la nota del estudiante: '));
if (nota >= 100) {
    console.log('Excelente');
} else {
    console.log('mala');
}
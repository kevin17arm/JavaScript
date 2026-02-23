const prompt = require('prompt-sync')();
let angulo = parseInt(prompt('Ingresa el ángulo: '));

if (angulo < 90) {
    console.log('El ángulo es agudo');
} else if (angulo === 90) {
    console.log('El ángulo es recto');
} else {
    console.log('El ángulo es obtuso');
}
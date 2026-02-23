const prompt = require('prompt-sync')();
let dia = parseInt(prompt('Ingresa el número del día de la semana (1-7): '));
let mes = parseInt(prompt('Ingresa el número del mes (1-12): '));
let año = parseInt(prompt('Ingresa el año: '));

let fecha = new Date(año, mes - 1, dia);
fecha.setDate(fecha.getDate() + 1);

console.log(`La fecha del día siguiente es: ${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`);

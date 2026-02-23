const prompt = require('prompt-sync')();
let distancia = parseInt(prompt('Ingresa la distancia en km: '));
let dias = parseInt(prompt('Ingresa el número de días: '));

let precio = distancia * 2.5;

if (dias < 7 && distancia > 800) {
    precio = precio * 0.7; // Aplicar descuento del 30%
}

console.log(`El precio del billete es: ${precio.toFixed(2)} euros`);
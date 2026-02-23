const prompt = require('prompt-sync')();

let peso = parseInt(prompt('Ingresa el peso en kg: '));

if (peso < 40) {
    console.log(`${peso} kg: El peso es bajo`);
} else if (peso <50) {
    console.log(` ${peso} kg: El peso está entre 40 y 50 kg`);
}else if (peso <60) {
    console.log(` ${peso} kg: El peso está entre 50 y 60 kg`);
} else {
    console.log(` ${peso} kg: obeso gordo`);
}

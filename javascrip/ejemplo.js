//let x =1;
//let y =2;
//let z = x%y;
//console.log(z); //1

let x = true;
let y = false;
//operador AND
console.log(x && x); //true
console.log(x && y); //false
console.log(y && x); //false
console.log(y && y); //false    
//operador OR
console.log(x || x); //true
console.log(x || y); //true
console.log(y || x); //true
console.log(y || y); //false 
//condicionales compuestas
let z =35;

if(z > 30){
    console.log("verdadero");
}else{
    console.log("falso");
}
// condicional aniada
var condicion = 2;
if(condicion === 1){
    console.log("1, por eso me ejecuto");
}else if(condicion === 2){
    console.log("2, por eso me ejecuto");
}else {
    console.log("no es 1 o 2, por eso me ejecuto");
}

//sentencia switch
var nombre = "";

// operador ternario
var descuento = true;
console.log("el pago son" ); // Sí, es mayor de edad

//conversion de tipos string a entero
let texto = "123";
let numero = parseInt(texto);
console.log(typeof texto);
console.log(typeof numero);

let
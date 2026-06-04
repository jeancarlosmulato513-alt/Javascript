let a, b;

let suma, resta, multiplicacion, div, residuo, potencia;

a = prompt("Ingrese el primer número:");
b = prompt("Ingrese el segundo número:");
a = parseFloat(a);
b = parseFloat(b);
c = a + b;
d = a - b;
suma = a + b;
resta = a - b;
mult = a * b;
div = a / b;
residuo = a % b;
potencia = a ** b;

console.log("La suma es: " + suma);
console.log("La resta es: " + resta);
console.log("La multiplicación es: " + mult);
console.log("La división es: " + div);
console.log("El residuo es: " + residuo);
console.log("La potencia es: " + potencia);

document.write("La suma es: " + suma + "<br>");
document.write("La resta es: " + resta + "<br>");
document.write("La multiplicación es: " + mult + "<br>");
document.write("La división es: " + div + "<br>");
document.write("El residuo es: " + residuo + "<br>");
document.write("La potencia es: " + potencia + "<br>");
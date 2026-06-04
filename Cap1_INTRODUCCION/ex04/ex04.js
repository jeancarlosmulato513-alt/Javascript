let nombre, edad, direccion, movil, email;

nombre = prompt("Ingrese su nombre completo:"); // se piden datos al usuario
edad = prompt("Ingrese su edad:");
direccion = prompt("Ingrese su dirección:");
movil = prompt("Ingrese su número de teléfono:");
email = prompt("Ingrese su correo electrónico:");

console.log("Tu nombre es:", nombre);
console.log("Tu edad es:", edad);
console.log("Tu dirección es:", direccion);
console.log("Tu número de teléfono es:", movil);
console.log("Tu correo electrónico es:", email);

document.write("Tu nombre es: " + nombre + "<br>");
document.write("Tu edad es: " + edad + "<br>"); 
document.write("Tu dirección es: " + direccion + "<br>");
document.write("Tu número de teléfono es: " + movil + "<br>");
document.write("Tu correo electrónico es: " + email + "<br>");
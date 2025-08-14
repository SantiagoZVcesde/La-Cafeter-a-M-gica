let nombre = prompt("Ingresa tu nombre");
let edad = prompt("Ingresa tu edad");

nombre = nombre ? nombre : "Mi mejor cliente";

function saludarCliente(nombre) {
    console.log(`¡Hola ${nombre}! Bienvenido a La Cafetería Mágica.`);
}

saludarCliente(nombre);


let producto1 = parseFloat(prompt("Café Mágico"));
let producto2 = parseFloat(prompt("Té Encantado"));

function precioTotalDosProductos(producto1, producto2){
    let total = producto1 + producto2;
    console.log("El precio total de los dos productos es: " + total);
    return total;
}

precioTotalDosProductos(producto1, producto2);



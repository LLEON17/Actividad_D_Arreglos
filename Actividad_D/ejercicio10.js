// a. Lista de colores favoritos
let colores = ["Azul", "Rojo", "Verde"];
alert("a) Arreglo\nColores: " + colores);

// b. Información completa de un estudiante
let estudiante = {
    nombre: "Luisa",
    edad: 20,
    programa: "ADSO",
    ficha: 2894567
};

alert(
    "b) Objeto\n" +
    "Nombre: " + estudiante.nombre +
    "\nEdad: " + estudiante.edad +
    "\nPrograma: " + estudiante.programa +
    "\nFicha: " + estudiante.ficha
);

// c. Precios de diferentes camisetas
let camisetas = [
    { nombre: "Blanca", precio: 45000 },
    { nombre: "Negra", precio: 50000 },
    { nombre: "Azul", precio: 55000 }
];

alert(
    "c) Arreglo\n" +
    camisetas[0].nombre + ": $" + camisetas[0].precio +
    "\n" + camisetas[1].nombre + ": $" + camisetas[1].precio +
    "\n" + camisetas[2].nombre + ": $" + camisetas[2].precio
);

// d. Descripción de un computador portátil
let computador = {
    marca: "Lenovo",
    procesador: "Intel Core i5",
    memoriaRAM: "16 GB",
    almacenamiento: "512 GB SSD"
};

alert(
    "d) Objeto\n" +
    "Marca: " + computador.marca +
    "\nProcesador: " + computador.procesador +
    "\nRAM: " + computador.memoriaRAM +
    "\nAlmacenamiento: " + computador.almacenamiento
);
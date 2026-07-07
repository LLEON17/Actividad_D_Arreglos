let productos = [
    {
        nombre: "Teclado",
        precio: 80000,
        disponibilidad: true
    },
    {
        nombre: "Mouse",
        precio: 40000,
        disponibilidad: true
    },
    {
        nombre: "Monitor",
        precio: 650000,
        disponibilidad: false
    }
];

for (let producto of productos) {
    alert(producto.nombre);
}
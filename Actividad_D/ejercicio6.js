let audifonos = {
    marca: "Sony",
    color: "Negro",
    tipo: "Inalámbricos",
    bateria: "20 horas"
};

for (let [clave, valor] of Object.entries(audifonos)) {
    alert(clave + ": " + valor);
}
let frutas = ["Manzana", "Pera", "Uva"];

frutas.unshift("Banano");
frutas.pop();

alert("Arreglo final: " + frutas);

for (let fruta of frutas) {
    alert(fruta);
}
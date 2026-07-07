let notas = [4.5, 3.8, 5.0, 4.2, 3.9, 4.8];

let suma = 0;

for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

let promedio = suma / notas.length;

alert("El promedio es: " + promedio);
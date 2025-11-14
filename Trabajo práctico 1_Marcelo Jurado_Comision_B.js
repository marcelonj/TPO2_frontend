/* Trabajo práctico 1 - Ejercicios de strings y arrays
Marcelo Jurado
Comisión B
*/

/* 
1. Calcular el área de un rectángulo
Escribe una función que reciba la longitud y el ancho de un rectángulo y devuelva su área.
La funcion no debe devolver un 
console.log() .
console.log() sino retornar un valor, llamaremos a la funcion dentro de un
La idea de esto es comprender que algunas funciones retornan un valor y otras simplemente hacen otras cosas, como
imprimir un mensaje por consola. Las que retornan algo, deberán incluir la palabra clave 
return . 
*/

function calcularAreaRectangulo(longitud, ancho){
    let area = longitud * ancho;
    return area;
}

console.log("Ejercicio 1");
console.log(calcularAreaRectangulo(5, 3));

/* ----------------------------------------------------- */
/*  
2. Contar palabras en una cadena
Escribe una función que reciba una cadena de texto (string) y devuelva la cantidad de palabras en la cadena. 
 */

function contarPalabras(frase){
    let frase_procesada = frase.split(" ");
    return frase_procesada.length;
}

console.log("Ejercicio 2");
console.log(contarPalabras("Humahuaca es un lugar copado"));

/* ----------------------------------------------------- */
/*  
3. Contar vocales en una cadena
Escribe una función que reciba una cadena y cuente el número de vocales.
 */

function contarVocales(frase){
    const vocales = ["a", "e", "i", "o", "u"];
    let contador = 0;
    array = Array.from(frase);
    array.forEach(letra => {        
        if(vocales.includes(letra.toLowerCase())){
            contador++;
        }
    });
    return contador;
}

console.log("Ejercicio 3");
console.log(contarVocales("JavaScript"));

/* ----------------------------------------------------- */
/*  
4. Encontrar el palíndromo
Escribe una función que reciba un string y devuelva true o false si el string es un palíndromo.
 */

function esPalindromo(palabra){
    let tam = palabra.length;
    let resultado = true;
    for (let i = 0; i < tam; i++) {
        let ultimo = tam - 1 - i;
        if(palabra[i] != palabra[ultimo]){
            resultado = false;
        }
    }
    return resultado;
}

console.log("Ejercicio 4");
console.log(esPalindromo("neuquen"));

/* ----------------------------------------------------- */
/*  
5. Crear un programa para convertir la edad de un perro a años humanos
Escribe una función que tome un valor de un usuario, utilizando una ventana emergente prompt y calcule la edad canina,
que equivale a 7 veces la edad humana.
Esta funcion no debe devolver un valor sino mostrar por consola un mensaje como el del ejemplo.
*/

function edadCanina(edad){
    console.log(`Tu perro tiene ${edad*7} años humanos`);
}

console.log("Ejercicio 5");
edadCanina(7);

/* ----------------------------------------------------- */
/*  
6. Convertir la primera letra de cada palabra en mayúscula
Escribe una función que reciba una cadena y convierta la primera letra de cada palabra en mayúscula.
*/

function capitalizarPalabras(frase){
    array = frase.split('');
    array[0] = array[0].toUpperCase();
    frase_procesada = array.join('');
    return frase_procesada;
}

console.log("Ejercicio 6");
console.log(capitalizarPalabras("hola mundo desde javascript"));

/* ----------------------------------------------------- */
/*  
7. Generar los primeros N números de la sucesión de Fibonacci
Escribe una función que tome un número n y devuelva los primeros n números de la sucesión de Fibonacci.
*/

function fibonacci(num){
    let array = Array();
    aux = 0;
    for (let i = 0; i < num; i++) {
        if(i <= 1){
            array.push(i)
        }
        else{
            array.push(array[i-1] + array[i-2])
        }
    }
    return array
}

console.log("Ejercicio 7");
console.log(fibonacci(5))

/* ----------------------------------------------------- */
/*  
8. Lista de Productos
*/

const productos = [
    { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
    { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
    { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
    { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
    { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

console.log("Ejercicio 8");
productos.forEach(producto => {
    console.log(producto.nombre + '\n' + '$' + producto.precio + '\n');
})

let nombres = productos.map((producto) => {
    return producto.nombre;
})

console.log(nombres);

let stock_mayor_a_veinte = productos.filter((producto) => {
    return producto.stock > 20;
})

console.log(stock_mayor_a_veinte);

let id_tres = productos.find((producto) =>{
    return producto.id == 3;
})

console.log(id_tres);

let total_inventario = productos.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.stock;
}, 0)

console.log(total_inventario);

/* ----------------------------------------------------- */
/*  
9. Estudiantes y Calificaciones
*/

const estudiantes = [
    { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
    { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
    { id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
    { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

console.log("Ejercicio 9");
estudiantes.forEach((estudiante) => {
    console.log(estudiante.nombre + " : " + estudiante.edad + " años.");    
})

function promedio(array){
    let suma_promedio = array.reduce((acumulador, elemento) => {
        return acumulador+elemento;
    },0)

return suma_promedio/array.length;
}

let nombre_promedio = estudiantes.map((estudiante) => {
    let prom = promedio(estudiante.calificaciones);
    return {'nombre':estudiante.nombre,'promedio':prom}
})

console.log(nombre_promedio);

let promedio_mayor_siete_punto_cinco = estudiantes.filter((estudiante) => {
    return promedio(estudiante.calificaciones) > 7.5
})

console.log(promedio_mayor_siete_punto_cinco);

let maria = estudiantes.find((estudiante) => {
    return estudiante.nombre == "María";
})

console.log(maria);

let edad_promedio = estudiantes.reduce((acumulador, estudiante) => {
    return acumulador + estudiante.edad / estudiantes.length
}, 0)

console.log(edad_promedio);

/* ----------------------------------------------------- */
/*  
10. Películas
*/

const peliculas = [
    { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
    { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
    { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
    { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
    { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

console.log("Ejercicio 10");
peliculas.forEach((pelicula) => {
    console.log(pelicula.titulo + " : " + pelicula.año);
})

let titulos_mayusculas = peliculas.map((pelicula) => {
    return pelicula.titulo.toUpperCase();
})

console.log(titulos_mayusculas);

let drama_ranking = peliculas.filter((pelicula) => {
    return pelicula.genero == "drama" && pelicula.rating > 8.5;
})

console.log(drama_ranking);

let estreno_dos_mil_catorce = peliculas.find((pelicula) => {
    return pelicula.año == 2014;
})

console.log(estreno_dos_mil_catorce);

let duracion_total = peliculas.reduce((acumulador, pelicula) =>{
    return acumulador + pelicula.duracion;
},0)

console.log(duracion_total);
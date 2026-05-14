function calcularPromedio() {
    let notas = [];
    let suma = 0;


    for (let i = 1; i <= 5; i++) {
        let entrada = prompt("Ingrese la nota Nro. " + i + " (entre 0 y 20):");
        
        // Convertir el texto ingresado a un número decimal
        let nota = parseFloat(entrada);

        // Validar que no esté vacío, sea un número válido y esté en el rango de 0 a 20
        if (isNaN(nota) || nota < 0 || nota > 20) {
            alert("Error: Por favor, ingrese una nota válida entre 0 y 20. Inténtelo de nuevo.");
            return; // Detiene la ejecución si hay un error
        }

        notas.push(nota);
        suma += nota;
    }

    // 2. Calcular el promedio
    let promedio = suma / 5;
    let estado = "";

    // 3. Evaluar el estado según la tabla de la imagen (image_87b3cc.png)
    if (promedio >= 18 && promedio <= 20) {
        estado = "Excelente";
    } else if (promedio >= 14 && promedio < 18) {
        // Usa < 18 para cubrir hasta 17.99
        estado = "Bueno";
    } else if (promedio >= 11 && promedio < 14) {
        // Usa < 14 para cubrir hasta 13.99
        estado = "Regular";
    } else if (promedio >= 0 && promedio < 11) {
        // Usa < 11 para cubrir hasta 10.99
        estado = "Malo";
    }

    alert(
        "--- RESULTADO ACADÉMICO ---\n\n" +
        "Notas ingresadas: " + notas.join(" | ") + "\n" +
        "Promedio final: " + promedio.toFixed(2) + "\n" +
        "Estado: " + estado
    );
}
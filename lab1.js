//Ejercicio 1: Conversión de Metros a Centímetros
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log("=== Conversión de Metros a Centímetros ===");

rl.question("Ingrese una cantidad en metros (entero o decimal): ", (inMetros) => {
  const metros = parseFloat(inMetros);

  if (isNaN(metros)) {
    console.log("\nEntrada inválida: debe ingresar un número.");
  } else {
    const centimetros = metros * 100;
    console.log("\n--- Resultados ---");
    console.log(`Entrada (m): ${metros}`);
    console.log(`Salida (cm): ${centimetros.toFixed(2)}`);
  }

  rl.close();
});



//Ejercicio 2: Promedio de 3 Notas}
const readline = require("readline");
 const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

 console.log("=== Promedio de 3 Notas ===");

 rl.question("Ingrese la nota 1: ", (n1) => {
  rl.question("Ingrese la nota 2: ", (n2) => {
    rl.question("Ingrese la nota 3: ", (n3) => {
      const nota1 = parseFloat(n1);
       const nota2 = parseFloat(n2);
      const nota3 = parseFloat(n3);

      if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        console.log("\nEntrada inválida: todas las notas deben ser números.");
      } else {
        const promedio = (nota1 + nota2 + nota3) / 3;
        console.log("\n--- Resultados ---");
        console.log(`Notas: ${nota1}, ${nota2}, ${nota3}`);
        console.log(`Promedio: ${promedio.toFixed(2)}`);
       }

       rl.close();
     });
   });
 });

//Ejercicio 3: Descuento del 15%
 const readline = require("readline");
 const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log("=== Descuento del 15% ===");

rl.question("Ingrese el precio del producto (decimal): ", (inPrecio) => {
  const precio = parseFloat(inPrecio);

  if (isNaN(precio)) {
    console.log("\nEntrada inválida: debe ingresar un número.");
  } else {
    const descuento = precio * 0.15;
    const total = precio - descuento;

    console.log("\n--- Resultados ---");
    console.log(`Precio del producto: $${precio.toFixed(2)}`);
    console.log(`Descuento (15%):    $${descuento.toFixed(2)}`);
    console.log(`Precio a pagar:     $${total.toFixed(2)}`);
  }

   rl.close();
});

//Ejercicio 4: Perímetro de un Rectángulo
 const readline = require("readline");
 const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

 console.log("=== Perímetro de un Rectángulo ===");

rl.question("Ingrese el ancho (a): ", (inAncho) => {
  rl.question("Ingrese el alto (h): ", (inAlto) => {
    const a = parseFloat(inAncho);
     const h = parseFloat(inAlto);

    if (isNaN(a) || isNaN(h)) {
      console.log("\nEntrada inválida: ancho y alto deben ser números.");
     } else {
      const perimetro = 2 * (a + h);
      console.log("\n--- Resultados ---");
       console.log(`Ancho (a): ${a}`);
       console.log(`Alto (h):  ${h}`);
       console.log(`Perímetro: ${perimetro.toFixed(2)}`);
    }

    rl.close();
   });
});

//Ejercicio 5: Cálculo de IVA (13%)
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log("=== Cálculo de IVA (13%) ===");

rl.question("Ingrese el precio del producto (decimal): ", (inPrecio) => {
  const precio = parseFloat(inPrecio);

  if (isNaN(precio)) {
    console.log("\nEntrada inválida: debe ingresar un número.");
  } else {
    const iva = precio * 0.13;
    const total = precio + iva;

    console.log("\n--- Resultados ---");
    console.log(`Precio del producto: $${precio.toFixed(2)}`);
    console.log(`IVA (13%):           $${iva.toFixed(2)}`);
    console.log(`Precio total:        $${total.toFixed(2)}`);
  }

  rl.close();
});
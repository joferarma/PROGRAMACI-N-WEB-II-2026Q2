import chalk from 'chalk';

// ===============================
// DATOS DEL ENVIO
// ===============================

// Peso del paquete en libras
const peso = 10;

// Distancia del envio en kilometros
const distancia = 250;

// ===============================
// COSTOS BASE
// ===============================

const costoBase = 50;

let recargoPeso = 0;
let recargoDistancia = 0;

// ===============================
// CALCULO POR PESO
// ===============================

// Si el peso supera 5 LB
if (peso > 5) {

    // Libras excedentes
    const librasExtra = peso - 5;

    // L20 por cada libra extra
    recargoPeso = librasExtra * 20;
}

// ===============================
// CALCULO POR DISTANCIA
// ===============================

// Si la distancia supera 50 km
if (distancia > 50) {

    // Kilometros excedentes
    const kmExtra = distancia - 50;

    // L10 por km adicional
    recargoDistancia = kmExtra * 10;
}

// ===============================
// COSTO TOTAL
// ===============================

const costoTotal =
    costoBase +
    recargoPeso +
    recargoDistancia;

// ===============================
// FECHA ESTIMADA DE ENTREGA
// ===============================

// 2 dias de procesamiento
const diasProcesamiento = 2;

// 1 dia por cada 100 km
const diasTransporte = Math.ceil(distancia / 100);

// Total de dias
const diasTotales =
    diasProcesamiento +
    diasTransporte;

// Fecha actual
const fechaActual = new Date();

// Fecha estimada
fechaActual.setDate(
    fechaActual.getDate() + diasTotales
);

// Formato YYYY-MM-DD
const fechaEntrega =
    fechaActual.toISOString().split('T')[0];

// ===============================
// MOSTRAR RESULTADOS
// ===============================

console.log(
    chalk.blue(`Costo base: L${costoBase}.00`)
);

console.log(
    chalk.yellow(`Recargo por peso: L${recargoPeso}.00`)
);

console.log(
    chalk.magenta(`Recargo por distancia: L${recargoDistancia}.00`)
);

console.log(
    chalk.green(`Costo total: L${costoTotal}.00`)
);

console.log(
    chalk.cyan(`Fecha estimada de entrega: ${fechaEntrega}`)
);
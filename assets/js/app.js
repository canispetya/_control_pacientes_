// Programa para registrar pacientes y calcular el peso promedio

function pedirEntero(mensaje, min = 0) {
    while (true) {
        const res = prompt(mensaje);
        if (res === null) continue;
        const n = parseInt(res, 10);
        if (!Number.isNaN(n) && n >= min) return n;
    }
}

function pedirFlotante(mensaje, min = 0) {
    while (true) {
        const res = prompt(mensaje);
        if (res === null) continue;
        const n = parseFloat(res.replace(',', '.'));
        if (!Number.isNaN(n) && n >= min) return n;
    }
}

function pedirTexto(mensaje) {
    while (true) {
        const res = prompt(mensaje);
        if (res !== null && res.trim() !== '') return res.trim();
    }
}

function promedioPeso(pacientes) {
    if (!Array.isArray(pacientes) || pacientes.length === 0) return 0;
    const suma = pacientes.reduce((acc, p) => acc + (Number(p.peso) || 0), 0);
    return suma / pacientes.length;
}

// Inicio: pedir cantidad de pacientes
const cantidadPacientes = pedirEntero('¿Cuántos pacientes atendió hoy? (ingrese un número entero >= 1)', 1);
const pacientes = [];

for (let i = 0; i < cantidadPacientes; i++) {
    const idx = i + 1;
    alert('Paciente ' + idx);
    const nombre = pedirTexto('Ingrese nombre del paciente:');
    const edad = pedirEntero('Ingrese edad del paciente (años):', 0);
    const peso = pedirFlotante('Ingrese peso del paciente [kg]:', 0);
    let sexo = pedirTexto('Ingrese sexo del paciente [M/F]:').toUpperCase();
    if (sexo !== 'M' && sexo !== 'F') sexo = 'Otro';

    pacientes.push({ nombre, edad, peso, sexo });
}

const promedio = promedioPeso(pacientes);

console.log('Pacientes registrados:');
console.table(pacientes);
console.log('El peso promedio de los pacientes es: ' + promedio.toFixed(2) + ' kg');
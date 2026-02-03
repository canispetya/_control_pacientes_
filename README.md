Control de Pacientes

Link GitHub: https://github.com/canispetya/_control_pacientes_.git

## Descripción

Pequeña aplicación web para registrar la cantidad de pacientes atendidos en el día, almacenar información básica (nombre, edad, peso y sexo) en una lista de objetos y calcular el peso promedio usando una función dedicada.

## Requisitos

- Navegador web moderno (Chrome, Edge, Firefox).

## Cómo usar

1. Abrir `index.html` en un navegador.
2. El script pedirá, mediante cuadros de diálogo, la cantidad de pacientes y los datos de cada uno.
3. Los resultados (lista de pacientes y peso promedio) se muestran en la consola del navegador. Abra las herramientas de desarrollo (F12) y vaya a la pestaña "Consola" para ver la salida.

## Archivos principales

- `index.html`: página principal que carga los recursos.
- `assets/js/app.js`: script principal que solicita datos, valida entradas, almacena pacientes en una lista de objetos y calcula el promedio con la función `promedioPeso`.

## Comportamiento

- El programa solicita la cantidad de pacientes atendidos en el día.
- Para cada paciente pide: nombre, edad, peso (kg) y sexo (M/F).
- Los pacientes se almacenan en una lista de diccionarios/objetos con las claves `nombre`, `edad`, `peso` y `sexo`.
- Se calcula el peso promedio usando la función `promedioPeso(pacientes)` y se muestra con dos decimales.

## Notas

- Las entradas se validan mínimamente (números no negativos, texto no vacío).
- Si desea probar sin cuadros de diálogo, puede adaptar `assets/js/app.js` para usar datos de prueba.
  Link GitHub: https://github.com/canispetya/_control_pacientes_.git

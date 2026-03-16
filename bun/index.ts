const inicio = performance.now();

const archivo = Bun.file('../data/estudiantes.csv');
const contenido = await archivo.text();
const lineas = contenido.trim().split('\n');

lineas.shift();

const resultados = [];
let aprobados = 0;
let reprobados = 0;

for (const linea of lineas) {
  const [nombre, n1, n2, n3] = linea.split(',');
  const nota1 = parseFloat(n1);
  const nota2 = parseFloat(n2);
  const nota3 = parseFloat(n3);
  const promedio = parseFloat(((nota1 + nota2 + nota3) / 3).toFixed(2));
  const estado = promedio >= 7.0 ? 'Aprobado' : 'Reprobado';

  if (estado === 'Aprobado') aprobados++;
  else reprobados++;

  resultados.push({ nombre, nota1, nota2, nota3, promedio, estado });
}

const fin = performance.now();
const tiempoMs = parseFloat((fin - inicio).toFixed(2));

const salida = {
  runtime: 'bun',
  tiempoMs,
  totalEstudiantes: resultados.length,
  aprobados,
  reprobados,
  resultados
};

await Bun.write('../output/resultado-bun.json', JSON.stringify(salida, null, 2));

console.log('Runtime: Bun');
console.log('Tiempo: ' + tiempoMs + ' ms');
console.log('Aprobados: ' + aprobados);
console.log('Reprobados: ' + reprobados);
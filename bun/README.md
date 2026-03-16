# Comparativa de Runtimes — Kevin Singo — Cordillera 2026

## Tabla Comparativa

| Criterio                    | Node.js           | Deno              | Bun               |
|-----------------------------|-------------------|-------------------|-------------------|
| Tiempo de ejecución (ms)    | 1.45              | 13.57             | 17.09             |
| Líneas de código            | 35                | 35                | 35                |
| Requiere package.json       | Sí                | No                | Opcional          |
| TypeScript nativo           | No                | Sí                | Sí                |
| Permisos explícitos         | No                | Sí (--allow-read) | No                |
| Dificultad config (1-10)    | 4                 | 6                 | 3                 |
| Syntax destacada            | require / fs      | Deno.readTextFile | Bun.file().text() |
| ¿Lo usarías en producción?  | Sí                | Sí                | Sí                |

## Reflexiones Finales

### 1. ¿Cuál runtime fue más fácil de configurar?
Bun fue el más fácil de configurar porque no requiere package.json obligatorio,
tiene TypeScript nativo sin configuración extra y su instalación es simple.
Node.js también es fácil pero requiere más archivos de configuración.
Deno fue el más complejo por sus permisos explícitos con flags como --allow-read.

### 2. ¿Qué diferencia de rendimiento encontraste?
Node.js fue el más rápido con 1.45 ms, seguido de Deno con 13.57 ms
y Bun con 17.09 ms para 1000 registros. Sorprendentemente Node.js ganó
en este caso, aunque para datasets más grandes como 100.000 registros
Bun suele ser más rápido por su motor optimizado.

### 3. Si mañana empiezas un proyecto nuevo, ¿cuál eliges?
Elegiría Node.js por su madurez, ecosistema npm gigante y soporte
a largo plazo garantizado. Aunque Bun es más moderno y rápido en
muchos casos, Node.js tiene más librerías, más documentación y
es el más usado en producción a nivel mundial.
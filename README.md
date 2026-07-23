# logica-programacion-1

Este proyecto es un programa desarrollado en JavaScript que solicita al usuario 3 números mediante la consola o ventanas emergentes, analiza cuáles son los números mayores, menores y centrales, los muestra ordenados de manera ascendente y descendente, e identifica si los valores ingresados son idénticos.

## Requisitos y Configuración para Consola (Node.js)

Para poder ejecutar la función `prompt()` directamente en tu terminal de computación utilizando Node.js, es mandatorio instalar un módulo externo que simule la entrada de datos, ya que Node no incluye interfaces gráficas por defecto.

### Pasos para la instalación:

1. Asegúrate de tener instalado **Node.js** en tu equipo.
2. Abre la terminal dentro de la carpeta del proyecto (`logica-programacion-1`).
3. Inicializa el gestor de paquetes si no lo has hecho:
   ```bash
   npm init -y
   ```
4. Instala la dependencia necesaria ejecutando el siguiente comando:
   ```bash
   npm install prompt-sync
   ```
5. Descomenta la primera línea de tu archivo de JavaScript para importar la librería:
   ```javascript
   const prompt = require('prompt-sync')();
   ```

## Ejecución del Programa

Para correr y probar tu script en consola de comandos, escribe en tu terminal:

```bash
node script.js
```

## Pruebas Soportadas
El programa analiza correctamente redundancias y escenarios con números duplicados o desordenados como se muestra en los criterios de aceptación:

* **Entrada:** `4, 4, 2` -> **Salida:** `4, 4, 2` y `2, 4, 4`
* **Entrada:** `4, 2, 4` -> **Salida:** `4, 4, 2` y `2, 4, 4`
* **Entrada:** `2, 4, 4` -> **Salida:** `4, 4, 2` y `2, 4, 4`
* **Entrada:** `7, 7, 7` -> **Salida:** Mensaje indicando que los números son iguales.
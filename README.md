# Pulso Abierto · Módulo 4
José Contrera · Programación Web

Usar Node 22.18 o superior. Desde la carpeta del proyecto:

- `npm ci` instala las dependencias del archivo de bloqueo.
- `npm run dev` inicia Vite. Abrir la URL que imprime la terminal.
- `npm test` ejecuta las pruebas de Node y Vitest con respuestas simuladas.
- `npm run lint` revisa el código. `npm run build` verifica tipos y genera dist.
- `npm run preview` sirve la compilación localmente.

Consultar precios con el formulario vacío para ver las tres monedas. El modo real requiere conexión a CoinGecko. Abrir /?pruebas=1 para ensayar estados controlados. Marcar Bitcoin, recargar, entrar al detalle, quitar la marca y recargar. La clave pulso-favoritos del almacenamiento local conserva los identificadores por origen.

## Aplicación y tecnologías

Pulso Abierto consulta Bitcoin, Ethereum y Solana en USD con la API pública de CoinGecko. Permite filtrar, navegar al detalle y guardar favoritas en el navegador. Utiliza React, TypeScript, Vite, React Router, Zustand y Zod. Las pruebas usan Node, Vitest y Testing Library.

## Mantenimiento

ResultsList buscaba cada cotización de nuevo por identificador al renderizarla. Ahora lee el precio directamente del elemento cuando contiene la propiedad price. Las tarjetas iniciales reciben null y un precio de cero sigue siendo válido. Se comprobaron las tarjetas con y sin datos, las pruebas y la compilación.

## Publicación

Importar la raíz del repositorio en Vercel con el perfil Vite. vercel.json define el comando npm run build, la salida dist y la reescritura de /criptomonedas/:id para admitir recargas directas. No se requieren variables de entorno.

URL pública pendiente de asignación por Vercel.

## Verificación final

- Fecha local de verificación: 8 de diciembre de 2026.
- npm run test: 12 pruebas de Node y 5 de Vitest aprobadas. ESLint sin errores.
- npm run build: compilación correcta. npm run preview: comprobado en Chromium a 390 y 1440 px.
- Se verificaron validación, consulta, detalle, regreso y persistencia tras recargar. Se usaron datos simulados y una respuesta real obtenida por HTTP y reproducida en el navegador. La solicitud directa desde Chromium devolvió ERR_EMPTY_RESPONSE.
- Código alojado en [GitHub](https://github.com/josecanaya/pulso-teclab). Pendientes: despliegue en Vercel y comprobación pública con conexión directa.

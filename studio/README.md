# Panel de contenido (Sanity)

Desde aquí se editan el CV, los cursos, los proyectos, las herramientas y los textos de Inicio y Sobre mí. Los cambios publicados aparecen en el sitio en uno o dos minutos, sin volver a desplegarlo.

## Configuración inicial (una sola vez)

Requiere Node.js 22.21 o superior. Ejecuta todo dentro de `studio/`:

1. `npm install`
2. `npx sanity login`
3. Crea un proyecto en [sanity.io/manage](https://www.sanity.io/manage) con un dataset **público** llamado `production`.
4. Copia el Project ID en `studio/project.ts` y en `portafolio-judith/src/content/sanityConfig.ts`.
5. Permite que el sitio lea el contenido:
   ```bash
   npx sanity cors add https://aguisprojects.vercel.app --no-credentials
   npx sanity cors add http://localhost:5173 --no-credentials
   ```
6. `npm run seed` carga el contenido actual. No sobrescribe secciones que ya existan.
7. `npm run deploy` publica el panel en una dirección `*.sanity.studio`.

## Español e inglés

Cada texto que se traduce tiene dos campos: (inglés) y (español). Si el de español está vacío, el sitio muestra el de inglés.

`npm run translate` llena los campos en español que estén vacíos con la traducción inicial. No cambia ningún texto que ya exista y, al final, muestra los que falta traducir a mano. Ejecútalo después de `npm run deploy`, para que el panel ya tenga los campos nuevos.

## Desarrollo

- `npm run dev` abre el panel en `http://localhost:3333`.
- Si cambias los campos en `schemaTypes/`, actualiza también la consulta de `portafolio-judith/src/content/loadContent.ts` y vuelve a ejecutar `npm run deploy`.
- Si Sanity no responde, el sitio muestra el contenido de `portafolio-judith/src/content/defaults.ts`.

# Polla Mundial 2026 — MES de Occidente

Aplicación web real (con su propio link) para que todos los trabajadores de
MES de Occidente entren desde su celular o computador, hagan sus pronósticos
del Mundial 2026, vean la tabla de posiciones en vivo y consulten los premios.

Los datos **nunca se borran**: viven en una base de datos en la nube
(Supabase), no en el navegador de nadie.

---

## Qué necesitas antes de empezar

1. Una cuenta gratis en **Supabase** → https://supabase.com (la base de datos)
2. Una cuenta gratis en **Vercel** → https://vercel.com (donde vive la app)
3. Una cuenta gratis en **GitHub** → https://github.com (para subir el código)

Los tres son gratis para este uso. Todo el proceso toma entre 15 y 20 minutos
la primera vez.

---

## Paso 1 — Crear la base de datos en Supabase

1. Entra a https://supabase.com y crea una cuenta (puedes usar tu cuenta de Google).
2. Click en **"New project"**.
   - Nombre: `polla-mundial-mes` (o el que quieras)
   - Contraseña de base de datos: genera una y guárdala en un lugar seguro
   - Región: la más cercana a Colombia (ej. South America - São Paulo)
3. Espera 1-2 minutos a que el proyecto se cree.
4. En el menú izquierdo, ve a **SQL Editor**.
5. Abre el archivo `supabase-schema.sql` (incluido en esta carpeta), copia
   **todo** su contenido, pégalo en el editor de Supabase y dale click a **Run**.
   - Esto crea las tablas: `matches`, `predictions`, `premios`.
6. Ahora abre el archivo `supabase-seed-matches.sql`, copia todo su contenido,
   pégalo en una nueva consulta del SQL Editor, y dale click a **Run**.
   - Esto carga los 72 partidos de la fase de grupos del Mundial 2026.
7. Ve a **Settings → API** (en el menú izquierdo). Ahí vas a ver dos datos
   que necesitas para el siguiente paso:
   - **Project URL** (algo como `https://abcdefgh.supabase.co`)
   - **anon public key** (una clave larga que empieza con `eyJ...`)

Guarda esos dos valores, los necesitas en el Paso 3.

---

## Paso 2 — Subir el código a GitHub

1. Entra a https://github.com y crea una cuenta si no tienes.
2. Crea un repositorio nuevo (botón verde **"New"**):
   - Nombre: `polla-mundial-mes`
   - Puede ser público o privado, como prefieras
   - No marques ninguna casilla de inicializar con README
3. Sube esta carpeta completa al repositorio. La forma más fácil sin usar
   la terminal:
   - En la página del repositorio recién creado, click en
     **"uploading an existing file"**
   - Arrastra todos los archivos y carpetas de este proyecto
     (excepto `node_modules` y `.next` si existieran — no deberían estar aquí)
   - Click en **"Commit changes"**

---

## Paso 3 — Desplegar en Vercel

1. Entra a https://vercel.com y crea una cuenta (puedes usar tu cuenta de GitHub
   directamente, así quedan conectadas automáticamente).
2. Click en **"Add New... → Project"**.
3. Selecciona el repositorio `polla-mundial-mes` que acabas de subir.
4. Antes de hacer click en "Deploy", abre la sección **"Environment Variables"**
   y agrega estas tres variables (los valores del Paso 1 y una clave que tú
   elijas):

   | Nombre                          | Valor                                  |
   |----------------------------------|------------------------------------------|
   | `NEXT_PUBLIC_SUPABASE_URL`      | la Project URL de Supabase               |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | la anon public key de Supabase           |
   | `ADMIN_PASSWORD`                | la clave que quieras usar como admin     |

5. Click en **"Deploy"**. Espera 1-2 minutos.
6. ¡Listo! Vercel te da un link como `https://polla-mundial-mes.vercel.app`.
   Ese es el link que comparten todos los trabajadores.

---

## Cómo lo usan los trabajadores

- Entran al link, escriben su nombre una sola vez, y ya pueden pronosticar.
- La próxima vez que entren desde el mismo celular o computador, el sistema
  los recuerda automáticamente (no hace falta volver a escribir el nombre).
- Sus pronósticos y los de todos los demás quedan guardados para siempre en
  la base de datos — cerrar la pestaña, apagar el celular, o que pase el
  tiempo no borra nada.

## Cómo entras tú como administradora

- Ve a `https://tu-link.vercel.app/admin`
- Ingresa la clave que pusiste en `ADMIN_PASSWORD`
- Ahí registras los resultados reales de cada partido (los puntos de todos
  se recalculan automáticamente) y agregas o quitas premios.

---

## Sistema de puntos

- **Resultado exacto**: 5 puntos
- **Aciertas quién gana (o el empate), sin el marcador exacto**: 2 puntos
- **No aciertas**: 0 puntos

---

## Actualizaciones futuras

Cuando quieras cambiar algo del diseño o agregar la fase eliminatoria del
Mundial (dieciseisavos en adelante), edita los archivos correspondientes y
sube los cambios de nuevo a GitHub — Vercel vuelve a desplegar la app
automáticamente en 1-2 minutos.

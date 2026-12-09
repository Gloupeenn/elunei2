# Elunei — portal comunitario

Maqueta responsive para publicar en GitHub Pages. Incluye portada, atlas, calendario, justicia, lore, foro, diario y consejo/legado.

## 1. Publicar en GitHub Pages
1. Creá un repositorio público llamado `elunei`.
2. Subí `index.html`, `style.css`, `app.js` y `supabase-schema.sql` (el README también).
3. En GitHub: **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
4. Esperá la URL que muestra GitHub Pages.

GitHub Pages aloja el frontend estático. No ejecuta una base de datos ni código privado del servidor.

## 2. Conectar la base de datos
La maqueta está preparada para Supabase:
1. Creá un proyecto en Supabase.
2. Abrí **SQL Editor** y ejecutá todo `supabase-schema.sql`.
3. En **Project Settings → API**, copiá Project URL y la clave `anon` / publishable.
4. Pegalas en `app.js` en `SUPABASE_URL` y `SUPABASE_ANON_KEY`.
5. En Authentication → URL Configuration agregá la URL de GitHub Pages como Site URL y Redirect URL.

La clave pública/anon puede estar en el frontend si las políticas RLS están bien configuradas. **Nunca pongas `service_role` en GitHub ni en JavaScript público.**

La maqueta muestra datos de ejemplo cuando no está configurada la conexión. Con Supabase configurado, carga eventos, publicaciones, noticias y staff publicados desde las tablas. Los formularios de envío completos y el panel de moderación son la siguiente etapa de desarrollo; el esquema ya deja las propuestas en estado `pending`.

## 3. Fotos sin llenar la base de datos
No guardes fotos como filas/base64 en Postgres. Usá almacenamiento de objetos:
- **Supabase Storage**: las imágenes van a un bucket; Postgres guarda solo la ruta/URL y algunos metadatos.
- Alternativa: Cloudinary, que optimiza y transforma imágenes y entrega versiones livianas.

Para Elunei recomiendo Supabase Storage, así mantenés autenticación, base de datos y archivos en el mismo proyecto. Antes de subir, el navegador puede redimensionar imágenes grandes y convertirlas a WebP/JPEG. Poné límites de tamaño y cantidad (por ejemplo 1–2 MB por imagen), y moderación para las imágenes del foro. El almacenamiento de archivos tiene cuotas y puede tener costo según el plan.

## 4. Próximos pasos recomendados
- Cargar el mapa real del mundo (imagen exportada o mapa interactivo).
- Reemplazar naciones, jueces, staff y crónicas de ejemplo por datos reales.
- Crear formularios autenticados para proponer eventos, iniciar juicios, publicar en el foro y enviar noticias.
- Crear panel de administración protegido por roles para aprobar/rechazar envíos.
- Configurar un bucket `community-images` privado o público según el caso, con políticas de Storage.
- Cambiar skins de ejemplo por nombres reales de Minecraft.

## Nota de seguridad
El foro público necesita moderación, límites de frecuencia y reglas claras. No uses escritura anónima abierta en tablas públicas. No compartas secretos de servidor desde el navegador.

## Rediseño visual Minecraft

La versión rediseñada usa capturas de construcciones de Minecraft como fondos e imágenes externas. Si alguna imagen deja de cargar, reemplazá su URL en `style.css` por una imagen propia del servidor. Las imágenes de muestra provienen de galerías de la comunidad:
- [TanukiCraft / aldea de cerezos](https://www.planetminecraft.com/server/tanukicraft/)
- [HF Personalité / aldea medieval](https://www.curseforge.com/minecraft/modpacks/hf-personalite/gallery)
- [Cherry Japanese Village](https://www.planetminecraft.com/project/the-blossom-watch/)
- [Fantasy Fall](https://www.planetminecraft.com/project/medieval-fantasy-castle-2575868/)
- [Briar Patch 2](https://www.curseforge.com/minecraft/modpacks/briar-patch-2)

Las URLs son externas: para garantizar disponibilidad a largo plazo, descargá únicamente imágenes cuyo uso tengas permitido y alojalas en el repositorio o en un servicio de imágenes.

# Derma Pet — Landing page estática

Archivos: `index.html`, `styles.css`, `script.js`, `assets/img/`. Sin build, sin backend, sin variables de entorno.

## Qué debes reemplazar
- **Logo oficial:** `assets/img/logo-placeholder.svg` (reemplaza el archivo o cambia el `src` en `index.html`).
- **Fotos reales:** cada archivo de `assets/img/` es un marcador con el mismo nombre de la sección (hero, peluqueria-canina, antes, despues…). Sube tu foto (JPG/WebP, máx. ~200 KB) y actualiza el `src` en `index.html`.
- **Facebook:** el botón apunta a una búsqueda de "Vet Derma Pet". Cambia el enlace por la URL exacta de tu página.
- **Precios y horarios:** edita el texto en `index.html` y los turnos en `script.js` (función `slots`).

## Probar en tu computadora
Abre `index.html` en el navegador.

## Subir a GitHub
1. Crea una cuenta en github.com y pulsa **New repository** (nombre: `derma-pet`, público o privado).
2. Pulsa **uploading an existing file**, arrastra TODO el contenido de esta carpeta (incluida `assets`) y pulsa **Commit changes**.
   (Con Git: `git init && git add . && git commit -m "Derma Pet" && git branch -M main && git remote add origin URL_DEL_REPO && git push -u origin main`)

## Publicar en Vercel (plan gratuito)
1. Entra a vercel.com e inicia sesión con GitHub.
2. **Add New → Project** → elige el repositorio `derma-pet` → **Import**.
3. **Framework Preset: Other**. Deja vacíos Build Command y Output Directory.
4. Pulsa **Deploy**. En ~1 minuto tendrás una URL `*.vercel.app`.
5. Cada cambio que subas a GitHub se publica solo.

## Página de reserva
`reservar.html` + `reservar.js`: el cliente elige servicio, fecha/hora, datos de la mascota (nombre, especie, edad, esterilizado, tamaño, vacunas), productos de interés y sus datos; al final pulsa «Reservar por WhatsApp». Los botones de la página principal ya enlazan aquí con el servicio o producto elegido.

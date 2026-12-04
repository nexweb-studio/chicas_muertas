# Chicas muertas · Archivo documental interactivo

Proyecto web educativo y documental basado en *Chicas muertas* (2014), de Selva Almada.
Incluye portada, pizarrón de investigación con hilos rojos, tres expedientes, línea de tiempo (con comparación de casos),
mapa de Argentina con distancias, contexto histórico, capítulos, objetos simbólicos, investigación guiada, cierre y pie legal.

Desarrollo: Lautaro Vallejos · 2026.

## Tecnología

Sitio estático en HTML, CSS y JavaScript sin paso de compilación y sin dependencias de npm.
Se evitó React u otras bibliotecas porque el proyecto original ya funcionaba como sitio estático y no las necesita.
Único componente externo: [Leaflet 1.9.4](https://leafletjs.com/) (mapa), cargado desde cdnjs, y los mosaicos de OpenStreetMap.

## Requisitos

- Un navegador moderno (Chrome, Edge, Firefox, Safari).
- Para correrlo en local: Node.js 18+ **o** Python 3 (cualquiera de los dos, solo para servir los archivos).
- Conexión a internet para el mapa, las tipografías (Google Fonts) y Leaflet. Sin conexión el sitio sigue funcionando y el mapa muestra un esquema de respaldo con las mismas distancias.

## Instalación y ejecución

```bash
# no hay nada que instalar
npm start              # sirve el sitio en http://localhost:8080  (usa npx http-server)
# o bien
npm run start:python   # python3 -m http.server 8080
npm run check          # verifica la sintaxis de js/app.js
```

Abrirlo con doble clic sobre `index.html` también funciona, salvo la función «Compartir cita», que necesita un servidor
porque el navegador bloquea exportar imágenes desde archivos locales.

## Estructura

```
index.html        estructura de la página
css/styles.css    estilos (incluye los estilos mínimos de Leaflet)
js/app.js         toda la lógica: pizarrón, sonido, expedientes, línea de tiempo, mapa, investigación
img/              imágenes (JPEG comprimidas)
robots.txt        indicaciones para buscadores
```

## Configuración del mapa

- **Datos:** el objeto `GEO` en `js/app.js` contiene las localidades y coordenadas representativas del centro de cada una
  (San José, Entre Ríos; Presidencia Roque Sáenz Peña, Chaco; Villa María, Córdoba). Son aproximadas: no ubican domicilios ni lugares exactos.
- **Mosaicos:** `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (gratuito, sin clave). Para mucho tráfico conviene un proveedor propio; ver la
  [política de uso de mosaicos de OSM](https://operations.osmfoundation.org/policies/tiles/). No hay claves ni credenciales en el código.
- **Leaflet sin CDN:** descargá Leaflet 1.9.4, copiá `leaflet.js` a `js/` y cambiá la etiqueta `<script src="https://cdnjs...">` del `<head>`.
- **Distancias:** línea recta (fórmula de Haversine). No se calculan distancias por carretera porque no hay un servicio confiable integrado.

## Publicación

Es un sitio estático: subí la carpeta completa a cualquier hosting estático (GitHub Pages, Netlify, Cloudflare Pages, etc.).
Si lo servís desde una subcarpeta, las rutas son relativas y funcionan igual.

## Criterios de contenido

- No se inventan datos: cada hecho indica su certeza (**documentada**, **aproximada**, **no confirmada**).
- Las conexiones del pizarrón se distinguen entre documentadas (hilo continuo) e interpretativas (hilo punteado).
- Las imágenes son ilustrativas y no representan a las víctimas.
- Fuentes y bibliografía: ver la sección «Fuentes» del sitio y el pie de página.

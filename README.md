# El Olivo Azul

Web de un restaurante ficticio de cocina griega de autor. Proyecto de las PEC 1 y 2 de **M4.257 Herramientas HTML y CSS** (Máster Universitario en Desarrollo de Sitios y Aplicaciones Web, UOC).

**Web publicada:** https://el-olivo-azul.netlify.app

Se publica en Netlify con despliegue continuo: cada push a `main` ejecuta `npm run build` y publica la carpeta `dist`.

## Requisitos

- Node.js 20 o superior (incluye npm)

## Instalación y uso

```bash
npm install      # instala las dependencias
npm start        # servidor de desarrollo en http://localhost:1234
npm run build    # versión de producción en dist/
```

| Script | Qué hace |
|---|---|
| `npm start` | Borra `dist` y `.parcel-cache` y arranca el servidor de desarrollo con recarga automática |
| `npm run build` | Borra `dist` y `.parcel-cache` y genera la versión de producción (minificada y compatible con navegadores antiguos) |
| `npm run clean` | Solo borra `dist` y `.parcel-cache` |
| `npm run crop` | Genera los recortes de la foto destacada de cada detalle (cuadrado y 2:1) |

## Páginas

| URL | Contenido |
|---|---|
| `/` | Portada |
| `/categoria` | Carta con todos los platos y filtro por tipo |
| `/det1` | Detalle: musaka |
| `/det2` | Detalle: souvlaki |
| `/restaurante` | El restaurante y su horario |
| `/reservas` | Formulario de reserva (demostración, no envía datos) |
| `/links` | Fuentes, créditos y uso de inteligencia artificial |

## Estructura

```
src/
├── index.html          portada
├── categoria/ det1/ det2/ restaurante/ reservas/ links/
├── partials/           bloques HTML reutilizables (head, cabecera, pie, tarjeta de plato, vídeo)
├── scss/               estilos en Sass por capas
│   ├── abstracts/      variables y mixins
│   ├── base/           reset y tipografía
│   ├── layout/         contenedor, cabecera y pie
│   ├── components/     botón, tarjeta, carrusel, filtro, galería, vídeo, tabla, formulario…
│   └── pages/          estilos propios de cada página
├── js/                 módulos: menú, carrusel, filtro y formulario
└── img/                imágenes originales (JPG y PNG)
scripts/
└── crop-featured.mjs   recortes de la foto destacada con sharp
```

## Imágenes

En `src/img` solo están los originales. Parcel los optimiza con **sharp** al compilar:

- `sharp.config.json` fija la calidad por formato: JPG 80, WebP 75 y AVIF 50.
- En el HTML, los parámetros de la URL piden cada variante: `foto.jpg?as=avif&width=600`.
- Cada foto va en un `<picture>` con fuentes AVIF y WebP y el JPG como respaldo.
- Los sellos del logo se sirven solo en PNG: sharp los reduce a paleta y pesan menos que en WebP.

Técnicas responsive que se usan:

| Técnica | Dónde |
|---|---|
| Cambio de tamaño (`srcset` con `w` y `sizes`) | portada, galerías y tarjetas de plato |
| Cambio de densidad (`srcset` con `1x`, `2x`, `3x`) | sello del logo en cabecera y pie |
| Dirección de arte (`<source media>`) | foto destacada de `/det1` y `/det2`: cuadrada en móvil, 4:3 en tableta y 2:1 en escritorio |

## Herramientas

- **Parcel** como empaquetador, con **Sass** y **PostHTML** (`posthtml-include`) para los parciales HTML.
- **Swiper** para el carrusel de la portada.
- **Browserslist** para que la versión publicada funcione también en navegadores antiguos.

## Créditos

Las fuentes del contenido, las licencias de terceros y el uso de inteligencia artificial están detallados en la página `/links`.

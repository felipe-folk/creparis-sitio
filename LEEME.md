# Sitio Creparís

Sitio propio que reemplaza al de Wix (creparis.mx). HTML + CSS sencillo, sin programas extra.

## Dónde se cambia cada cosa

| Quiero cambiar…                         | Archivo              |
|-----------------------------------------|----------------------|
| Precios, platillos, bebidas, fotos menú | `datos/menu.js`      |
| Sucursales, teléfonos, redes, aviso     | `datos/sitio.js`     |
| Colores y tipografías                   | `css/estilos.css` (arriba, en `:root`) |
| Textos de Home, Historia, Eventos, etc. | el `.html` de cada página |

## Carpetas

- `img/` fotos optimizadas para web
- `video/` loop de portada (16 s, 720p)
- `_wix-original/` respaldo de todo lo descargado de Wix (no se publica)

## Publicación (pendiente)

GitHub → Netlify (los formularios de Eventos y Únete usan Netlify Forms) → dominio en Ionos apuntando a Netlify.

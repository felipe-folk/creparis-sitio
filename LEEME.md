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

## Publicación

- El sitio vive en GitHub (`felipe-folk/creparis-sitio`, rama `main`) y se publica con GitHub Pages en www.creparis.mx.
- Publicar = guardar el cambio en `main` (commit + push). GitHub lo pone en línea en 1–2 minutos.
- Formularios de Eventos y Únete: FormSubmit → operacion@folk.mx.
- DNS en Ionos: A @ y www → 185.199.108.153; MX Google (no tocar).

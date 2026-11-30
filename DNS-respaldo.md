# Respaldo DNS de creparis.mx (tomado el 30 nov 2026)

Hoy el dominio está registrado en Ionos, pero sus DNS los administra Wix (ns4/ns5.wixdns.net).
Al salir de Wix hay que volver a crear estos registros, si no **se cae el correo de Google**.

## Correo (Google Workspace): conservar tal cual

| Tipo | Nombre | Valor | Prioridad |
|------|--------|-------|-----------|
| MX  | @ | aspmx.l.google.com | 10 |
| MX  | @ | alt1.aspmx.l.google.com | 20 |
| MX  | @ | alt2.aspmx.l.google.com | 30 |
| MX  | @ | alt3.aspmx.l.google.com | 40 |
| MX  | @ | alt4.aspmx.l.google.com | 50 |
| TXT | @ | v=spf1 include:_spf.google.com ~all | |
| TXT | @ | google-site-verification=9UVHr9gx3e8Pxrq4jGvt3R1qCvBlC6niwdc5_3D5Z78 | |

## Sitio web: estos se reemplazan (hoy apuntan a Wix)

| Tipo | Nombre | Valor actual (Wix) |
|------|--------|--------------------|
| A     | @   | 185.230.63.171 / .186 / .107 |
| CNAME | www | cdn3.wixdns.net |

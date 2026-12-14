# Configuración de Nginx

Copia de los archivos de Nginx del servidor, tal y como están en producción. El
repositorio no los instala: si cambias uno, cámbialo también en el servidor
(ver [Aplicar un cambio](#aplicar-un-cambio)) y al revés, para que no se
separen.

| Archivo                 | En el servidor                              |
| ----------------------- | ------------------------------------------- |
| `dcerdan.es.conf`       | `/etc/nginx/sites-available/dcerdan.es`     |
| `security-headers.conf` | `/etc/nginx/snippets/security-headers.conf` |
| `deny-hidden.conf`      | `/etc/nginx/snippets/deny-hidden.conf`      |

Los dos _snippets_ los comparte la API de Kudos (`api.kudos.dcerdan.es`): un
cambio en ellos afecta a los dos sitios.

## Qué hace cada regla

**Cabeceras.** Las de seguridad (`security-headers.conf`) y la CSP
([`docs/content-security-policy.md`](../../docs/content-security-policy.md))
van en el bloque `server`. Ningún `location` lleva `add_header`: en Nginx, un
solo `add_header` dentro de un `location` anula todos los heredados del
`server`, y esas respuestas se quedarían sin CSP. La caché se pone con
`expires`, que no tiene ese problema.

**HSTS.** Un año, sin `includeSubDomains`: así no obliga a usar HTTPS en
subdominios que no estén en este servidor.

**Compresión.** `gzip` está activo en `nginx.conf`, pero por defecto solo
comprime `text/html`. `gzip_types` añade JS, CSS, SVG, JSON y XML. El bundle de
JS pasa de unos 365 KB a unos 115 KB.

**Rutas.** Nginx elige el `location` así: primero las coincidencias exactas
(`=`), después el prefijo más largo y, si ese prefijo no lleva `^~`, las
expresiones regulares en el orden del archivo.

| Ruta                                         | Respuesta                   | Caché        |
| -------------------------------------------- | --------------------------- | ------------ |
| `/` (la raíz)                                | 301 a `/es`                 | —            |
| `/assets/…` (archivos de Vite con hash)      | El archivo o 404            | 1 año        |
| Imágenes y fuentes (`.jpg`, `.png`, `.svg`…) | El archivo o 404            | 7 días       |
| Otros archivos (`.pdf`, `.txt`, `.xml`…)     | El archivo o 404            | 1 hora       |
| `/index.html`                                | `index.html`                | No se cachea |
| Cualquier otra ruta (`/en/projects`…)        | `index.html` (React Router) | No se cachea |

- La raíz redirige siempre a `/es` (la versión `x-default`), con sus
  parámetros. Antes la decidía React por el idioma del navegador: Googlebot,
  en inglés, acababa en `/en` y Google indexaba `/` como una página duplicada.
  Quien tenga el navegador en inglés cambia de idioma con el selector. La ruta
  `/` de React se queda para el entorno local.
- `^~ /assets/` evita que los assets entren en las expresiones regulares, que
  les quitarían el año de caché.
- Las expresiones regulares devuelven 404 si el archivo no existe. Sin ellas, la
  regla de la SPA respondía con `index.html` y un 200 a cualquier imagen o PDF
  que faltara.
- Las páginas que no existen (`/no-existe`) siguen dando 200 con la página 404
  de la web: para que dieran 404, Nginx tendría que conocer la lista de rutas.
- `deny-hidden.conf` devuelve 404 a cualquier ruta con un punto al principio de
  un segmento (`/.git/config`), salvo `/.well-known/`.

**Dominios.** `https://www.dcerdan.es` redirige con un 301 a `https://dcerdan.es`
con la misma ruta, para que cada página tenga una sola URL. Por HTTP, los dos
dominios redirigen a `https://dcerdan.es` en un solo salto.

**HTTP/2.** Va en los `listen` del bloque principal. En Nginx 1.24 se activa por
puerto, así que también lo usan los demás sitios del puerto 443 (la API de
Kudos). El bloque de `www` no repite `http2`: con él, Nginx avisa de que se
redefinen las opciones del puerto.

Las líneas `# managed by Certbot` las escribió Certbot. Se pueden editar, pero
después hay que comprobar que la renovación sigue funcionando (paso 4 de abajo).

## Aplicar un cambio

Hace falta `sudo` en el servidor, que pide contraseña: estos pasos los hace el
dueño del repositorio.

1. Sube el archivo a una carpeta temporal:

   ```bash
   scp deploy/nginx/dcerdan.es.conf vps:/tmp/dcerdan.es
   ```

2. En el servidor (`ssh -t vps`), guarda una copia de lo actual y pon el nuevo.
   La copia va en `~/backups` y no junto al original: Nginx carga todo lo que
   hay en `sites-enabled/`.

   ```bash
   sudo cp -p /etc/nginx/sites-available/dcerdan.es ~/backups/dcerdan.es.nginx.bak-$(date +%Y%m%d-%H%M%S)
   sudo install -m 644 -o root -g root /tmp/dcerdan.es /etc/nginx/sites-available/dcerdan.es
   ```

3. Comprueba la sintaxis y recarga. Si `nginx -t` falla, no recargues: Nginx
   sigue con la configuración anterior. Restaura la copia y vuelve a probar.

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. Si has tocado los bloques `server` o los `listen`, comprueba la renovación
   del certificado:

   ```bash
   sudo certbot renew --dry-run --cert-name dcerdan.es
   ```

5. Desde tu máquina, comprueba las respuestas:

   ```bash
   for p in / /en/projects /projects/kudos/inicio.jpg /projects/no.jpg /cv/david-cerdan-cv-es.pdf /.git/config; do
     printf '%-30s ' "$p"; curl -sI -H 'Accept-Encoding: gzip' "https://dcerdan.es$p" | grep -iE '^(HTTP|content-type|content-encoding|cache-control)' | tr -d '\r' | tr '\n' ' '; echo
   done
   curl -sI https://www.dcerdan.es/en | grep -iE '^(HTTP|location)'
   ```

Para volver atrás, instala la copia de `~/backups` igual que en el paso 2 y
repite el paso 3.

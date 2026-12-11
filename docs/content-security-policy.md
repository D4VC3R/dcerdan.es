# Content-Security-Policy

Esta política está aplicada en el bloque de Nginx del servidor desde la primera
versión publicada (v1.0.0). La configuración completa está copiada en
[`deploy/nginx/`](../deploy/nginx/README.md). Se definió cuando el código ya estaba estable y se
sabía exactamente qué carga la web.

## Qué carga la web

Comprobado sobre el build de producción:

- **Ningún recurso externo.** Ni fuentes de Google, ni CDN, ni analítica. La
  tipografía Press Start 2P está autoalojada en `/fonts/`.
- **Ningún estilo en línea.** Vite emite una hoja de estilos aparte y no hay un
  solo atributo `style` en el código.
- **Un script en línea**, el de `index.html` que fija el tema antes de pintar
  para que no haya un fogonazo del tema equivocado. Es el único que necesita
  permiso explícito.
- El bloque `application/ld+json` con los datos estructurados no se ejecuta, así
  que `script-src` no lo bloquea y no hace falta darle permiso.

Las direcciones de GitHub y LinkedIn que aparecen en el código son destinos de
enlaces, no recursos que se carguen, y la CSP no los gobierna.

## La política

```nginx
add_header Content-Security-Policy "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'sha256-egwliuluKaRxJ1c4n7ebCaubMzWVpJiA3BWEhQVVIXs='; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; upgrade-insecure-requests" always;
```

Qué hace cada parte:

| Directiva                   | Motivo                                                             |
| --------------------------- | ------------------------------------------------------------------ |
| `default-src 'self'`        | Todo lo que no se diga expresamente, solo desde el propio dominio. |
| `script-src` con hash       | Permite ese script en línea y nada más. Sin `unsafe-inline`.       |
| `style-src 'self'`          | La hoja de estilos es un fichero propio.                           |
| `img-src 'self' data:`      | `data:` porque Vite incrusta como datos las imágenes pequeñas.     |
| `font-src 'self'`           | La fuente está autoalojada.                                        |
| `object-src 'none'`         | No hay ningún `<object>` ni `<embed>`.                             |
| `frame-ancestors 'none'`    | Nadie puede meter la web dentro de un iframe.                      |
| `base-uri 'self'`           | Impide que un script inyectado cambie la base de las URL.          |
| `upgrade-insecure-requests` | Cualquier petición por HTTP pasa a HTTPS.                          |

## El hash hay que recalcularlo

El hash es el del script en línea **tal como sale del build**, no el del
`index.html` del repositorio. Si ese script cambia, aunque sea un espacio, el
navegador lo bloqueará y la web aparecerá con el tema equivocado.

```bash
pnpm build
pnpm csp-hash
```

## Cuando se añada la analítica

Umami se autoalojará en `analytics.dcerdan.es`, que es otro origen. Habrá que
ampliar dos directivas:

```
script-src ... https://analytics.dcerdan.es;
connect-src 'self' https://analytics.dcerdan.es;
```

## Cómo comprobar que un cambio no rompe nada

Antes de ampliar o endurecer la política conviene publicar la versión nueva en
modo aviso, que informa de lo que habría bloqueado sin llegar a bloquearlo:

```nginx
add_header Content-Security-Policy-Report-Only "..." always;
```

Con eso puesto, recorrer la web entera con la consola del navegador abierta:
cambiar de tema, de idioma, activar el sonido, entrar en la ficha de Kudos y
descargar el CV. Si no aparece ningún aviso, se cambia la cabecera por la
versión definitiva.

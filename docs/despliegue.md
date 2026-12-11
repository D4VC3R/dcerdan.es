# Publicar una versión nueva

La web es estática: `pnpm build` genera `dist/` y Nginx la sirve desde un VPS.
Publicar una versión consiste en compilar `main`, crear una release en GitHub y
copiar `dist/` al servidor.

Solo despliega el dueño del repositorio. Los agentes de IA preparan `dist/`,
pero no tocan el servidor ni la configuración de producción (ver `AGENTS.md`).

## Antes de empezar

- **Docker.** Los controles y el build se ejecutan en un contenedor, así que no
  hace falta instalar Node ni pnpm en la máquina. Con Node 24 y `corepack enable`
  se pueden ejecutar los mismos comandos `pnpm` directamente.
- **`gh` con sesión iniciada** (`gh auth status`), para crear la release.
- **Acceso SSH al VPS con el alias `vps`.** Todos los comandos usan ese nombre,
  que se define una vez en `~/.ssh/config`:

  ```text
  Host vps
      HostName <IP o dominio del VPS>
      User <usuario>
  ```

- **La carpeta de copias en el servidor.** La primera vez, créala con
  `ssh vps 'mkdir -p ~/backups'`.
- **Los CV en `public/cv/`.** No están en git, porque llevan datos personales.
  Hay que copiarlos a mano en cada máquina desde la que se despliegue.

## Resumen

Para cuando ya se conoce el proceso. Cada paso se explica después.

```bash
# 1. Poner al día la copia local
git switch main && git pull --ff-only
git branch -d <rama-fusionada> && git fetch --prune

# 2. Comprobar que están los CV
ls public/cv/

# 3. Controles y build
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -e COREPACK_HOME=/tmp/corepack \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 -e CI=true -v "$PWD":/app -w /app node:24-bookworm-slim \
  sh -c 'mkdir -p /tmp/bin && corepack enable --install-directory /tmp/bin && export PATH=/tmp/bin:$PATH \
  && pnpm install --frozen-lockfile --store-dir /tmp/pnpm-store && pnpm format:check && pnpm lint \
  && pnpm typecheck && pnpm test && pnpm build'
rm -rf .pnpm-store

# 4. Release
gh release create vX.Y.Z --target main --title "vX.Y.Z" --generate-notes

# 5. Copia de seguridad del servidor
ssh vps 'cp -a /var/www/dcerdan.es ~/backups/dcerdan.es-$(date +%Y%m%d-%H%M)'

# 6. Subida
rsync -az --delete-after --chmod=D755,F644 dist/ vps:/var/www/dcerdan.es/

# 7. Comprobación
curl -s https://dcerdan.es/es | grep -o 'assets/index-[^"]*\.js'
```

## 1. Poner al día la copia local

```bash
git switch main
git pull --ff-only
git branch -d <rama-fusionada>
git fetch --prune
```

- **`git pull --ff-only`:** se compila lo que hay en `main` en GitHub, que es lo
  que ha pasado el CI. `--ff-only` solo avanza la copia local hasta ese punto.
  Si hubiera commits locales que no están en GitHub, falla en lugar de mezclarlos
  con un merge, y así nunca se despliega algo que no ha pasado por un PR.
- **`git branch -d`:** GitHub borra la rama remota al fusionar el PR, pero la
  copia local de la máquina donde se creó sigue ahí. `-d` solo la borra si git
  ve que está fusionada; si no, avisa y no la toca.
  - Los PR se fusionan con _squash_: `main` recibe un commit nuevo con todos los
    cambios, no los commits de la rama. Por eso git solo reconoce la rama como
    fusionada mientras queda la referencia `origin/<rama>`, y por eso se borra
    antes del `fetch --prune`.
  - Si aun así dice `not fully merged`, comprueba que el PR está fusionado con
    `gh pr view <rama-fusionada> --json state` (tiene que decir `MERGED`) y
    bórrala con `git branch -D <rama-fusionada>`. Sin esa comprobación, `-D` no
    se usa: borra sin preguntar y se perderían los commits que no hayan llegado
    a GitHub.
- **`git fetch --prune`:** quita las referencias `origin/<rama>` de ramas que ya
  no existen en GitHub, para que `git branch -a` muestre solo lo que hay.

## 2. Comprobar que están los CV

```bash
ls public/cv/
```

Tienen que aparecer `david-cerdan-cv-es.pdf` y `david-cerdan-cv-en.pdf`. Vite
copia `public/` tal cual dentro de `dist/`, y la subida del paso 6 borra del
servidor todo lo que no esté en `dist/`. Si los PDF faltan aquí, desaparecen de
la web y los enlaces de descarga dan 404.

## 3. Pasar los controles y compilar

```bash
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -e COREPACK_HOME=/tmp/corepack \
  -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 -e CI=true -v "$PWD":/app -w /app node:24-bookworm-slim \
  sh -c 'mkdir -p /tmp/bin && corepack enable --install-directory /tmp/bin && export PATH=/tmp/bin:$PATH \
  && pnpm install --frozen-lockfile --store-dir /tmp/pnpm-store && pnpm format:check && pnpm lint \
  && pnpm typecheck && pnpm test && pnpm build'
rm -rf .pnpm-store
```

El CI ya pasó en el PR, pero lo que se sube es el `dist/` que se compila aquí.
Repetir los controles garantiza que esta copia concreta está bien: sin cambios
locales sueltos y con las dependencias exactas del lockfile.

Qué hace cada parte:

| Parte                                             | Por qué                                                                                                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--rm`                                            | Borra el contenedor al terminar.                                                                                                                              |
| `--user "$(id -u):$(id -g)"`                      | El contenedor escribe con tu usuario. Sin esto, `dist/` y `node_modules/` serían de `root` y no podrías borrarlos.                                            |
| `-e HOME=/tmp -e COREPACK_HOME=/tmp/corepack`     | Ese usuario no tiene carpeta personal dentro del contenedor; Corepack y pnpm necesitan una para sus archivos.                                                 |
| `-e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 -e CI=true` | Ejecución sin preguntas: Corepack no pide confirmar la descarga de pnpm y las herramientas se comportan como en el CI.                                        |
| `-v "$PWD":/app -w /app`                          | Monta el proyecto en el contenedor y trabaja desde ahí. `dist/` aparece en tu carpeta.                                                                        |
| `node:24-bookworm-slim`                           | La misma versión de Node que el CI y que pide `package.json`.                                                                                                 |
| `corepack enable --install-directory /tmp/bin`    | Activa la versión de pnpm fijada en `packageManager` de `package.json`, sin instalar nada globalmente.                                                        |
| `pnpm install --frozen-lockfile`                  | Instala exactamente las versiones de `pnpm-lock.yaml`. Si `package.json` y el lockfile no coinciden, falla en lugar de actualizar dependencias por su cuenta. |
| `--store-dir /tmp/pnpm-store`                     | Deja la caché de pnpm dentro del contenedor, fuera del proyecto.                                                                                              |
| `format:check`, `lint`, `typecheck`, `test`       | Los mismos controles que el CI: formato, reglas de código, tipos y tests.                                                                                     |
| `pnpm build`                                      | Comprueba los tipos y genera `dist/`, con los nombres de los JS y CSS con hash.                                                                               |
| `&&` entre comandos                               | Se para en el primer fallo. Si falla algo, no sigas.                                                                                                          |
| `rm -rf .pnpm-store`                              | Borra la caché de pnpm si ha llegado a crearse dentro del proyecto.                                                                                           |

### Si ha cambiado el script en línea de `index.html`

`index.html` lleva un script en línea que fija el tema antes de pintar, y la
cabecera Content-Security-Policy del servidor solo permite ese script por su
hash. Para saber si ha cambiado desde la última versión publicada:

```bash
git diff v1.1.0..main -- index.html
```

Cambia `v1.1.0` por la última release. Si el script ha cambiado, añade
`&& pnpm csp-hash` al final del comando de Docker. Con el hash que imprime,
actualiza el bloque de Nginx (en el servidor y en
[`deploy/nginx/dcerdan.es.conf`](../deploy/nginx/README.md)) y
`docs/content-security-policy.md` **antes** de desplegar: con el hash antiguo, el navegador bloquearía el script y la web se
vería con el tema equivocado.

## 4. Crear la release

Primero, qué entra en esta versión:

```bash
git log --oneline v1.1.0..main
```

Con eso se elige el número, siguiendo [SemVer](https://semver.org/lang/es/).
Los prefijos de los commits ayudan:

| Cambios desde la última versión               | Qué número sube | Ejemplo       |
| --------------------------------------------- | --------------- | ------------- |
| Solo arreglos (`fix`), textos o documentación | parche          | 1.1.0 → 1.1.1 |
| Algo nuevo (`feat`)                           | menor           | 1.1.0 → 1.2.0 |
| Algo que deja de funcionar como antes         | mayor           | 1.1.0 → 2.0.0 |

```bash
gh release create v1.2.0 --target main --title "v1.2.0" --generate-notes
```

- **`--target main`:** crea la etiqueta en el último commit de `main` en GitHub,
  el mismo que acabas de compilar. Si `git rev-parse HEAD` y
  `git rev-parse origin/main` no coinciden, vuelve al paso 1.
- **`--generate-notes`:** escribe las notas con la lista de PRs que entran.
  Para redactarlas a mano, cámbialo por `--notes-file notas.md`, o crea la
  release desde la web, en _Releases → Draft a new release_. Las notas van en
  inglés, como los PRs y los commits.

La release va antes de subir la web para que la etiqueta marque exactamente lo
que llega a producción. Si después hubiera que volver atrás, se sabe qué versión
estaba antes.

## 5. Hacer una copia de seguridad del servidor

```bash
ssh vps 'cp -a /var/www/dcerdan.es ~/backups/dcerdan.es-$(date +%Y%m%d-%H%M)'
```

- La subida del paso 6 sustituye lo que hay en el servidor. Con la copia, volver
  a la versión anterior es un solo comando (ver «Volver atrás»).
- `cp -a` conserva los permisos y las fechas de los archivos.
- Las comillas simples hacen que `$(date …)` se calcule en el servidor, no en tu
  máquina. La carpeta queda con un nombre como `dcerdan.es-20261211-1015`.
- Las copias se acumulan. De vez en cuando, mira cuáles hay con
  `ssh vps 'ls ~/backups'` y borra las antiguas.

## 6. Subir `dist/`

```bash
rsync -az --delete-after --chmod=D755,F644 dist/ vps:/var/www/dcerdan.es/
```

| Parte               | Por qué                                                                                                                                                                                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rsync`             | Solo transfiere los archivos que han cambiado. Las fuentes o las imágenes que siguen iguales no se vuelven a subir.                                                                                                                                         |
| `-a`                | Copia carpetas enteras y conserva la estructura y las fechas.                                                                                                                                                                                               |
| `-z`                | Comprime durante la transferencia.                                                                                                                                                                                                                          |
| `--delete-after`    | Borra del servidor lo que ya no está en `dist/`, como los JS y CSS de la versión anterior, que tienen otro hash. _After_ espera a que todo lo nuevo esté subido; así, quien tenga cargada la página antigua durante la subida no pide archivos ya borrados. |
| `--chmod=D755,F644` | Carpetas `755` y archivos `644`, sean cuales sean los permisos en tu máquina. Nginx puede leerlo todo y nada queda como ejecutable.                                                                                                                         |
| `dist/` con barra   | Copia el **contenido** de `dist/`. Sin la barra final se crearía `/var/www/dcerdan.es/dist/` y la web no cambiaría.                                                                                                                                         |

Para ver qué cambiaría sin tocar nada, añade `--dry-run -v` y repítelo sin esas
opciones cuando estés conforme.

No hace falta reiniciar Nginx: sirve los archivos nuevos en cuanto están en
disco. Los JS y CSS llevan un hash en el nombre y se guardan en caché mucho
tiempo, pero cada versión los nombra distinto, así que el navegador pide los
nuevos en cuanto carga el `index.html` nuevo.

## 7. Comprobar producción

```bash
ls dist/assets/index-*.js
curl -s https://dcerdan.es/es | grep -o 'assets/index-[^"]*\.js'
curl -sI https://dcerdan.es/cv/david-cerdan-cv-es.pdf | head -1
curl -sI https://dcerdan.es/es | grep -i content-security-policy
curl -sI https://dcerdan.es/.git/config | head -1
```

| Comprobación              | Qué tiene que salir y por qué                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Los dos primeros comandos | El mismo nombre de archivo. El hash cambia con cada build, así que si coinciden, el servidor sirve lo que has compilado. |
| El CV                     | `200`. Confirma que los PDF han llegado (paso 2).                                                                        |
| `content-security-policy` | La cabecera con su hash. Si no sale, se ha perdido la política en el servidor.                                           |
| `/.git/config`            | `404`. El servidor no debe exponer nada que no sea la web.                                                               |

Por último, abre la web y recarga sin caché (Ctrl+Shift+R). Revisa la página
que ha cambiado y la consola del navegador: no debe haber errores ni avisos de
la Content-Security-Policy.

## Volver atrás

Si la versión nueva falla, restaura la última copia. Para ver cuál es:

```bash
ssh vps 'ls -1 ~/backups | tail -3'
```

```bash
ssh vps 'rsync -a --delete ~/backups/dcerdan.es-AAAAMMDD-HHMM/ /var/www/dcerdan.es/'
```

La copia se hace con `rsync` dentro del propio servidor, con las mismas reglas
de las barras finales que en el paso 6. Después, arregla el fallo con un PR y
publica una versión de parche (paso 4). No borres la release que ha fallado:
la siguiente la sustituye.

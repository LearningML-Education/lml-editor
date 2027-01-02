# lml-editor

Repositorio de referencia del editor LearningML: contiene el código fuente y publica
directamente en GitHub Pages (`https://learningml.org/lml-editor/`).

Para aprender a usarlo está el [manual](https://learningml.org/lml-doc/01-intro/), que incluye una [guía breve](https://learningml.org/lml-doc/05-guia-breve/) sobre qué guardar, los formatos de datos y los mínimos para entrenar. Su código está en [`lml-doc`](https://github.com/LearningML-Education/lml-doc).

## Despliegue en GitHub Pages

La build que se publica en GitHub Pages se construye y despliega en este mismo repo, sin
depender de ningún otro.

### Flujo automático

1. Se crea y empuja un tag de versión con el patrón `vX.Y.Z` (por ejemplo `v2.0.1`) en este repo
   (`lml-editor`). Tags que no siguen ese patrón exacto (por ejemplo `v2.0.0-beta1` o `latest`)
   no disparan el despliegue.
2. El workflow `.github/workflows/deploy.yml` (disparado por `push: tags: v[0-9]+.[0-9]+.[0-9]+`):
   1. Instala dependencias con Bun y ejecuta `bun run test`.
   2. Construye el editor con `bun run build` (`vite build`).
   3. Publica `dist/` en GitHub Pages.

### Flujo manual

También se puede lanzar manualmente desde GitHub Actions: `Actions -> Deploy to GitHub Pages ->
Run workflow`, sobre la rama o tag que se quiera desplegar.

### Variables de entorno usadas en la build de Pages

En el paso `Build editor` de `deploy.yml` se compila con:

- `INIT_MESSAGE_SHOW="false"`
- `SHOW_FOOTER_SPONSORS="true"`
- `INIT_MESSAGE_TIMEOUT="0"`
- `URL_SCRATCH="https://learningml.org/lml-scratch-gui/"`
- `BASE_URL="/lml-editor/"`

Con esto, el build queda preparado para publicarse en el subpath de GitHub Pages correspondiente
a `lml-editor`.

## Despliegue de Scratch en GitHub Pages

El editor abre la versión de Scratch publicada en `https://learningml.org/lml-scratch-gui/`. Se
construye y publica desde el repositorio
[`lml-scratch-gui`](https://github.com/LearningML-Education/lml-scratch-gui), con independencia
de este.

### Flujo automático

1. Se crea el mismo tag (por ejemplo, `v2.0.2`) en `lml-scratch-l10n`, `lml-scratch-vm` y `lml-scratch-gui`, y se empuja
   en ese orden. El de `lml-scratch-gui` va el último porque es el que dispara el despliegue.
2. El workflow `.github/workflows/deploy-pages.yml` de `lml-scratch-gui`:
   1. Obtiene los tres repositorios en ese tag.
   2. Construye `lml-scratch-l10n`, enlaza las dependencias con `npm link` y construye
      `lml-scratch-gui` con `BUILD_MODE=dist`.
   3. Publica `build/` en GitHub Pages.

El procedimiento completo está en el `AGENTS.md` de `lml-scratch-gui`.

### Flujo manual

En `lml-scratch-gui`: `Actions -> Deploy Pages -> Run workflow`, indicando el tag. Debe existir en
los tres repositorios.

### Variables de la build de Scratch

La build usa `MOBILENET_BASE_URL`, definida en el environment `github-pages` de `lml-scratch-gui`.

## Entorno de desarrollo

Requisitos: Git y [Bun](https://bun.sh) 1.3.6, la versión que usan las pruebas y el despliegue.

1. Clonar el proyecto e instalar las dependencias:

```bash
git clone https://github.com/LearningML-Education/lml-editor.git
cd lml-editor
bun install
```

2. Levantar el servidor de desarrollo:

```bash
bun run dev
```

La aplicación queda disponible en http://localhost:5173. No hace falta configurar nada más; para cambiar la configuración, ver [Variables de entorno](#variables-de-entorno).

### Modificar también `lml-algorithms`

`bun install` descarga `lml-algorithms` ya publicada. Solo hay que clonarla para cambiar su código. Desde la carpeta que contiene `lml-editor`:

```bash
git clone https://github.com/LearningML-Education/lml-algorithms.git
cd lml-algorithms
bun install
bun link
cd ../lml-editor
bun link lml-algorithms
```

Vite guarda en caché las dependencias. Para ver los cambios hechos en `lml-algorithms`, hay que reiniciar el servidor con `bun run dev --force`.

Para volver a la versión publicada: `bun install --force`.

### Versiones de las dependencias

`bun.lock` fija la versión exacta de cada dependencia y está en el repositorio. Las pruebas de los pull requests, el despliegue y la imagen Docker instalan con `--frozen-lockfile`, que falla si `bun.lock` no corresponde a `package.json`.

Al añadir o actualizar una dependencia (`bun add`, `bun update`), incluir en el commit `package.json` y `bun.lock`.

Después de actualizar una dependencia, o de cambiar a una rama que use otra versión, hay que ejecutar `bun install` y arrancar una vez con `bun run dev --force`. Vite 5 no detecta los cambios de `bun.lock` y, sin `--force`, puede seguir usando la versión anterior.

### Dev: Scratch bajo el mismo dominio (localStorage compartido)

En desarrollo, Scratch suele correr en otro puerto (por ejemplo 8601). Para compartir `localStorage` con el editor (Vite en 5173), el dev server hace proxy de Scratch bajo `/scratch/`, de modo que ambos quedan en el mismo origen.

Pasos:
1. Arranca Scratch en `http://localhost:8601`. Está repartido en tres repositorios: [`lml-scratch-l10n`](https://github.com/LearningML-Education/lml-scratch-l10n), [`lml-scratch-vm`](https://github.com/LearningML-Education/lml-scratch-vm) y [`lml-scratch-gui`](https://github.com/LearningML-Education/lml-scratch-gui), cuyo README explica cómo instalarlos.
2. Arranca el editor en `http://localhost:5173`.
3. Accede a Scratch a traves de `http://localhost:5173/scratch/`.

El proxy esta configurado en `vite.config.js` con `server.proxy` y reescritura de ruta.

### Uso de algoritmos locales vs API

Por defecto, el editor usa algoritmos locales (`LML_ALGO_MODE=client`).

Para ejecutar los algoritmos en el servidor:

```bash
LML_ALGO_MODE=server LML_ALGO_BASE_URL=http://localhost:3000 bun run dev
```

Para forzar el modo local:

```bash
LML_ALGO_MODE=client bun run dev
```

## Imagen Docker de producción

El `Dockerfile` construye la aplicación y la sirve con nginx. No sirve para desarrollar: para eso, ver [Entorno de desarrollo](#entorno-de-desarrollo).

Desde la carpeta del proyecto:

```bash
docker build -t lml-editor:prod .
docker run -p 8080:80 --rm -d lml-editor:prod
```

La aplicación queda disponible en http://localhost:8080.

## Variables de entorno

La configuración se fija al arrancar el servidor de desarrollo o al construir la aplicación. Cambiarla después no afecta a una build ya hecha.

- **Desarrollo y build local:** en un fichero `.env`, que no se versiona, o delante del comando. Para partir de un ejemplo: `cp .env.dist .env`.
- **Imagen Docker:** con `--build-arg`, por ejemplo `docker build --build-arg INIT_MESSAGE_SHOW=true -t lml-editor:prod .`
- **GitHub Pages:** en `deploy.yml` (ver [más arriba](#variables-de-entorno-usadas-en-la-build-de-pages)).

Valor de cada variable si no se indica otro:

|Variable|Sin configurar|`.env.dist`|`Dockerfile`|Descripción|
|--|--|--|--|--|
|`INIT_MESSAGE_SHOW`|`false`|`true`|`false`|Mostrar un mensaje de inicio|
|`INIT_MESSAGE_TITLE`|sin definir|`Atención`|`Atención`|Título del mensaje de inicio|
|`INIT_MESSAGE_DESCRIPTION`|sin definir|`Un mensaje de inicio`|`LearningML necesita tu ayuda`|Texto del mensaje de inicio|
|`INIT_MESSAGE_TIMEOUT`|sin definir|`5000`|`3000`|Milisegundos que se muestra el mensaje. Sin definir, se cierra al momento|
|`SHOW_FOOTER_SPONSORS`|`false`|`true`|`true`|Mostrar los patrocinadores en el pie|
|`URL_SCRATCH`|`/scratch/`|`http://localhost:5173/scratch/`|`https://learningml.org/lml-scratch-gui/`|Dirección de Scratch|
|`BASE_URL`|`/`|sin definir|`/`|Ruta en la que se publica la aplicación, por ejemplo `/lml-editor/`|
|`LML_ALGO_MODE`|`client`|`client`|`client`|Dónde se ejecutan los algoritmos: `client` (en el navegador) o `server` (API `/api/lml/v2`)|
|`LML_ALGO_BASE_URL`|vacío|sin definir|vacío|Dirección de la API cuando `LML_ALGO_MODE=server`|
|`FORCE_CPU_BACKEND_CHROME`|`false`|`false`|`false`|Con `true`, TensorFlow.js usa la CPU en Chrome en lugar de WebGL|

Ejemplo de build para publicar en una subruta:

```bash
BASE_URL=/lml-editor/ \
URL_SCRATCH=https://learningml.org/lml-scratch-gui/ \
bun run build
```

La imagen Docker sirve siempre los ficheros desde la raíz. Si se construye con otra `BASE_URL`, el proxy que haya delante debe quitar ese prefijo.

## Tests

El proyecto usa dos runners de tests:

- `bun:test` para unitarios, de componentes y de integración ligera.
- `Playwright` para tests E2E en navegador real.

### Pruebas en los pull requests

El workflow `.github/workflows/test.yml` se ejecuta en cada pull request y en cada cambio en `main`, con dos trabajos independientes:

- **Pruebas y build**: `bun run test` y `bun run build`.
- **E2E**: `bun run test:e2e`. Si falla, las trazas quedan disponibles en la ejecución como `playwright-traces`.

### Ejecutar tests unitarios e integración

La forma recomendada de ejecutar la suite de Bun es:

```bash
bun run test
```

Ese script encadena:

- `bun run test:unit` para `tests/unit` y `tests/components`
- `bun run test:integration` para `tests/integration`

Si se quiere lanzar toda la suite de `bun:test` directamente:

```bash
bun test
```

`bun test` ignora `tests/e2e` mediante `bunfig.toml`, por lo que no intenta ejecutar los tests de Playwright.

Con cobertura:

```bash
bun run test:coverage
```

Equivalente directo:

```bash
bun test --coverage
```

### Ejecutar tests E2E con Playwright

1. Instalar dependencias del proyecto:

```bash
bun install
```

2. Instalar navegadores de Playwright (una sola vez por entorno):

```bash
npx playwright install chromium
```

3. Ejecutar E2E:

```bash
bun run test:e2e
```

La configuración E2E está en `playwright.config.js`:

- Directorio de tests: `tests/e2e/`
- Navegador configurado: `chromium`
- El servidor de desarrollo se levanta automáticamente antes de ejecutar la suite

Ejecutar un test E2E concreto (por archivo):

```bash
bun run test:e2e -- tests/e2e/quadrants-learn-and-try.spec.js
```

Ejecutar un caso concreto por nombre del test (`--grep`):

```bash
bun run test:e2e -- -g "classify \"1,-4\" as \"IV\""
```

Modo visible (headed):

```bash
bun run test:e2e:headed
```


## Traducciones

En el archivo `lit-localize.json` se configura el sistema de traducción. Lo importante es el atributo `targetLocales`, donde se especifica en un array los idiomas a los que se traducirá la aplicación.

Para construir los archivos xliff se ejecuta el comando:
```

bunx lit-localize extract

```
Que genera la carpeta `xliff` con los archivos de traducción. Se editan estos ficheros con las traducciones correspondientes.

A continuación se generan los archivos javascript que usa la aplicación para traducir lanzando el comando:
```

bunx lit-localize build

```
Referencia: https://lit.dev/docs/localization/overview/

## Estructura de componentes

Cada caja es un componente de `src/components`. Las flechas van del componente que contiene al contenido, y las discontinuas indican los que solo se muestran en algunos casos.

```mermaid
flowchart LR
    app[lml-app]

    app -.->|durante la carga| loading[loading-message]
    app -.->|INIT_MESSAGE_SHOW| init[init-message]
    app --> menu[main-menu]
    app -.->|página inicial| selector[model-selector]
    app -.->|editor| editor[model-editor]
    app -.->|laboratorio| playground[model-playground]
    app -.->|SHOW_FOOTER_SPONSORS| sponsors[footer-sponsors]
    app --> copyright[footer-copyright]

    menu --> language[language-menu]
    menu --> file[file-menu]
    menu --> learnmenu[learn-menu]
    menu --> about[about-menu]
    menu -.->|salvo en la página inicial| input[input-menu]
    menu -.->|salvo en la página inicial| mode[mode-toggle-menu]

    selector --> card["model-card (uno por tipo de datos)"]

    editor --> train[model-train]
    editor --> learn[model-learn]
    editor --> eval[model-eval]
    train --> dataset[dataset-manager]
```

`lml-app` guarda el estado común (tipo de datos, dataset, características, codificación y modelo) y lo comparte con los demás mediante los contextos de `src/contexts.js`.

## Modelos

Los algoritmos están en [`lml-algorithms`](https://github.com/LearningML-Education/lml-algorithms) y se ejecutan en el navegador. Primero se convierte cada ejemplo en una lista de números (sus características) y después se entrena con ellas.

|Tipo de datos|Características|
|--|--|
|Texto|Veces que aparece cada palabra del vocabulario, formado por las palabras de los ejemplos. No se distinguen mayúsculas ni tildes; la ñ y la ç se conservan|
|Imagen|1024 valores de MobileNet v1 1.00, servida desde `public/models`|
|Números|Los propios números, separados por comas|
|Sonido|Una capa interna de la red de [`lml-speech-commands`](https://github.com/LearningML-Education/lml-speech-commands), servida desde `public/models`|

Las redes de imágenes y sonidos se descargan del propio editor, y solo cuando se usan: no hace falta acceso a Internet.

|Algoritmo|Cómo funciona|Parámetros iniciales en el editor|
|--|--|--|
|Red neuronal|Capas densas de 200 y 100 neuronas (ReLU) y salida Softmax. Optimizador Adam|20 épocas, lotes de 10, tasa de aprendizaje 0,001|
|KNN|Votan los K ejemplos más cercanos|K = 5. Distancia euclídea con números y coseno con lo demás|
|Naive Bayes|Variante gaussiana: media y varianza de cada característica en cada clase|Suavizado de la varianza 0,000000001 y de las clases 1|

El modo básico usa siempre la red neuronal. El algoritmo y sus parámetros se eligen en el modo avanzado.

## Comunicación con Scratch

El editor y Scratch comparten el modelo a través del navegador:

1. Al terminar de entrenar, el editor guarda el modelo en `localStorage`, en la clave `lmlModel`.
2. Envía el mensaje `updateModel` por el `BroadcastChannel` `lml-editor`.
3. Scratch descarta sus ejemplos y carga el modelo. También lo carga al abrir un proyecto.

`lmlModel` es un JSON con tres partes:

|Parte|Contenido|
|--|--|
|`model`|`metadata` (`modelAlgorithm`, `labels` y `hyperparameters`) y lo aprendido: `jsonFile`, `weights` y `features` en la red neuronal, `features` en KNN y `parameters` en Naive Bayes|
|`data`|Tipo de datos, nombre y dimensión|
|`encoder`|Con textos, el vocabulario (`vocabulary`). `name` no sirve para identificar la codificación, porque la build lo abrevia|

Conviene tener en cuenta:

- **Mismo origen:** el editor y Scratch deben servirse desde el mismo protocolo, dominio y puerto. En desarrollo se consigue con el [proxy](#dev-scratch-bajo-el-mismo-dominio-localstorage-compartido).
- **Un solo modelo por navegador:** cada entrenamiento sustituye al anterior, aunque haya varias pestañas.
- **Cuándo se borra:** al abrir o recargar el editor, y al entrenar en Scratch con el bloque «Learn and wait».
- **Proyectos de Scratch:** al guardar un proyecto, se incluye el `lmlModel` que haya en ese momento. Al abrirlo, se restaura en `localStorage`.
- **Cambios de formato:** afectan a `lml-editor`, `lml-algorithms` y `lml-scratch-vm`, y también a los modelos y proyectos ya guardados, que deben poder seguir abriéndose.

## Licencia

LearningML es software libre: se puede usar, estudiar, modificar y compartir según la [GNU Affero General Public License](LICENSE), versión 3 o posterior (`AGPL-3.0-or-later`).

**Si se modifica y se ofrece a otras personas a través de la red, hay que darles acceso al código fuente de la versión modificada.** Lo establece la [sección 13 de la licencia](https://www.gnu.org/licenses/agpl-3.0.html#section13). En ese caso, el enlace «Código fuente» del pie y de «Acerca de» debe apuntar a ese código: se cambia en `src/utils/project-links.js`.

El nombre LearningML® es una marca registrada de Juan David Rodríguez García y no está incluido en la licencia.

Si usas LearningML en tu propio proyecto o servidor, te agradeceremos que nos lo cuentes en [info@learningml.org](mailto:info@learningml.org). Es una petición, no una condición de la licencia.

# Plan de actualización

Propuesta de tareas y seguimiento de las que se van aplicando. Los bloques van por orden recomendado y cada tarea cabe en un cambio independiente. Todos los hallazgos tienen al menos una tarea.

## Estado

| Estado | Tareas |
|---|---|
| Corregido | 26 |
| En curso | 1 |
| Pendiente | 1 |
| **Total** | 28 |

Estados posibles: **Pendiente**, **En curso**, **Corregido** y **Descartado** (con el motivo en el registro).

## Bloque 1: evitar pérdidas de datos y contradicciones legales

| Tarea | Estado | Qué cambiar | Archivos | Por qué | Dependencias | Esfuerzo | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| T-01 | Corregido | Validar el fichero antes de vaciar el dataset | `file-menu.js`, prueba nueva | UND-01 | Ninguna | bajo | Cargar un JSON inválido deja el dataset intacto; hay una prueba que lo cubre |
| T-02 | Corregido | Impedir o confirmar el renombrado a una clase existente | `dataset-manager.js`, prueba nueva | UND-02 | Decidir si se bloquea o se fusiona | bajo | Ningún ejemplo desaparece sin confirmación |
| T-03 | Corregido | Unificar la licencia | `footer-copyright.js`, `about-menu.js`, `README.md`, `package.json` | DIV-17 | Decisión del titular | bajo | Todos los textos remiten a la misma licencia; la marca se trata aparte |

## Bloque 2: guías de desarrollo

| Tarea | Estado | Qué cambiar | Archivos | Por qué | Dependencias | Esfuerzo | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| T-04 | Corregido | Reescribir clonado e instalación | `README.md` | DIV-08 | Decidido: se clona de GitHub y se reescribe sin usar el PR #1 | bajo | Los comandos funcionan en una carpeta vacía |
| T-05 | Corregido | Corregir o retirar la guía Docker de desarrollo | `README.md` | DIV-07 | Decidido: se retira, junto con las referencias a `lml-dev` | bajo | La guía abre un Vite funcional o ya no existe |
| T-06 | Corregido | Corregir tabla de variables y `.env.dist` | `README.md`, `.env.dist`, `Dockerfile` | DIV-06, DIV-18 | Decidido: `LML_ALGO_MODE=client` en `.env.dist` | bajo | Cada valor documentado coincide con Vite, Docker y `.env.dist` |
| T-07 | Corregido | Actualizar el despliegue de Scratch | `README.md` | DIV-10 | Confirmar el flujo en `lml-scratch-gui` | bajo | El README cita workflows existentes |
| T-08 | Corregido | Alinear `AGENTS.md` con las pruebas reales | `AGENTS.md` | DIV-15, DIV-20 | Decidir si se quiere MSW | bajo | No cita herramientas ni rutas inexistentes |
| T-09 | Corregido | Versionar `bun.lock` | `.gitignore`, `bun.lock` | DIV-21 | Ninguna | bajo | Instalación congelada correcta en un clon limpio |
| T-10 | Corregido | Sustituir el diagrama perdido por una descripción de arquitectura | `README.md` | DIV-09, UND-12, UND-13 | Ninguna | medio | Describe componentes, modelos y contrato con Scratch |
| T-11 | Corregido | Aclarar las referencias del CHANGELOG | `CHANGELOG.md` | DIV-14 | Decidir si se remapean los hashes | medio | Los hashes existen o una nota explica su origen |

## Bloque 3: algoritmos y pedagogía

| Tarea | Estado | Qué cambiar | Archivos | Por qué | Dependencias | Esfuerzo | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| T-12 | Corregido | Decidir la medida de KNN y aplicarla | Librería `lml-algorithms` o `algorithm-theory/knn.*.md` | DIV-01 | Decisión pedagógica; Scratch comparte la librería | medio | El caso (2, 1.2) da lo que la teoría predice |
| T-13 | Corregido | Corregir el dibujo de KNN | `algorithm-theory/knn.*.md` (11) | DIV-02 | Conviene tras decidir la medida | bajo | Las líneas unen los 5 más cercanos y el resultado coincide con el texto |
| T-14 | Corregido | Explicar la variante gaussiana de Naive Bayes | `algorithm-theory/naive-bayes.*.md` (11) | DIV-03 | Decisión pedagógica | medio | Se distingue el ejemplo por conteo del cálculo real |
| T-15 | Corregido | Corregir Softmax | `algorithm-theory/neural-network.*.md` (11) | DIV-04 | Ninguna | bajo | El tercer valor es 4 %, en texto y dibujo |
| T-16 | Corregido | Admitir letras de los idiomas ofrecidos en textos | Librería `lml-algorithms`, pruebas | UND-04 | Compatibilidad con modelos guardados y con Scratch | medio | Español y griego conservan sus palabras |
| T-17 | Corregido | Limitar o tratar el 100 % de validación | `model-learn.js`, prueba | DIV-19 | Ninguna | bajo | No aparece una matriz vacía |

## Bloque 4: funcionamiento del editor

| Tarea | Estado | Qué cambiar | Archivos | Por qué | Dependencias | Esfuerzo | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| T-18 | Corregido | Reiniciar el algoritmo con `getAlgorithmName()` | `file-menu.js`, prueba | UND-05 | Ninguna | bajo | En la build, cargar datos descarta el modelo previo |
| T-19 | Corregido | Corregir el paso de idioma a Scratch | `main-menu.js`, `deploy.yml`, `Dockerfile`, `README.md` | DIV-11 | Ninguna | bajo | La URL contiene un único `?locale=xx` |
| T-20 | Pendiente | Retirar el modo servidor, una prueba de concepto que no prosperó | `lml-algorithms-bridge.js`, `vite.config.js`, `Dockerfile`, `.env.dist`, `README.md`, pruebas | DIV-05, UND-14 | Decidido: se hace en último lugar. Scratch tiene su propio modo servidor | medio | No queda código, variables ni documentación del modo servidor |
| T-21 | Corregido | Propagar el nombre del dataset cargado | `file-menu.js`, `dataset-manager.js`, prueba | DIV-16 | Ninguna | bajo | El campo muestra el nombre tras cargar |
| T-22 | Corregido | Reproducir la desincronización del selector de algoritmo | `model-learn.js`, prueba | UND-15 | Ninguna | bajo | Se confirma o descarta con una prueba |

## Bloque 5: idiomas y documentación de usuario

| Tarea | Estado | Qué cambiar | Archivos | Por qué | Dependencias | Esfuerzo | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| T-23 | Corregido | Extraer y traducir las 18 cadenas | `xliff/*`, `src/i18n/*` | DIV-13 | Traducción a 10 idiomas | medio | Ninguna cadena `msg()` falta en XLIFF |
| T-24 | Corregido | Traducir la ayuda breve y añadir francés | `algorithm-help/*`, `model-learn.js` | DIV-12 | Tras decidir KNN y Naive Bayes | medio | Ninguna traducción es idéntica al inglés |
| T-25 | Corregido | Pasar los avisos fijos al sistema de traducción | `file-menu.js`, bridge, `model-eval.js`, `lml-app.js` | UND-16 | Antes de la extracción | bajo | No quedan avisos fijos |
| T-26 | Corregido | Escribir una guía breve de uso y datos | Ubicación por decidir (repo o manual externo) | UND-03, UND-06, UND-08, UND-09, UND-10, UND-11, UND-17 | Contrastar con el manual externo | medio | Cubre guardado, formatos, mínimos y playground |
| T-27 | En curso | Informar sobre servicios externos | `README.md` y aviso de privacidad | UND-07 | Decisión del responsable | bajo | Se enumeran los servicios y su finalidad |
| T-28 | Corregido | Revisar y retirar restos sin uso | Ficheros de UND-18 | UND-18 | Confirmar que nadie los usa | bajo | La build y las pruebas pasan sin ellos |

## Registro de arreglos

Del más reciente al más antiguo.

### 2027-01-02: T-26, guía breve de uso y datos (UND-03, UND-06, UND-08, UND-09, UND-10, UND-11, UND-17)

- **PR:** el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc`
- **Decisión:** la guía va en el manual, y el README enlaza con ella.
- **Cambio:** página nueva sobre qué se pierde al recargar, qué guardar, los mínimos para entrenar, los formatos de datos, los valores iniciales y los enlaces en otro idioma. También se corrigen errores del manual, como la dirección de Scratch.
- **Archivos:** `manual/docs/05-guia-breve.md` en `lml-doc` y `README.md`.
- **Comprobado:** el comportamiento descrito se ha probado en el editor. Los ejemplos de la guía se cargan y entrenan.
- **Queda pendiente:** solo se ha documentado el comportamiento: el editor sigue sin avisar antes de perder los datos y sin poder abrir modelos guardados. El formato interno del `.mdl` no se explica, porque no hace falta para usarlo. El manual no tiene un apartado sobre sonidos ni explica la distancia de KNN, que aún no está publicada.

### 2027-01-02: T-11, referencias del CHANGELOG (DIV-14)

- **Commit:** [`b75526a`](https://github.com/LearningML-Education/lml-editor/commit/b75526ac6f0573fadf9bf86f6075679445e9ed39)
- **Decisión:** se corrigen los hashes en lugar de poner solo una nota, porque los 20 tienen un commit equivalente.
- **Cambio:** cada commit citado enlaza con el de este repositorio, y los rangos entre tags que no existen pasan a ser comparaciones entre commits. Se añaden la beta11 y la beta12, y una nota sobre las versiones sin tag.
- **Archivos:** `CHANGELOG.md`.
- **Comprobado:** 18 commits coinciden por su mensaje y los otros dos, por su contenido. Todos los enlaces funcionan y todos los commits están en `main`.
- **Queda pendiente:** no hay rastro de las versiones beta5, beta6, beta9 y beta10. El CHANGELOG no recoge aún los cambios posteriores a la v2.0.2.

### 2027-01-02: T-27 en parte, modelo de sonidos local (UND-07)

- **Commits:** [`80cd845`](https://github.com/LearningML-Education/lml-editor/commit/80cd845e1a3996c2d1a013df0743df57290febc2) y [PR #5](https://github.com/LearningML-Education/lml-algorithms/pull/5) de `lml-algorithms` (versión 1.3.0)
- **Cambio:** el modelo de sonidos (5,9 MB) se sirve desde `public/models`. Antes se descargaba de Google al abrir la página, aunque no se usaran sonidos; ahora se carga al elegir ese tipo de datos.
- **Archivos:** `public/models/speech-commands_v0.5_browser_fft_18w/`, `lml-app.js`, `model-train.js`, `lml-algorithms-bridge.js`, `README.md` y `tests/e2e/no-external-services.spec.js`.
- **Comprobado:** los ficheros del modelo son idénticos a los de Google, y su licencia (Apache 2.0) permite incluirlos. Sin Internet y con un micrófono simulado, el editor graba, entrena y clasifica. La prueba E2E falla si el editor intenta conectarse a otro servicio que no sea Google Analytics.
- **Queda pendiente:** la decisión sobre Google Analytics e informar de ello. Scratch sigue descargando el modelo de Google.

### 2027-01-02: T-27 en parte, estilos locales (UND-07)

- **Commit:** [`8566c97`](https://github.com/LearningML-Education/lml-editor/commit/8566c9736af6a54a6198f06ec87ccdc705ff4063)
- **Decisión:** los estilos y el modelo de sonidos se incluyen en el editor, para que no dependan de Internet. Google Analytics se deja para más adelante.
- **Cambio:** Bulma 1.0.0 pasa a ser una dependencia y se sirve con el editor. Antes se descargaba de jsDelivr, y si ese servicio estaba bloqueado el editor se quedaba sin diseño.
- **Archivos:** `index.html`, `lml-app.js`, `package.json`, `bun.lock` y `tests/e2e/no-external-services.spec.js` (nuevo).
- **Comprobado:** el fichero es idéntico al que se descargaba, y el aspecto no cambia. La prueba nueva corta la salida a Internet y falla con el código anterior. También funciona publicado en `/lml-editor/`.
- **Queda pendiente:** el modelo de sonidos, la decisión sobre Google Analytics e informar en el README.

### 2027-01-02: T-24, ayuda breve de los algoritmos (DIV-12)

- **Commit:** [`4f676da`](https://github.com/LearningML-Education/lml-editor/commit/4f676da4d3cb85bec8bf7525f654546e6d9adea6)
- **Cambio:** la ayuda está traducida a los 11 idiomas. Ocho eran copias del inglés y faltaba el francés. También se han reescrito el español, que no tenía tildes, y el inglés, con frases más sencillas.
- **Nombres:** cada parámetro se llama igual que en la pantalla. Antes la ayuda decía «Epochs» aunque el editor mostrara «Épocas».
- **Archivos:** `algorithm-help/*.md` (33), `model-learn.js` (se admite el francés) y `tests/unit/algorithm-help.test.js` (nuevo).
- **Comprobado:** la prueba nueva exige los 11 idiomas, los nombres de la interfaz y que ninguna frase sea copia del inglés; con los ficheros anteriores fallan 34 de sus 38 casos. En el editor, la ayuda sale en los 11 idiomas con los tres algoritmos.
- **Queda pendiente:** revisión de las traducciones por hablantes de cada idioma.

### 2027-01-02: T-14, teoría de Naive Bayes (DIV-03)

- **Commit:** [`41fca4d`](https://github.com/LearningML-Education/lml-editor/commit/41fca4d4f4d97f238fc89ace537323180300d7c3)
- **Decisión:** se corrige la explicación y no cambia el algoritmo. Contar palabras daría una confianza más creíble con textos, pero acierta algo menos (55 % frente a 59 % con los 9 conjuntos de textos de ejemplo) y obligaría a publicar la librería y mantener los modelos guardados.
- **Cambio:** el ejemplo por conteo queda como introducción, con el aviso de que está simplificado. Un apartado nuevo explica la media y la varianza con un ejemplo de números, el suavizado de varianza y por qué una confianza alta no garantiza acertar.
- **Archivos:** `algorithm-theory/naive-bayes.*.md` (11) y `tests/unit/naive-bayes-theory.test.js` (nuevo).
- **Comprobado:** la prueba nueva recalcula las cifras de los 11 textos con el algoritmo de `lml-algorithms`. El ejemplo de números, hecho en el editor, da el mismo resultado. El apartado se muestra bien en los 11 idiomas.
- **Queda pendiente:** revisión de las traducciones por hablantes de cada idioma. Con textos, el programa sigue mostrando casi un 100 % de confianza, también cuando se equivoca; ahora se explica.

### 2027-01-02: T-16, textos con tildes y en otros alfabetos (UND-04)

- **Commits:** [PR #4](https://github.com/LearningML-Education/lml-algorithms/pull/4) de `lml-algorithms`, versión 1.2.0, y [`295a66f`](https://github.com/LearningML-Education/lml-editor/commit/295a66f151969200cf8b5b7d042634de01fe78ae) en el editor.
- **Decisión:** las tildes no cuentan: «canción» y «cancion» son la misma palabra. Se conservan la ñ y la ç. A cambio, se juntan pares como «esta» y «está», y en alemán ä, ö y ü pasan a a, o y u.
- **Efecto medido:** en español apenas cambian los aciertos con los 9 conjuntos de textos de ejemplo (del 49,9 % al 50,3 %, comparando con el promedio de cada clase). La mejora principal es el griego, que se quedaba sin palabras.
- **Modelos guardados:** si una palabra no está en el vocabulario, se busca en la forma antigua («cancin»). De los 742 textos de ejemplo, 715 se codifican igual con un vocabulario antiguo. Los otros 27 mezclan una palabra con tilde y sin ella.
- **Archivos:** `bowEncoder.js` y sus pruebas en la librería; `README.md` y `tests/e2e/accented-texts.spec.js` (nuevo) en el editor.
- **Comprobado:** español y griego con KNN y red neuronal, entrenando en el editor y clasificando en Scratch; volver a aprender en Scratch; y un modelo de la 1.1.1 abierto en Scratch.
- **Queda pendiente:** las palabras unidas por un signo se juntan («l'eau» queda en «leau»), como antes. Afecta sobre todo al francés, al catalán y al italiano.

### 2027-01-01: T-08, resto de T-10 y T-28, tareas breves (DIV-15, DIV-20, UND-12, UND-13, UND-18)

- **Commits:** [`66f41d9`](https://github.com/LearningML-Education/lml-editor/commit/66f41d9ee944cc0118723c3b661ec3d90cbb5db7) (T-08), [`149ed40`](https://github.com/LearningML-Education/lml-editor/commit/149ed406eda2aa6a73a2b7ebd2c04f0a0e47b702) (T-10) y [`d79bbcb`](https://github.com/LearningML-Education/lml-editor/commit/d79bbcb13905ac95f38520cb369dbbb49da1c7aa) (T-28).
- **T-08:** `AGENTS.md` describe las pruebas que hay. Se decide no añadir MSW: los E2E ya cubren el navegador y las pruebas de integración sustituyen `fetch`.
- **T-10:** el README explica los modelos y la comunicación con Scratch: qué contiene `lmlModel`, cuándo se borra y qué implica cambiar su formato. También avisa de arrancar con `--force` al cambiar dependencias.
- **T-28:** se retiran `src/assets`, `pills.json`, `uploadImages.js`, los dos grabadores de audio, `numeros.csv`, `textos.txt`, `vite.svg`, 9 imágenes de `public/images` y las dependencias `blueimp-md5`, `dotenv` y `jsdoc`. Los consejos de `pills.json` se pueden recuperar del historial de Git.
- **Comprobado:** la build solo pierde esas imágenes y `vite.svg`. Ningún repositorio local de LearningML ni la página principal de `learningml.org` enlazan las imágenes. En Chromium se abren los cuatro tipos de datos sin recursos perdidos, y el contenido de `lmlModel` es el descrito con los tres algoritmos.
- **Queda pendiente:** no hay pruebas automáticas del contrato con Scratch, que sugería UND-13. `encoder.name` guarda un nombre abreviado en producción, así que no identifica la codificación.

### 2027-01-01: T-12 y T-13, distancia de KNN (DIV-01, DIV-02)

- **Commits:** [`8a347ba`](https://github.com/LearningML-Education/lml-editor/commit/8a347ba18bcea1f1c4120dc89064f30f929fd92d) en el editor; [PR #2](https://github.com/LearningML-Education/lml-algorithms/pull/2) de `lml-algorithms`, versión 1.1.1 (npm no admite la 1.1.0, publicada y retirada en 2022).
- **Decisión:** la distancia es un hiperparámetro de KNN, como K. Se puede elegir entre euclídea y coseno en el modo avanzado y en el laboratorio. Con números se empieza con la euclídea; con textos, imágenes y sonidos, con el coseno.
- **Por qué no euclídea en todo:** con los datasets de ejemplo y K=5, prehistoria (textos) baja del 62 % al 44 % de aciertos y pingüinos del 96 % al 80 %. Con las características escaladas, pingüinos sube al 99 %, así que la euclídea las escala siempre.
- **Modelos guardados:** si no indican la distancia, usan el coseno, como antes.
- **T-13:** en el dibujo se mueve un punto naranja. Las líneas unen ahora los 5 vecinos más cercanos, 3 azules y 2 naranjas, como dice el texto.
- **Fallo no descrito en la auditoría:** un modelo KNN abierto en Scratch clasificaba siempre con K=5, aunque se hubiera elegido otro K en el editor. Se corrige en `lml-algorithms`.
- **Otro fallo:** desde que usa `?.` y `??`, `lml-algorithms` no se podía compilar con el webpack de Scratch, que seguía en la 1.0.34 y por eso no abría modelos Naive Bayes. También corregido.
- **Archivos:** `src/utils/knn-distance.js` (nuevo), `model-learn.js`, `model-playground.js`, `algorithm-theory/knn.*.md` (11), `algorithm-help/knn.*.md` (10), `xliff/*`, `src/i18n/*`, `tests/unit/knn-distance.test.js`, `tests/unit/knn-theory.test.js` y `tests/e2e/knn-distance.spec.js` (nuevos).
- **Comprobado:** el caso (2, 1.2) de DIV-01 da la clase cercana con la euclídea y la lejana con el coseno. Entrenando en el editor y clasificando en Scratch, con las dos distancias y K=3, los resultados coinciden.
- **Queda pendiente:** elegir la distancia desde un bloque de Scratch; un KNN creado desde cero en Scratch usa el coseno. En el laboratorio, los colores de las zonas no son los de los puntos de su clase; ya ocurría antes.

### 2027-01-01: T-10 en parte, diagrama de componentes (DIV-09)

- **Commit:** [`486169c`](https://github.com/LearningML-Education/lml-editor/commit/486169ca800dc52062cfe10e88b7b39d833e4d67).
- **Cambio:** la imagen que faltaba en el README se sustituye por un diagrama Mermaid con los 20 componentes, sacado del código.
- **Archivos:** `README.md` y `tests/unit/component-diagram.test.js` (nuevo), que falla si falta o sobra un componente. No comprueba las flechas.
- **Comprobado:** el diagrama se dibuja bien con Mermaid 11; las pruebas de Bun pasan.
- **Queda pendiente de T-10:** describir los modelos (UND-12) y el contrato con Scratch (UND-13). La API del modo servidor (UND-14) ya no se describe: se retirará con T-20.

### 2027-01-01: T-04 a T-07, guías del README (DIV-06, DIV-07, DIV-08, DIV-10, DIV-18)

- **Commit:** [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682).
- **T-04:** se clona de GitHub y se instala con Bun. Trabajar con `lml-algorithms` queda como paso opcional, con dos avisos nuevos: hay que reiniciar con `bun run dev --force` para ver sus cambios, y `bun install --force` deshace el enlace.
- **T-05:** se retiran la guía Docker de desarrollo y las referencias a `lml-dev`. Docker queda solo para producción.
- **T-06:** la tabla muestra el valor real de cada variable sin configurar, en `.env.dist` y en el `Dockerfile`. `.env.dist` pasa a `LML_ALGO_MODE=client` y se corrige la errata `BASE_URl`. El `Dockerfile` admite `BASE_URL`, `LML_ALGO_MODE` y `LML_ALGO_BASE_URL`.
- **T-07:** Scratch se despliega desde `lml-scratch-gui` con `deploy-pages.yml`, comprobado en el repositorio remoto y en sus últimas ejecuciones.
- **Archivos:** `README.md`, `.env.dist`, `Dockerfile` y `tests/unit/env-docs.test.js` (nuevo), que compara la tabla con los tres orígenes.
- **Comprobado:** la guía de instalación, seguida en una carpeta vacía, incluida la librería enlazada y un entrenamiento con el `.env.dist` nuevo, sin llamadas al servidor; 92 pruebas de Bun y la build correctas. La prueba nueva falla con el `Dockerfile` y el `.env.dist` anteriores.
- **Sin comprobar:** no se ha construido la imagen Docker, porque Docker no estaba en marcha. Se ha hecho la build con las mismas variables, con los valores por defecto y con otros. La guía se probó con Bun 1.3.11, no con la 1.3.6.
- **Queda pendiente:** el README de `lml-scratch-gui` todavía clona de GitLab; `package.json` de `lml-algorithms` apunta también a GitLab; no hay `.dockerignore`, así que la imagen copia `node_modules` y el `.env` local al construir.

### 2027-01-01: T-03, licencia (DIV-17)

- **Commit:** [`332ed45`](https://github.com/LearningML-Education/lml-editor/commit/332ed45242e5817314b285819c8501898c6aea0b).
- **Cambio:** el pie, «Acerca de», el README y `package.json` remiten a la AGPL, versión 3 o posterior (`AGPL-3.0-or-later`). Se retiran la prohibición de copiar y «Todos los derechos reservados». La marca LearningML® se trata aparte.
- **Decisiones del titular:** el pie destaca que quien modifique el programa y lo ofrezca en otro servidor debe dar acceso a su código (sección 13 de la AGPL). También pide que se avise a info@learningml.org si se usa. Es voluntario: la licencia no permite exigirlo.
- **Además:** el pie y «Acerca de», que estaban solo en español, se traducen a los 10 idiomas. El copyright pasa a 2024-2027 y «Traducciones realizadas con chatGPT», a «con IA».
- **Archivos:** `footer-copyright.js`, `about-menu.js`, `src/utils/project-links.js` (nuevo), `package.json`, `README.md`, `xliff/*`, `src/i18n/*`, `tests/components/license-texts.test.js` (nuevo) y `tests/e2e/translated-messages.spec.js`.
- **Comprobado:** las pruebas nuevas fallan con los textos anteriores; 80 pruebas de Bun correctas; en la build de producción, el pie y «Acerca de» caben en los 11 idiomas. En la suite E2E completa pasaron 26 de 27: la de descartar el modelo al cargar datos falló esperando el entrenamiento. Repetida 3 veces por separado, pasó las 3.
- **Queda pendiente:** revisión de las traducciones por hablantes de cada idioma; `lml-algorithms` se declara GPL-3.0-or-later pero no tiene fichero `LICENSE`; aclarar si la imagen del genio y los logotipos quedan bajo la AGPL.

### 2026-12-31: T-23 y T-25, textos sin traducir (DIV-13, UND-16)

- **Commit:** [`b031efa`](https://github.com/LearningML-Education/lml-editor/commit/b031efad65ef37265f5adc660b67ebd70ab33fc0).
- **Cambio:** los 18 textos que faltaban en los XLIFF y 14 que estaban escritos a mano (avisos de la API, fichero erróneo, Naive Bayes, textos de ayuda de dos casillas y `Batch`) se traducen a los 10 idiomas. Se retira `Validation`, sin uso.
- **También:** «Learn about … on ML playground», que seguía en inglés en gl, eu, de, el y nl.
- **Archivos:** `lml-algorithms-bridge.js`, `lml-app.js`, `file-menu.js`, `dataset-manager.js`, `model-eval.js`, `model-learn.js`, `xliff/*` y `src/i18n/*`.
- **Pruebas nuevas:** `tests/unit/translations.test.js` falla si un texto `msg()` no está traducido y compilado en algún idioma; `tests/integration/api-errors.spec.js` y `tests/e2e/translated-messages.spec.js` comprueban los avisos en inglés y español.
- **Comprobado:** la prueba de traducciones falla en los 10 idiomas con los XLIFF anteriores; 76 pruebas de Bun y 25 E2E correctas; en la build de producción, los textos nuevos se ven traducidos en los 11 idiomas.
- **Queda pendiente:** revisión de las traducciones por hablantes de cada idioma; los errores técnicos de `alert(error)` en `model-eval.js`; los textos `alt` y `aria-label` en inglés; y la ayuda breve de los algoritmos (T-24). El pie y «Acerca de» siguen en español: sus textos legales dependen de T-03.

### 2026-12-31: T-09, versiones de las dependencias (DIV-21)

- **Commit:** [`51af5f1`](https://github.com/LearningML-Education/lml-editor/commit/51af5f12bdc1542573a53e5ae67b20b0dae1c1de).
- **Cambio:** `bun.lock` se versiona. La imagen Docker instala con `--frozen-lockfile`, como ya hacían las pruebas y el despliegue.
- **Versiones:** no cambia ninguna. El archivo es idéntico al que genera hoy Bun 1.3.6 desde cero.
- **Duda resuelta:** sin `bun.lock`, `bun install --frozen-lockfile` termina bien y sin avisar, así que hasta ahora no fijaba nada.
- **Archivos:** `bun.lock` (nuevo), `.gitignore`, `Dockerfile` y `README.md`.
- **Comprobado:** en una copia limpia con Bun 1.3.6, la instalación congelada, las pruebas y la build son correctas; si `package.json` cambia sin actualizar `bun.lock`, la instalación falla.
- **Sin comprobar:** no se ha construido la imagen Docker.

### 2026-12-31: T-15, ejemplo de Softmax (DIV-04)

- **Commit:** [`be1ab60`](https://github.com/LearningML-Education/lml-editor/commit/be1ab60b0217e11098cde22f55d063422dab33e8).
- **Cambio:** los porcentajes pasan de 84, 11 y 5 a 84.4, 11.4 y 4.2, en el texto y en el dibujo de los 11 idiomas.
- **Decisión:** se usa un decimal en lugar del 4 % que proponía la tarea, porque 84, 11 y 4 suman 99 y el texto dice que las probabilidades suman 100 %. Se escribe con punto, como las puntuaciones del mismo ejemplo.
- **Archivos:** `algorithm-theory/neural-network.*.md` (11) y `tests/unit/softmax-theory.test.js` (nuevo), que recalcula Softmax a partir de cada texto.
- **Comprobado:** la prueba falla en los 11 idiomas con los valores anteriores; 57 pruebas de Bun y 23 E2E correctas; en la build de producción los números caben en el dibujo en todos los idiomas.

### 2026-12-31: T-22, selector de algoritmo (UND-15)

- **Commit:** [`882fa25`](https://github.com/LearningML-Education/lml-editor/commit/882fa2509e0e24a3b325f399c47926403dbddd94).
- **Confirmado:** con KNN o Naive Bayes, al pasar al modo básico y volver al avanzado el selector marcaba «red neuronal», pero el modelo seguía siendo el anterior.
- **Cambio:** el selector muestra siempre el algoritmo del modelo en uso, también al volver del laboratorio.
- **Decisión:** el modo básico usa siempre la red neuronal. Al pasar a él con KNN o Naive Bayes se descarta ese modelo y hay que volver a entrenar; si ya se usaba la red neuronal, se conserva.
- **Además:** abrir el selector sin cambiar nada ya no descarta el modelo entrenado, y elegir algoritmo con el teclado ya funciona. Antes solo se atendía al clic.
- **Archivos:** `lml-app.js`, `model-learn.js`, `src/utils/model-kind.js`, `tests/unit/model-kind.test.js`, `tests/e2e/algorithm-selector.spec.js` (nuevo) y `tests/e2e/validation-percentage.spec.js`.
- **Comprobado:** los tres fallos se reprodujeron antes del arreglo; 45 pruebas de Bun y 23 E2E correctas; build de producción en Chromium, incluida la vuelta desde el laboratorio.
- **Queda pendiente:** si se entrena la red neuronal en el avanzado con otros parámetros, por ejemplo las épocas, el básico los mantiene sin indicarlo. Al volver al avanzado, los parámetros muestran sus valores por defecto y no los últimos usados.

### 2026-12-31: T-17, porcentaje de validación (DIV-19)

- **Commit:** [`7de771b`](https://github.com/LearningML-Education/lml-editor/commit/7de771b52fdaeae978d084520ea3cfe5c5218e0c).
- **Cambio:** el control llega como máximo al 90 %. Si el porcentaje elegido no alcanza para reservar ni un ejemplo, se entrena sin validación y no se muestra la matriz de confusión.
- **Más grave de lo descrito en DIV-19:** con un porcentaje bajo y pocos datos (por ejemplo, 5 % de 10 ejemplos) no salía una matriz vacía: el entrenamiento fallaba con los tres algoritmos, sin avisar al usuario.
- **Además:** mover el control después de entrenar ya no hace aparecer una matriz vacía en «View training charts».
- **Archivos:** `src/utils/validation.js` (nuevo), `model-learn.js`, `tests/unit/validation.test.js` y `tests/e2e/validation-percentage.spec.js` (nuevos).
- **Comprobado:** las 4 pruebas E2E nuevas fallan sin el arreglo y pasan con él; 43 pruebas de Bun, 16 E2E y la build de producción correctas.
- **Queda pendiente:** no se avisa al usuario cuando el porcentaje no alcanza para reservar ejemplos. El origen del error está en `lml-algorithms`, que no se ha tocado.

### 2026-12-31: T-19, idioma al abrir Scratch (DIV-11)

- **Commit:** [`d503b56`](https://github.com/LearningML-Education/lml-editor/commit/d503b5639f447707ced19e53b37bfc484d56ab1f).
- **Cambio:** la dirección de Scratch se construye como URL y lleva un único `?locale=xx`, termine o no en `?` el valor de `URL_SCRATCH`. Se retira el `?` sobrante de la configuración y del README.
- **Archivos:** `src/utils/scratch-url.js` (nuevo), `main-menu.js`, `deploy.yml`, `Dockerfile`, `README.md`, `tests/unit/scratch-url.test.js` y `tests/e2e/open-scratch-locale.spec.js` (nuevos).
- **Comprobado:** builds de producción con el valor antiguo y el nuevo de `URL_SCRATCH`, en Chromium, mirando la dirección que se abre. No se ha abierto Scratch: su lectura de `locale` se ha revisado en el código.
- **Queda pendiente:** si la dirección del editor no lleva `?locale=`, el editor sale en inglés y Scratch en el idioma del navegador. No se ha cambiado.

### 2026-12-30: T-18 y T-21, estado del editor al cargar un dataset (UND-05 y DIV-16)

- **Commit:** [`bf121cd`](https://github.com/LearningML-Education/lml-editor/commit/bf121cd651e468edc59a4530336c7eb1017e5dfe).
- **T-18:** al cargar datos se descarta el modelo anterior también en producción. El algoritmo se identifica con `getAlgorithmName()` y no con el nombre de la clase, que cambia al minificar. También se retiran el aviso de «modelo entrenado» y los resultados de la última clasificación, que seguían en pantalla. Lo mismo ocurre al cambiar de algoritmo, que ya descartaba el modelo.
- **T-21:** el campo muestra el nombre del dataset cargado, aunque antes se hubiera escrito otro.
- **Además:** volver a elegir el mismo fichero no hacía nada, porque el navegador no emite `change`. Ahora se carga de nuevo.
- **Archivos:** `file-menu.js`, `input-menu.js`, `model-learn.js`, `model-eval.js` y `tests/e2e/load-dataset-state.spec.js` (nuevo).
- **Comprobado:** builds de producción de antes y después en Chromium, con los tres algoritmos; las 2 pruebas nuevas fallan sin el arreglo y pasan con él; 33 pruebas de Bun correctas. En la suite E2E completa pasaron 10 de 11: falló la de insectos porque la descarga de Bulma agotó el tiempo de espera. Repetida 4 veces, pasó las 4.
- **Queda pendiente:**
    - `remove-label` sin `composed` y la documentación de eventos (DIV-16).
    - `localStorage` conserva el modelo anterior hasta el siguiente entrenamiento, y Scratch lo lee de ahí. Visto en el código, sin reproducir.
    - Los E2E dependen de la red real (Bulma en jsDelivr, UND-07), en contra de `AGENTS.md`. Si esa descarga falla, la barra de resultados tampoco se ve en la web.

### 2026-12-30: T-01 y T-02, pérdidas de datos (UND-01 y UND-02)

- **Commit:** [`4f529db`](https://github.com/LearningML-Education/lml-editor/commit/4f529dbe9fae549449d132b0152a4b4520b12982).
- **T-01:** el fichero se interpreta completo antes de tocar el dataset. Si es erróneo, se avisa y se conservan los ejemplos, el tipo de datos y el nombre del proyecto.
- **T-02:** renombrar una clase con un nombre ya usado se bloquea con un aviso y el campo sigue abierto. Se eligió bloquear y no fusionar porque la fusión no se puede deshacer.
- **Archivos:** `src/utils/dataset.js` (nuevo), `src/components/main-menu/file-menu.js`, `src/components/model-editor/dataset-manager.js`, `xliff/*` y `src/i18n/*` (aviso nuevo en 10 idiomas), `tests/unit/dataset.test.js` (nuevo).
- **Comprobado:** 33 pruebas de Bun correctas, 15 de ellas nuevas; ambos casos en Chromium sobre la build de producción; 4 de los 9 E2E, los que cargan datasets. Los otros 5 no se ejecutaron.
- **Queda pendiente:** revisar las traducciones del aviso nuevo. El aviso de fichero erróneo sigue solo en español (UND-16) y cargar datos en producción no descarta el modelo anterior (UND-05).

## Cómo registrar un arreglo

1. Cambiar el **Estado** de la tarea y los totales en este documento.
2. Añadir una entrada al registro: commit, cambio, archivos, comprobaciones y lo que queda pendiente.
3. Cambiar el **Estado** del hallazgo en `03-divergencias.md` o `04-funcionalidades-no-documentadas.md`. Si solo se resuelve una parte, dejarlo **En curso**.
4. Actualizar la tabla de avance de `01-resumen-ejecutivo.md`.

La matriz (`02`), la metodología (`06`) y el porcentaje de coincidencia no cambian: son la foto del commit auditado. Para obtener cifras nuevas hay que repetir la auditoría sobre otro commit.

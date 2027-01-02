# Funcionalidades y comportamientos no documentados

Commit auditado: [`8b7cb4f`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955) (`main`, v2.0.2). «No documentado» significa que no se explica **en este repositorio**. El manual externo que enlaza el menú no se ha revisado y podría cubrir parte de la documentación de usuario.

Total: 18 (P0: 2, P1: 5, P2: 8, P3: 3).

Los hallazgos describen el commit auditado y no se reescriben al corregirlos: cambia su **Estado**. El detalle de cada arreglo está en el [registro de arreglos](05-plan-actualizacion.md#registro-de-arreglos).

## Prioridad P0

### UND-01: Cargar un fichero inválido borra los datos actuales

- **Estado:** Corregido el 2026-12-30 en [`4f529db`](https://github.com/LearningML-Education/lml-editor/commit/4f529dbe9fae549449d132b0152a4b4520b12982) (T-01)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** El dataset se vacía antes de interpretar el fichero. Si el JSON es erróneo, aparece un aviso y los datos ya se han perdido.
- **Evidencia:** [file-menu.js:157-163](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L157-L163), [file-menu.js:165-166](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L165-L166), [file-menu.js:214-216](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L214-L216)
- **Impacto:** Pérdida del trabajo no guardado. Presente desde [`37666df`](https://github.com/LearningML-Education/lml-editor/commit/37666df213cc0ccd44045279f2e4d89c0deb67cf).
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas

### UND-02: Renombrar una clase con un nombre existente reemplaza la otra

- **Estado:** Corregido el 2026-12-30 en [`4f529db`](https://github.com/LearningML-Education/lml-editor/commit/4f529dbe9fae549449d132b0152a4b4520b12982) (T-02)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** El cambio de nombre asigna los ejemplos al nuevo nombre sin comprobar si ya existe: los de la otra clase desaparecen sin aviso.
- **Evidencia:** [dataset-manager.js:43-55](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/dataset-manager.js#L43-L55)
- **Impacto:** Pérdida silenciosa de ejemplos. Lógica de [`1f78dc0`](https://github.com/LearningML-Education/lml-editor/commit/1f78dc084fe465f200fc4b41ee366cd81472c9dc).
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas

## Prioridad P1

### UND-03: El trabajo no se conserva al recargar

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** El dataset vive solo en memoria. Abrir o recargar el editor, «Nuevo» o el logotipo lo pierden sin confirmación, y además se borra el modelo de `localStorage` (también si se abre otra pestaña).
- **Evidencia:** [lml-app.js:172](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L172), [lml-app.js:205-212](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L205-L212), [file-menu.js:333](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L333)
- **Impacto:** Hay que guardar el dataset a mano; nadie lo advierte.
- **Actuación:** Actualizar documentación; Solicitar decisión funcional o pedagógica

### UND-04: El reconocimiento de textos solo admite letras a-z y cifras

- **Estado:** Corregido el 2027-01-02 en [PR #4](https://github.com/LearningML-Education/lml-algorithms/pull/4) de `lml-algorithms` (T-16)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Se eliminan tildes, ñ, ç y todo alfabeto no latino. «Año canción niño» queda en `ao`, `cancin`, `nio`; un texto en griego no produce ninguna palabra, aunque la interfaz se ofrece en griego.
- **Evidencia:** `lml-algorithms@1.0.38/src/feature-extraction/bowEncoder.js:5-7`
- **Impacto:** Textos en griego inservibles y colisiones de palabras en español, catalán, gallego, portugués, francés o alemán.
- **Actuación:** Revisar implementación; Solicitar decisión funcional o pedagógica; Añadir o mejorar pruebas

### UND-05: En producción, cargar un dataset no descarta el modelo entrenado

- **Estado:** Corregido el 2026-12-30 en [`bf121cd`](https://github.com/LearningML-Education/lml-editor/commit/bf121cd651e468edc59a4530336c7eb1017e5dfe) (T-18)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Al cargar datos se pide reiniciar el algoritmo con `constructor.name`. En la build minificada las clases tienen otro nombre, ninguna condición coincide y se conserva el modelo anterior; en desarrollo sí se reinicia.
- **Evidencia:** [file-menu.js:169-175](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L169-L175), [lml-app.js:272-285](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L272-L285)
- **Impacto:** Se puede clasificar o guardar con un modelo de otros datos hasta volver a entrenar. Comprobado que la build cambia los nombres (`Kye`, `Zye`, `Nye`), no en navegador. [`c08a0f9`](https://github.com/LearningML-Education/lml-editor/commit/c08a0f96873ce9d76c20cf5cfb3102657ae4c563) corrigió el mismo fallo en otro componente.
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas

### UND-06: Un modelo guardado no se puede volver a abrir en el editor

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Existe «Guardar modelo» (`.mdl`), pero ninguna opción para cargarlo. La librería sí tiene `loadFromZipContent`.
- **Evidencia:** [file-menu.js:333-342](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L333-L342), `lml-algorithms@1.0.38/src/algorithms/sequential.js:249-304`
- **Impacto:** Quien guarde solo el modelo no puede retomar el proyecto en el editor.
- **Actuación:** Actualizar documentación; Solicitar decisión funcional o pedagógica

### UND-07: La página usa servicios externos

- **Estado:** En curso: estilos locales en [`8566c97`](https://github.com/LearningML-Education/lml-editor/commit/8566c9736af6a54a6198f06ec87ccdc705ff4063) y modelo de sonidos local en [`80cd845`](https://github.com/LearningML-Education/lml-editor/commit/80cd845e1a3996c2d1a013df0743df57290febc2) (T-27). Faltan Google Analytics e informar de ello
- **Documentación afectada:** Usuario y técnica · **Confianza:** alto
- **Comportamiento:** Google Analytics al abrir la página, estilos Bulma desde jsDelivr y el modelo de voz desde `storage.googleapis.com`.
- **Evidencia:** [index.html:9-22](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/index.html#L9-L22), [lml-app.js:106-108](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L106-L108), `lml-algorithms@1.0.38/src/feature-extraction/audioEncoder.js:7-10`
- **Impacto:** Relevante para centros educativos (privacidad de menores) y para uso sin conexión. El CHANGELOG solo menciona la etiqueta de Analytics.
- **Actuación:** Solicitar decisión funcional o pedagógica; Actualizar documentación

## Prioridad P2

### UND-08: Mínimos para entrenar

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Hacen falta 2 clases y al menos 3 ejemplos en cada una. El aviso no dice la cifra.
- **Evidencia:** [model-learn.js:160-184](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L160-L184)
- **Impacto:** Ensayo y error.
- **Actuación:** Actualizar documentación

### UND-09: Reglas de entrada de datos

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Un ejemplo por línea; los repetidos se descartan; en números, la primera línea errónea detiene la carga y conserva las anteriores. Al cargar un JSON los números se redondean a 4 decimales, pero no al escribirlos.
- **Evidencia:** [dataset-manager.js:107-121](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/dataset-manager.js#L107-L121), [file-menu.js:147-155](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L147-L155)
- **Impacto:** Diferencias entre lo introducido y lo recuperado.
- **Actuación:** Actualizar documentación; Solicitar decisión funcional o pedagógica

### UND-10: Formatos de fichero

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario y técnica · **Confianza:** alto
- **Comportamiento:** Dataset: JSON `{type, data}`, guardado sin extensión. Modelo: ZIP `.mdl` con topología y pesos, `features` o `parameters`, más metadatos y tipo de dato (con vocabulario en texto).
- **Evidencia:** [file-menu.js:98-118](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L98-L118), [file-menu.js:120-145](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L120-L145), `lml-algorithms@1.0.38/src/algorithms/knn.js:403-418`
- **Impacto:** No se pueden preparar datos fuera ni validar ficheros.
- **Actuación:** Actualizar documentación

### UND-11: Playground

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Usuario · **Confianza:** alto
- **Comportamiento:** Patrones, dibujo a mano, 2 a 8 clases, 10 a 300 muestras, ruido 0 a 1. Valores iniciales distintos del editor: K=7 frente a 5, 35 épocas frente a 20, lote 12 frente a 10, tasa 0,01 frente a 0,001.
- **Evidencia:** [model-playground.js:727-766](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-playground.js#L727-L766), [model-playground.js:889-899](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-playground.js#L889-L899), [model-learn.js:527-566](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L527-L566)
- **Impacto:** Solo aparece en el CHANGELOG.
- **Actuación:** Actualizar documentación

### UND-12: Arquitectura de los modelos

- **Estado:** Corregido el 2027-01-01 en [`149ed40`](https://github.com/LearningML-Education/lml-editor/commit/149ed406eda2aa6a73a2b7ebd2c04f0a0e47b702) (T-10)
- **Documentación afectada:** Técnica · **Confianza:** alto
- **Comportamiento:** Red con capas densas de 200 y 100, ReLU, Softmax y Adam. Imágenes con MobileNet v1 1.00 (1024 características) y texto como bolsa de palabras.
- **Evidencia:** `lml-algorithms@1.0.38/src/algorithms/sequential.js:317-352`, `lml-algorithms@1.0.38/src/feature-extraction/mobilenet.js:18-46`
- **Impacto:** Falta en las guías; el comentario de la librería habla de una sola capa oculta.
- **Actuación:** Actualizar documentación

### UND-13: Contrato con Scratch

- **Estado:** Corregido el 2027-01-01 en [`149ed40`](https://github.com/LearningML-Education/lml-editor/commit/149ed406eda2aa6a73a2b7ebd2c04f0a0e47b702) (T-10)
- **Documentación afectada:** Técnica · **Confianza:** alto
- **Comportamiento:** El modelo se deja en `localStorage` (`lmlModel`) y se avisa por `BroadcastChannel` `lml-editor` con `updateModel`. Exige el mismo origen; solo hay un modelo por navegador.
- **Evidencia:** [model-learn.js:301-310](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L301-L310)
- **Impacto:** Integración crítica sin especificar; el README solo menciona compartir `localStorage`.
- **Actuación:** Actualizar documentación; Añadir o mejorar pruebas

### UND-14: API y credenciales del modo servidor

- **Estado:** Pendiente
- **Documentación afectada:** Técnica · **Confianza:** alto
- **Comportamiento:** Rutas `/api/lml/v2/...`, token `qr_token` y cabeceras de estudiante tomadas de `localStorage`.
- **Evidencia:** [lml-algorithms-bridge.js:37-53](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L37-L53), [lml-algorithms-bridge.js:126](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L126)
- **Impacto:** No se puede implantar un servidor compatible solo con la documentación.
- **Actuación:** Actualizar documentación

### UND-15: El algoritmo elegido puede no ser el que se entrena

- **Estado:** Corregido el 2026-12-31 en [`882fa25`](https://github.com/LearningML-Education/lml-editor/commit/882fa2509e0e24a3b325f399c47926403dbddd94) (T-22)
- **Documentación afectada:** Usuario · **Confianza:** medio
- **Comportamiento:** Al volver al modo avanzado, el selector muestra red neuronal pero se conserva el último modelo. Con KNN previo se entrenaría KNN sin K, con 3 vecinos. Además, un clic en el selector descarta el modelo entrenado.
- **Evidencia:** [model-learn.js:71](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L71), [model-learn.js:185-187](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L185-L187), [model-learn.js:866-867](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L866-L867), [lml-app.js:249-255](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L249-L255)
- **Impacto:** Resultados atribuidos a otro algoritmo. Análisis estático, sin reproducir.
- **Actuación:** Investigar más antes de decidir; Revisar implementación; Añadir o mejorar pruebas

## Prioridad P3

### UND-16: Textos fuera del sistema de traducción

- **Estado:** Corregido el 2026-12-31 en [`b031efa`](https://github.com/LearningML-Education/lml-editor/commit/b031efad65ef37265f5adc660b67ebd70ab33fc0) (T-25)
- **Documentación afectada:** Usuario y técnica · **Confianza:** alto
- **Comportamiento:** Avisos de error solo en español y algún texto solo en inglés.
- **Evidencia:** [file-menu.js:215](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L215), [lml-algorithms-bridge.js:73-90](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L73-L90), [model-eval.js:288](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-eval.js#L288)
- **Impacto:** Mensajes incomprensibles en otros idiomas.
- **Actuación:** Revisar implementación

### UND-17: Parámetro `?locale=`

- **Estado:** Corregido el 2027-01-02 en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc` (T-26)
- **Documentación afectada:** Técnica · **Confianza:** alto
- **Comportamiento:** Fija el idioma; sin él se usa inglés, no el idioma del navegador.
- **Evidencia:** [localization.js:10-14](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/localization.js#L10-L14)
- **Impacto:** Útil para enlazar en un idioma concreto.
- **Actuación:** Actualizar documentación

### UND-18: Restos sin uso

- **Estado:** Corregido el 2027-01-01 en [`d79bbcb`](https://github.com/LearningML-Education/lml-editor/commit/d79bbcb13905ac95f38520cb369dbbb49da1c7aa) (T-28)
- **Documentación afectada:** Técnica · **Confianza:** medio
- **Comportamiento:** `src/assets/i18n`, `pills.json`, `uploadImages.js`, los dos grabadores de audio y `jsdoc` no se referencian desde el código, las pruebas ni la configuración.
- **Evidencia:** [uploadImages.js:1-7](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/uploadImages.js#L1-L7), [package.json:35-40](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L35-L40)
- **Impacto:** Inducen a editar traducciones que no tienen efecto.
- **Actuación:** Investigar más antes de decidir; Revisar implementación

## Detalles internos que no necesitan documentación

Trazas de consola, refresco periódico de la lista de clases, menús que se cierran entre sí, reintentos de iconos, gráficas dentro de un `iframe` y paso automático a CPU si falla WebGL.

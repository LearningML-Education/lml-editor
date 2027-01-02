# Changelog

Este archivo resume los cambios de cada versión.
Formato basado en Keep a Changelog.

En este repositorio solo tienen tag las versiones desde la v2.0.1. Las anteriores se enlazan por sus commits. En el historial no hay rastro de las versiones beta5, beta6, beta9 y beta10.

## [v2.0.2]

### Corregido
- `URL_SCRATCH` actualizado: el botón de Scratch ("el gatito") apuntaba al repositorio retirado `lml-scratch` (`https://learningml-education.github.io/lml-scratch/`); ahora apunta al repositorio que realmente se despliega, `lml-scratch-gui` (`https://learningml.org/lml-scratch-gui/`). Corregido en `deploy.yml`, `Dockerfile` y `README.md`.

## [v2.0.1]

Release de prueba sin cambios funcionales respecto a v2.0.0, para verificar el
funcionamiento del proceso de publicación (versionado, tag y despliegue).

## [v2.0.0]

Cambios: [`6450cc4...31c23fc`](https://github.com/LearningML-Education/lml-editor/compare/6450cc4...31c23fc)

### Corregido
- Borrado de ejemplo individual desde una clase ya no deja el dato huérfano en el dataset (fix del modal que obtenía null por getAttribute).
- Modal de agregar ejemplos ahora muestra texto correcto según tipo de modelo (numérico vs texto), en lugar de siempre decir "text examples".

### Commits destacados
- [`6c302bb`](https://github.com/LearningML-Education/lml-editor/commit/6c302bbbffcc09bf66ab80ccff1eab3d86d9427f) fix: ejemplo borrado de clase ya no se elimina del dataset
- [`9794c08`](https://github.com/LearningML-Education/lml-editor/commit/9794c0849bbfdd5f84271b438f9ad56c78ac7729) feat: modal de agregar ejemplos es dinámico según tipo de modelo

## [v2.0.0-beta16]

Cambios: [`a4f44b0...6450cc4`](https://github.com/LearningML-Education/lml-editor/compare/a4f44b0...6450cc4)

### Cambiado
- El bloque de sponsors del footer muestra el logo y enlace de Fundación Cruzando.

### Añadido
- Test de componente para verificar el sponsor visible configurado en el pie.

## [v2.0.0-beta15]

Cambios: [`305868f...a4f44b0`](https://github.com/LearningML-Education/lml-editor/compare/305868f...a4f44b0)

### Corregido
- El selector de modo del menú principal pasa a un interruptor compacto de dos posiciones `Basic | Advanced`, más claro y menos intrusivo.

### Commits destacados
- [`2f90c8a`](https://github.com/LearningML-Education/lml-editor/commit/2f90c8ae5744bbcd219ee32938ab8e700eecdfee) Clarify advanced mode switch

## [v2.0.0-beta14]

Cambios: [`f74643f...305868f`](https://github.com/LearningML-Education/lml-editor/compare/f74643f...305868f)

### Corregido
- La skill `release-manager` refleja el orden real del proceso de release: primero push de `main` y después creación y push de la tag.

### Commits destacados
- [`20000be`](https://github.com/LearningML-Education/lml-editor/commit/20000be3ec03364d6c76a6c355c9927613245be6) Fix release manager skill flow

## [v2.0.0-beta13]

Cambios: [`2044f83...f74643f`](https://github.com/LearningML-Education/lml-editor/compare/2044f83...f74643f)

### Añadido
- Nueva skill `release-manager` para guiar el proceso de releases del repositorio.

### Cambiado
- Documentación y configuración de tests alineadas con la separación real entre Bun y Playwright.
- `.codex` y `test-results/` pasan a ignorarse en git para no interferir con el flujo de release.

### Corregido
- Renderizado de iconos Font Awesome migrado a dependencias locales sin depender de CDNs externos.
- Mayor robustez en la espera de entrenamiento E2E y en el comportamiento del comando `test:e2e`.

### Commits destacados
- [`a1f03be`](https://github.com/LearningML-Education/lml-editor/commit/a1f03be37a0136d34701d0066e22dbba66cf50af) Fix E2E training wait robustness and align test:e2e CLI behavior
- [`b740613`](https://github.com/LearningML-Education/lml-editor/commit/b740613034f922d5400c386a4f97c4055c840634) Migrate Font Awesome to local packages
- [`cbf8eb2`](https://github.com/LearningML-Education/lml-editor/commit/cbf8eb2504682e52b3864f9e1eba7bc18121b246) Clarify test runner documentation
- [`5671cde`](https://github.com/LearningML-Education/lml-editor/commit/5671cdebc32ac97005a990b44abcb91becfc72dd) Add release manager skill

## [v2.0.0-beta12]

Cambios: [`0792a80...2044f83`](https://github.com/LearningML-Education/lml-editor/compare/0792a80...2044f83)

### Corregido
- Detección de la red neuronal en la aplicación publicada.
- Esperas más estables en los tests E2E de entrenamiento.

### Commits
- [`c08a0f9`](https://github.com/LearningML-Education/lml-editor/commit/c08a0f96873ce9d76c20cf5cfb3102657ae4c563) Fix sequential model detection in prod and gate deploy on full test suite
- [`c600ae2`](https://github.com/LearningML-Education/lml-editor/commit/c600ae2059b54f619e057b90dda2d508a3195e7a) Stabilize e2e training waits across model learning flows

## [v2.0.0-beta11]

Cambios: [`63d7672...0792a80`](https://github.com/LearningML-Education/lml-editor/compare/63d7672...0792a80)

### Cambiado
- Dirección del manual en el menú "Aprender".

### Corregido
- Error de carga de módulos CommonJS en el navegador.

### Commits
- [`2d1392c`](https://github.com/LearningML-Education/lml-editor/commit/2d1392cbbb97dfc0f3780b852de27e3adce6cc4b) fix module problem
- [`bc37804`](https://github.com/LearningML-Education/lml-editor/commit/bc3780408f6518e281f4be77902f5cc6390a5a8e) se cambia la url del manual

## [v2.0.0-beta8] 

Cambios: [`10e30b8...63d7672`](https://github.com/LearningML-Education/lml-editor/compare/10e30b8...63d7672)

### Añadido
- Migración de la UI a Shadow DOM y ajuste del overlay de métricas del playground.
- Integración de Naive Bayes en modo avanzado y carga de teoría/ayuda desde markdown localizado.
- Nueva página avanzada de playground y mejoras de UX (clases, dataset, modo draw, controles).
- Métricas de entrenamiento ANN en playground.
- Baseline de tests con `bun:test` (unit/component/integration).
- Nuevos tests E2E para flujos de texto, imagen, números y datasets.

### Cambiado
- Migración de Node a Bun.
- Ajustes visuales de modal de aprendizaje y presentación del playground.
- Mejora de textos y traducciones en ayuda/theory.
- Ajustes de formularios y labels del playground.
- Separación/organización de suites de tests.

### Corregido
- Dropdown de `File` que se quedaba abierto.
- Estilos de contenido markdown de ayuda.
- Escala y leyenda en gráficas/matriz de confusión del entrenamiento.
- Renderizado de iconos Font Awesome dentro de Shadow DOM.
- Fallback de CPU en Chrome controlado por variable de entorno.

### Commits destacados
- [`580cafd`](https://github.com/LearningML-Education/lml-editor/commit/580cafd8e66dc269f0a2086bc90cf847eaddb94a) Migrate UI to Shadow DOM and fix playground metrics overlay
- [`b694e11`](https://github.com/LearningML-Education/lml-editor/commit/b694e115fe593f368c672aa535c25436d1ef522e) feat: integrate naive bayes in advanced mode and bridge
- [`29be0cd`](https://github.com/LearningML-Education/lml-editor/commit/29be0cde8a5c77f3cb9dd25e2b10643c375e83d4) feat: move playground to standalone advanced page
- [`023419b`](https://github.com/LearningML-Education/lml-editor/commit/023419b519421ede490ac6a657aa54f0f441ee10) Fix file menu dropdown getting stuck open
- [`d7a6379`](https://github.com/LearningML-Education/lml-editor/commit/d7a63793db4f60123e34e621e512177caa80e3ee) Fix Font Awesome icons rendering inside Shadow DOM
- [`120509d`](https://github.com/LearningML-Education/lml-editor/commit/120509ddc20c5f13a80237c8aca7bb03dfc8b867) Add E2E tests for text, image, number, and dataset flows

## [v2.0.0-beta7]

### Cambiado
- Actualización de versión.
- Alta de tag/configuración de Google Analytics.

### Commits
- [`10e30b8`](https://github.com/LearningML-Education/lml-editor/commit/10e30b85226dea3992b4f06b6be9fc1d37a0cde3) version
- [`344cfb7`](https://github.com/LearningML-Education/lml-editor/commit/344cfb7e29f3d512b24bcc35d3cdf547d1bac87e) tag de google analytics

## [v2.0.0-beta4] 

### Cambiado
- Corrección de menús desplegados en móvil.
- Visualización del número de versión en el menú principal.

### Commits
- [`ff02d31`](https://github.com/LearningML-Education/lml-editor/commit/ff02d314186b6cd855ce83655250d56a21134f1d) se arregla el problema de los menus que aparecían desplegados en versión móvil
- [`12e6255`](https://github.com/LearningML-Education/lml-editor/commit/12e62557949fc0be64fcdd6965e60f904b0ccd71) se muestra el nº de versión en el menú principal

## [v2.0.0-beta3] 

### Cambiado
- Sin cambios funcionales respecto a `v2.0.0-beta2` (tags sobre el mismo estado de código).

## [v2.0.0-beta2] 

### Añadido
- Soporte de `BASE_URL` con `base href` configurable por variable de entorno.

### Commits
- [`1da10f2`](https://github.com/LearningML-Education/lml-editor/commit/1da10f23d369bae187e34b8db67cbd316dce13f0) se añade base href="/loquesea/ usando la variable de entorno BASE_URL

## [v2.0.0-beta1] 

### Añadido
- Pipeline CI/CD.

### Commits
- [`a663b06`](https://github.com/LearningML-Education/lml-editor/commit/a663b062c9806dcac0dfa3fd498b2738584956fc) pipeline CI/CD

# Matriz de trazabilidad

Foto del commit auditado: no refleja arreglos posteriores, que se siguen en el [registro de arreglos](05-plan-actualizacion.md#registro-de-arreglos).

Commit auditado: [`8b7cb4f`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955) (`main`, v2.0.2). Cada fila agrupa afirmaciones equivalentes. El detalle de las divergencias está en [03-divergencias.md](03-divergencias.md).

| Resultado | Afirmaciones |
|---|---|
| COINCIDENTE | 31 |
| DESACTUALIZADA | 4 |
| INCORRECTA | 10 |
| PARCIAL | 6 |
| NO IMPLEMENTADA | 1 |
| AMBIGUA | 0 |
| NO VERIFICADA | 2 |
| **Total** | 54 |

## 1. Funcionalidades

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-01 | Reconocimiento de texto, imagen, números y sonido | [model-selector.js:37-77](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-selector/model-selector.js#L37-L77) | [lml-app.js:220-227](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/lml-app.js#L220-L227) | COINCIDENTE |  |
| AF-02 | Modos básico y avanzado en un interruptor | [CHANGELOG.md:38-46](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L38-L46) | [mode-toggle-menu.js:91-115](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/mode-toggle-menu.js#L91-L115) | COINCIDENTE | Con prueba de componente |
| AF-03 | Playground en página avanzada, con dibujo y métricas de la red | [CHANGELOG.md:86-87](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L86-L87) | [model-playground.js:568-609](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-playground.js#L568-L609) | COINCIDENTE |  |
| AF-04 | El sponsor visible es Fundación Cruzando | [CHANGELOG.md:28-36](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L28-L36) | [footer-sponsors.js:18-35](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/footers/footer-sponsors.js#L18-L35) | COINCIDENTE | Con prueba de componente |
| AF-05 | El menú muestra la versión | [CHANGELOG.md:125-131](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L125-L131) | [main-menu.js:144-147](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/main-menu.js#L144-L147) | COINCIDENTE |  |
| AF-06 | La interfaz informa de las condiciones de uso | [about-menu.js:46-47](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/about-menu.js#L46-L47) | [LICENSE:1-2](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/LICENSE#L1-L2) | INCORRECTA (DIV-17) |  |

## 2. Algoritmos

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-07 | Algoritmos activos: red neuronal, KNN y Naive Bayes | [CHANGELOG.md:85](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L85) | [model-learn.js:866-871](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L866-L871) | COINCIDENTE | Solo elegibles en modo avanzado |
| AF-08 | KNN compara distancias | [knn.es.md:11](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L11) | `lml-algorithms@1.0.38/src/algorithms/knn.js:107-145` | INCORRECTA (DIV-01) |  |
| AF-09 | Confianza de KNN = vecinos de la clase / K | [knn.es.md:17-31](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L17-L31) | `lml-algorithms@1.0.38/src/algorithms/knn.js:252-261` | COINCIDENTE | K se limita al total de ejemplos |
| AF-10 | Dibujo de los 5 vecinos | [knn.es.md:64-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L64-L70) | [knn.es.md:47-58](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L47-L58) | INCORRECTA (DIV-02) |  |
| AF-11 | Hiperparámetro de KNN | [knn.es.md:5](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-help/knn.es.md?plain=1#L5) | [model-learn.js:558-566](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L558-L566) | COINCIDENTE |  |
| AF-12 | Naive Bayes: producto de probabilidades, independencia y normalización | [naive-bayes.es.md:24-34](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/naive-bayes.es.md?plain=1#L24-L34) | `lml-algorithms@1.0.38/src/algorithms/naive-bayes.js:203-242` | COINCIDENTE | Calculado con logaritmos |
| AF-13 | Naive Bayes: ejemplo con presencia de palabras | [naive-bayes.es.md:36-57](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/naive-bayes.es.md?plain=1#L36-L57) | `lml-algorithms@1.0.38/src/algorithms/naive-bayes.js:139-184` | PARCIAL (DIV-03) |  |
| AF-14 | Hiperparámetros de Naive Bayes | [naive-bayes.es.md:5-6](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-help/naive-bayes.es.md?plain=1#L5-L6) | `lml-algorithms@1.0.38/src/algorithms/naive-bayes.js:203-242` | COINCIDENTE |  |
| AF-15 | Red con una o más capas ocultas, retropropagación y Softmax | [neural-network.es.md:5-33](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/neural-network.es.md?plain=1#L5-L33) | `lml-algorithms@1.0.38/src/algorithms/sequential.js:317-352` | COINCIDENTE | Son dos capas ocultas |
| AF-16 | Ejemplo numérico de Softmax | [neural-network.es.md:36-43](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/neural-network.es.md?plain=1#L36-L43) | `lml-algorithms@1.0.38/src/algorithms/sequential.js:332-337` | INCORRECTA (DIV-04) |  |
| AF-17 | Hiperparámetros de la red: épocas, lote y tasa | [neural-network.es.md:5-7](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-help/neural-network.es.md?plain=1#L5-L7) | [model-learn.js:141-148](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L141-L148) | COINCIDENTE |  |

## 3. Restricciones

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-18 | Porcentaje de validación de 0 a 100 | [model-learn.js:883-897](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L883-L897) | `lml-algorithms@1.0.38/src/algorithms/util.js:70-97` | INCORRECTA (DIV-19) |  |
| AF-19 | Hay que entrenar antes de clasificar o guardar | [model-eval.js:35-40](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-eval.js#L35-L40) | [file-menu.js:120-125](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L120-L125) | COINCIDENTE |  |

## 4. Datos

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-20 | Cargar y guardar datasets | [file-menu.js:334-337](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L334-L337) | [file-menu.js:98-118](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L98-L118) | COINCIDENTE | E2E existente, no ejecutado |
| AF-21 | Borrar un ejemplo lo elimina del dataset | [CHANGELOG.md:21](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L21) | [dataset-manager.js:147-163](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/dataset-manager.js#L147-L163) | COINCIDENTE |  |

## 5. Modelos

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-22 | Tras entrenar se puede probar y usar en Scratch | [model-learn.js:913](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L913) | [model-learn.js:301-310](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L301-L310) | COINCIDENTE | Contrato confirmado en el código de `lml-scratch-gui` |
| AF-23 | Los algoritmos pueden ejecutarse en servidor | [README.md:157-165](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L157-L165) | [lml-algorithms-bridge.js:402-404](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L402-L404) | PARCIAL (DIV-05) |  |
| AF-24 | Por defecto los algoritmos son locales | [README.md:159](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L159) | [lml-algorithms-bridge.js:4](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L4) | COINCIDENTE | Salvo si se copia `.env.dist` (DIV-06) |

## 6. Idiomas

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-25 | Proceso de extracción y compilación de traducciones | [README.md:306-323](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L306-L323) | [lit-localize.json:1-27](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/lit-localize.json#L1-L27) | PARCIAL (DIV-13) |  |
| AF-26 | Ayuda localizada | [CHANGELOG.md:85](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L85) | [model-learn.js:590-602](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L590-L602) | PARCIAL (DIV-12) |  |
| AF-27 | Teoría localizada | [CHANGELOG.md:85](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L85) | [model-playground.js:18](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-playground.js#L18) | COINCIDENTE | 11 idiomas con la misma estructura y cifras |

## 7. Interfaz

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-28 | El menú Archivo se cierra correctamente | [CHANGELOG.md:99](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L99) | [file-menu.js:71-84](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L71-L84) | COINCIDENTE |  |
| AF-29 | Iconos Font Awesome sin CDN | [CHANGELOG.md:70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L70) | [fontawesome.js:1-30](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/utils/fontawesome.js#L1-L30) | COINCIDENTE | Bulma sí usa CDN (UND-07) |

## 8. Arquitectura

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-30 | Bun, Lit y ESM | [AGENTS.md:10-12](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L10-L12) | [package.json:5-6](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L5-L6) | COINCIDENTE |  |
| AF-31 | Estructura de `src`, `tests` y `xliff` | [AGENTS.md:36-55](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L36-L55) | [lit-localize.json:22-25](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/lit-localize.json#L22-L25) | COINCIDENTE | Orientativa |
| AF-32 | Convención de eventos y Shadow DOM | [AGENTS.md:64-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L64-L70) | [file-menu.js:229-232](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L229-L232) | PARCIAL (DIV-16) |  |
| AF-33 | Diagrama de componentes | [README.md:325-327](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L325-L327) | `doc/` no existe | DESACTUALIZADA (DIV-09) |  |
| AF-34 | Compilaciones reproducibles | [AGENTS.md:27-29](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L27-L29) | [.gitignore:14](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.gitignore#L14) | INCORRECTA (DIV-21) |  |

## 9. Desarrollo

| Id | Afirmación | Documentación | Implementación | Resultado | Nota |
|---|---|---|---|---|---|
| AF-35 | Despliegue automático con tags `vX.Y.Z` | [README.md:13-19](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L13-L19) | [deploy.yml:3-7](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L3-L7) | COINCIDENTE |  |
| AF-36 | Despliegue manual | [README.md:21-24](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L21-L24) | [deploy.yml:7](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L7) | COINCIDENTE |  |
| AF-37 | Variables de la build de Pages | [README.md:28-34](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L28-L34) | [deploy.yml:37-42](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L37-L42) | COINCIDENTE |  |
| AF-38 | Valor de `URL_SCRATCH` acabado en `?` | [README.md:217](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L217) | [main-menu.js:50-54](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/main-menu.js#L50-L54) | INCORRECTA (DIV-11) |  |
| AF-39 | Despliegue de Scratch | [README.md:39-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L39-L70) | [CHANGELOG.md:9](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L9) | DESACTUALIZADA (DIV-10) |  |
| AF-40 | Entorno con Docker en 5173 | [README.md:91-105](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L91-L105) | [Dockerfile:15-16](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L15-L16) | DESACTUALIZADA (DIV-07) |  |
| AF-41 | Clonado e instalación | [README.md:111-136](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L111-L136) | [README.md:3-4](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L3-L4) | DESACTUALIZADA (DIV-08) |  |
| AF-42 | `bun run dev` y proxy `/scratch/` | [README.md:138-155](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L138-L155) | [vite.config.js:29-38](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/vite.config.js#L29-L38) | COINCIDENTE | Análisis estático |
| AF-43 | Imagen de producción en el puerto 80 | [README.md:173-189](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L173-L189) | [Dockerfile:15-16](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L15-L16) | COINCIDENTE | Análisis estático; la URL de clonado es DIV-08 |
| AF-44 | Valores por defecto de variables | [README.md:200-211](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L200-L211) | [vite.config.js:15-23](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/vite.config.js#L15-L23) | INCORRECTA (DIV-06) |  |
| AF-45 | Configuración de producción con ARG | [README.md:197](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L197) | [Dockerfile:3-9](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L3-L9) | PARCIAL (DIV-18) |  |
| AF-46 | `BASE_URL` para desplegar en subpath | [README.md:213-219](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L213-L219) | [vite.config.js:5-14](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/vite.config.js#L5-L14) | COINCIDENTE | Build ejecutada con `/lml-editor/` |
| AF-47 | Pruebas con Bun y exclusión de E2E | [README.md:226-247](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L226-L247) | [bunfig.toml:1-2](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/bunfig.toml#L1-L2) | COINCIDENTE | Ejecutadas: 18 correctas |
| AF-48 | Configuración de E2E | [README.md:281-285](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L281-L285) | [playwright.config.js:3-25](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/playwright.config.js#L3-L25) | COINCIDENTE | 9 pruebas listadas; el servidor se lanza con `npm` |
| AF-49 | Integración con Playwright y MSW | [AGENTS.md:114-128](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L114-L128) | [package.json:7-20](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L7-L20) | NO IMPLEMENTADA (DIV-15) |  |
| AF-50 | Rutas y alcance de otras pruebas | [AGENTS.md:83-86](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L83-L86) | [quadrants-learn-and-try.spec.js:1-5](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/tests/e2e/quadrants-learn-and-try.spec.js#L1-L5) | INCORRECTA (DIV-20) |  |
| AF-51 | Commits y rangos del CHANGELOG | [CHANGELOG.md:105-111](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L105-L111) | `git cat-file`, `git tag` | INCORRECTA (DIV-14) |  |
| AF-52 | Skill de release: versión, tag y disparo | [SKILL.md:26-31](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.agents/skills/release-manager/SKILL.md?plain=1#L26-L31) | [deploy.yml:3-7](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L3-L7) | COINCIDENTE | Versión, CHANGELOG y tag v2.0.2 cuadran |
| AF-53 | Los E2E pasan | [AGENTS.md:145-151](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L145-L151) | No ejecutados | NO VERIFICADA | Fuera del alcance acordado |
| AF-54 | Entorno `lml-dev` con docker-compose y cambio de variables en ejecución | [README.md:195](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L195) | Repositorio externo | NO VERIFICADA | No accesible aquí |

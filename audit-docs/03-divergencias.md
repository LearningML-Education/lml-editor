# Divergencias

Commit auditado: [`8b7cb4f`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955) (`main`, v2.0.2). Ordenadas por prioridad. La prioridad mide la gravedad; el esfuerzo de corregir se indica aparte. Un problema repetido en varios idiomas cuenta una vez.

| Categoría | P0 | P1 | P2 | P3 | Total |
|---|---|---|---|---|---|
| DESACTUALIZADA | 0 | 2 | 1 | 1 | 4 |
| INCORRECTA | 0 | 2 | 5 | 3 | 10 |
| PARCIAL | 0 | 1 | 4 | 1 | 6 |
| NO IMPLEMENTADA | 0 | 0 | 1 | 0 | 1 |
| AMBIGUA | 0 | 0 | 0 | 0 | 0 |
| **Total** | 0 | 5 | 11 | 5 | 21 |

No hay divergencias P0 ni ambiguas. Los dos casos P0 de la auditoría, ya corregidos, son comportamientos sin documentar: ver [04-funcionalidades-no-documentadas.md](04-funcionalidades-no-documentadas.md).

Los hallazgos describen el commit auditado y no se reescriben al corregirlos: cambia su **Estado**. El detalle de cada arreglo está en el [registro de arreglos](05-plan-actualizacion.md#registro-de-arreglos).

## Prioridad P1

### DIV-01: KNN no usa distancias: usa similitud coseno

- **Estado:** Corregido el 2027-01-01 en [`8a347ba`](https://github.com/LearningML-Education/lml-editor/commit/8a347ba18bcea1f1c4120dc89064f30f929fd92d) (T-12)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** KNN aprende «guardando ejemplos y comparando distancias»; el dibujo muestra puntos en un plano y vecinos por cercanía.
- **Comportamiento implementado:** Cada ejemplo se normaliza a longitud 1 y se ordena por producto escalar (coseno). La magnitud se pierde: solo cuenta la dirección desde el origen. No es una variante terminológica, porque cambia el resultado con datos numéricos y en el playground. Un vector nulo provoca además una división 0/0.
- **Documentación:** [knn.es.md:11](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L11), [knn.en.md:11](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.en.md?plain=1#L11)
- **Implementación:** `lml-algorithms@1.0.38/src/algorithms/knn.js:107-145`, `lml-algorithms@1.0.38/src/algorithms/knn.js:281-290`
- **Evidencia e historial:** Comprobado ejecutando la librería con K=3: clases `cerca` = (1,1),(1.1,1),(1,1.1) y `lejos` = (100,60),(101,60),(100,61). El punto (2, 1.2) sale `lejos` al 100 %. La teoría se añadió en [`1bbf93e`](https://github.com/LearningML-Education/lml-editor/commit/1bbf93ec6d52d419bf5439135a066a3f438df3d8); no se ha determinado cuándo se eligió el coseno en la librería.
- **Impacto:** El alumnado ve predicciones que contradicen la explicación; en el playground las zonas de KNN dependen del ángulo, no de la cercanía.
- **Actuación:** Solicitar decisión funcional o pedagógica; Revisar implementación; Actualizar documentación

### DIV-05: El modo servidor no ejecuta todos los algoritmos y no permite guardar el modelo

- **Estado:** Pendiente
- **Categoría:** PARCIAL · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** Con `LML_ALGO_MODE=server` los algoritmos se ejecutan en el servidor.
- **Comportamiento implementado:** Naive Bayes y la codificación de audio son siempre locales. Las clases `ServerSequential` y `ServerKNN` no definen `saveToDisk`, que es lo que llama «Guardar modelo»: tras entrenar, la opción falla con un error de tipo.
- **Documentación:** [README.md:157-165](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L157-L165), [README.md:209](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L209)
- **Implementación:** [lml-algorithms-bridge.js:404](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L404), [lml-algorithms-bridge.js:168-170](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L168-L170), [lml-algorithms-bridge.js:199-325](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L199-L325), [lml-algorithms-bridge.js:327-400](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/services/lml-algorithms-bridge.js#L327-L400), [file-menu.js:120-145](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L120-L145)
- **Evidencia e historial:** Análisis estático; no hay servidor disponible para ejecutarlo. Las clases de servidor llegaron en [`89e80b7`](https://github.com/LearningML-Education/lml-editor/commit/89e80b7a9996ca131272497e970455e154678f36).
- **Impacto:** Función rota en el modo que además activa `.env.dist` (ver DIV-06).
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas; Actualizar documentación

### DIV-07: La guía de desarrollo con Docker usa la imagen de producción

- **Estado:** Corregido el 2027-01-01 en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682) (T-05)
- **Categoría:** DESACTUALIZADA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Construir el `Dockerfile`, montar `src/` y abrir `http://localhost:5173`.
- **Comportamiento implementado:** El `Dockerfile` compila y sirve `dist/` con nginx. No hay servidor Vite en 5173 y los montajes sobre `/app` no tienen efecto en la imagen final.
- **Documentación:** [README.md:91-105](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L91-L105)
- **Implementación:** [Dockerfile:1-16](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L1-L16)
- **Evidencia e historial:** La guía es de [`91b0d55`](https://github.com/LearningML-Education/lml-editor/commit/91b0d55e1f3e5817b4168f42e9b8001dbdb335e2) (2024-09-01), que también añadió `Dockerfile-dev` con el servidor de desarrollo. [`2e78afd`](https://github.com/LearningML-Education/lml-editor/commit/2e78afd275930429153d93c8e0b2b010abad283c) (2024-10-05) lo movió a `lml-dev` sin cambiar la guía. No se ejecutó Docker.
- **Impacto:** Quien siga la guía no obtiene un entorno funcional.
- **Actuación:** Actualizar documentación

### DIV-08: Las instrucciones de instalación clonan otro repositorio y entran en carpetas inexistentes

- **Estado:** Corregido el 2027-01-01 en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682) (T-04)
- **Categoría:** DESACTUALIZADA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Clonar `lml-editor-lit` y `lml-algorithms` desde GitLab y hacer `cd lml-editor-lit.git` y `cd lml-algorithms.git`.
- **Comportamiento implementado:** El repositorio de referencia es `LearningML-Education/lml-editor` en GitHub; la propia skill de release describe `lml-editor-lit` como heredado. `git clone` crea la carpeta sin `.git`, así que los `cd` fallan. La numeración repite el paso 2.
- **Documentación:** [README.md:111-136](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L111-L136), [README.md:76-90](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L76-L90), [README.md:175-184](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L175-L184)
- **Implementación:** [SKILL.md:10-24](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.agents/skills/release-manager/SKILL.md?plain=1#L10-L24), [README.md:3-4](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L3-L4)
- **Evidencia e historial:** URL introducida en [`fb31eef`](https://github.com/LearningML-Education/lml-editor/commit/fb31eefcaa547078fe5296cec4ab5b70f9fc80fa) (2024-07-23); el paso a este repo se documentó solo en la parte de despliegue, en [`117d8c6`](https://github.com/LearningML-Education/lml-editor/commit/117d8c64a22f0f0427ed86e78f94cf3a2687a2c0) (2026-08-18).
- **Impacto:** Se trabaja sobre un repositorio heredado o se queda bloqueado en el primer paso.
- **Actuación:** Actualizar documentación

### DIV-17: La interfaz prohíbe copiar y modificar; el repositorio es AGPL v3

- **Estado:** Corregido el 2027-01-01 en [`332ed45`](https://github.com/LearningML-Education/lml-editor/commit/332ed45242e5817314b285819c8501898c6aea0b) (T-03)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Pie: «Queda estrictamente prohibida cualquier reproducción, distribución o modificación». Acerca de: «Todos los derechos reservados».
- **Comportamiento implementado:** `LICENSE` es la GNU AGPL v3, que concede esos permisos. `README.md` no menciona licencia, `package.json` no tiene campo `license` y la dependencia `lml-algorithms` se declara GPL-3.0-or-later.
- **Documentación:** [footer-copyright.js:17-18](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/footers/footer-copyright.js#L17-L18), [about-menu.js:46-47](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/about-menu.js#L46-L47)
- **Implementación:** [LICENSE:1-2](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/LICENSE#L1-L2), [package.json:1-6](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L1-L6)
- **Evidencia e historial:** El texto es de [`ba23f47`](https://github.com/LearningML-Education/lml-editor/commit/ba23f47499dcfe62cba9ddae30576fdf8b129ef5) (2024-05-17) y la licencia de [`8b7cb4f`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955) (2026-10-12). La marca registrada sí puede reservarse aparte.
- **Impacto:** Los usuarios reciben condiciones legales contradictorias.
- **Actuación:** Solicitar decisión funcional o pedagógica; Actualizar documentación

## Prioridad P2

### DIV-02: El dibujo de KNN no une los 5 vecinos más cercanos

- **Estado:** Corregido el 2027-01-01 en [`8a347ba`](https://github.com/LearningML-Education/lml-editor/commit/8a347ba18bcea1f1c4120dc89064f30f929fd92d) (T-13)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Con K=5, las líneas unen el punto nuevo con sus vecinos (3 azules, 2 naranjas) y gana azul.
- **Comportamiento implementado:** Medido sobre el propio SVG, el quinto vecino real es (500,250), a 130,0, y no (220,200), a 160,0. Con los correctos son 3 naranjas y 2 azules: ganaría naranja.
- **Documentación:** [knn.es.md:64-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L64-L70)
- **Implementación:** [knn.es.md:47-58](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/knn.es.md?plain=1#L47-L58)
- **Evidencia e historial:** Mismo error en los 11 idiomas (geometría idéntica); se cuenta una vez.
- **Impacto:** El ejemplo enseña una respuesta equivocada.
- **Actuación:** Actualizar documentación

### DIV-03: El ejemplo de Naive Bayes no describe la variante implementada

- **Estado:** Corregido el 2027-01-02 en [`41fca4d`](https://github.com/LearningML-Education/lml-editor/commit/41fca4d4f4d97f238fc89ace537323180300d7c3) (T-14)
- **Categoría:** PARCIAL · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** Probabilidades por presencia de palabra (6/10, 3/10) y resultado del 90 % para «free win».
- **Comportamiento implementado:** El código ajusta una gaussiana (media y varianza) por característica y clase, también con texto. La fórmula general y la hipótesis de independencia sí coinciden.
- **Documentación:** [naive-bayes.es.md:36-57](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/naive-bayes.es.md?plain=1#L36-L57)
- **Implementación:** `lml-algorithms@1.0.38/src/algorithms/naive-bayes.js:139-184`, `lml-algorithms@1.0.38/src/algorithms/naive-bayes.js:203-242`
- **Evidencia e historial:** Con datos que cumplen los conteos del ejemplo, el código da 98,8 % spam. La ayuda breve sí habla de varianza ([naive-bayes.es.md:5](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-help/naive-bayes.es.md?plain=1#L5)), sin conectarla con la teoría.
- **Impacto:** No se puede reproducir el ejemplo con la herramienta ni entender qué suaviza el hiperparámetro.
- **Actuación:** Solicitar decisión funcional o pedagógica; Actualizar documentación

### DIV-06: Los valores por defecto de las variables no son los documentados

- **Estado:** Corregido el 2027-01-01 en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682) (T-06)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Sin configurar nada: `INIT_MESSAGE_SHOW=true`, título, descripción, 3000 ms y `SHOW_FOOTER_SPONSORS=true`.
- **Comportamiento implementado:** Sin `.env`, Vite evalúa las dos variables lógicas como `false` y deja sin definir título, descripción y tiempo. El `Dockerfile` usa `INIT_MESSAGE_SHOW=false` y otra `URL_SCRATCH`. `.env.dist` usa 5000 ms, otra descripción y `LML_ALGO_MODE=server`, contra el «por defecto local» del README.
- **Documentación:** [README.md:200-211](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L200-L211), [README.md:159](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L159)
- **Implementación:** [vite.config.js:15-23](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/vite.config.js#L15-L23), [Dockerfile:3-9](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L3-L9), [.env.dist:1-10](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.env.dist#L1-L10)
- **Evidencia e historial:** `.env.dist` se creó con modo servidor en [`e6dc552`](https://github.com/LearningML-Education/lml-editor/commit/e6dc552c505e8cb12713e4e3f96ac12a24cf743e). Su línea 10 contiene además la errata `BASE_URl`.
- **Impacto:** Copiar `.env.dist` deja red neuronal y KNN pendientes de un servidor en `localhost:3000`.
- **Actuación:** Actualizar documentación; Solicitar decisión funcional o pedagógica

### DIV-10: El README describe el despliegue de Scratch por un repositorio retirado

- **Estado:** Corregido el 2027-01-01 en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682) (T-07)
- **Categoría:** DESACTUALIZADA · **Confianza:** medio · **Esfuerzo:** bajo
- **Afirmación documental:** Un tag en `lml-scratch-gui` dispara un evento hacia `lml-scratch`, que publica.
- **Comportamiento implementado:** El CHANGELOG declara `lml-scratch` retirado y dice que se despliega `lml-scratch-gui`. En la copia local de `lml-scratch-gui` solo existe `deploy-pages.yml`; `dispatch-public-deploy.yml` no está.
- **Documentación:** [README.md:39-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L39-L70)
- **Implementación:** [CHANGELOG.md:6-9](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L6-L9)
- **Evidencia e historial:** Contradicción creada en [`17c4c67`](https://github.com/LearningML-Education/lml-editor/commit/17c4c67750d83ded446dbe34b7a5b66442bcd092), que cambió las URL pero no esta sección. El otro repo se miró en local, sin confirmar su versión remota.
- **Impacto:** Se busca un flujo que ya no existe.
- **Actuación:** Actualizar documentación

### DIV-11: El valor indicado para `URL_SCRATCH` impide pasar el idioma a Scratch

- **Estado:** Corregido el 2026-12-31 en [`d503b56`](https://github.com/LearningML-Education/lml-editor/commit/d503b5639f447707ced19e53b37bfc484d56ab1f) (T-19)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Usar `URL_SCRATCH=https://learningml.org/lml-scratch-gui/?`.
- **Comportamiento implementado:** El editor añade `?locale=xx`, de modo que resulta `/??locale=xx`. Scratch lee la clave `?locale` en vez de `locale` y aplica el idioma del navegador.
- **Documentación:** [README.md:33](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L33), [README.md:217](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L217)
- **Implementación:** [main-menu.js:45-55](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/main-menu.js#L45-L55), [deploy.yml:41](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L41)
- **Evidencia e historial:** Comprobado con el `query-string` que usa `lml-scratch-gui`. [`e383625`](https://github.com/LearningML-Education/lml-editor/commit/e38362538c122a414dd131ecb484ba9ea074580a) (2025-02-12) cambió el separador de `&` a `?`; el valor con `?` final entró aquí en [`117d8c6`](https://github.com/LearningML-Education/lml-editor/commit/117d8c64a22f0f0427ed86e78f94cf3a2687a2c0) y se mantuvo en [`17c4c67`](https://github.com/LearningML-Education/lml-editor/commit/17c4c67750d83ded446dbe34b7a5b66442bcd092).
- **Impacto:** En producción Scratch puede abrirse en otro idioma que el editor.
- **Actuación:** Revisar implementación; Actualizar documentación; Añadir o mejorar pruebas

### DIV-12: La ayuda breve de algoritmos solo está traducida al español

- **Estado:** Corregido el 2027-01-02 en [`4f676da`](https://github.com/LearningML-Education/lml-editor/commit/4f676da4d3cb85bec8bf7525f654546e6d9adea6) (T-24)
- **Categoría:** PARCIAL · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** El CHANGELOG anuncia ayuda y teoría «desde markdown localizado» y mejoras de traducciones en ayuda.
- **Comportamiento implementado:** La teoría existe en 11 idiomas. En la ayuda, los ficheros de ca, de, el, eu, gl, it, nl y pt son copias byte a byte del inglés, y falta francés.
- **Documentación:** [CHANGELOG.md:85](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L85), [CHANGELOG.md:94](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L94)
- **Implementación:** [knn.ca.md:1-5](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-help/knn.ca.md?plain=1#L1-L5), [model-learn.js:27](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L27)
- **Evidencia e historial:** Hash idéntico para los tres algoritmos. Único commit de la carpeta: [`4aca061`](https://github.com/LearningML-Education/lml-editor/commit/4aca061c89490a905f8c818eeee11c5102b260d3): las copias no se han traducido nunca.
- **Impacto:** Texto en inglés dentro de una interfaz traducida, en 9 idiomas.
- **Actuación:** Actualizar documentación

### DIV-13: 18 textos de interfaz no pasaron por el proceso de traducción

- **Estado:** Corregido el 2026-12-31 en [`b031efa`](https://github.com/LearningML-Education/lml-editor/commit/b031efad65ef37265f5adc660b67ebd70ab33fc0) (T-23)
- **Categoría:** PARCIAL · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** Los textos se extraen a XLIFF y se compilan; el modal de añadir ejemplos «muestra texto correcto según tipo de modelo».
- **Comportamiento implementado:** 18 cadenas `msg()` no están en ningún XLIFF y salen en inglés en los 10 idiomas de destino: los textos no textuales del modal, `Basic`, `Mode`, `Loss`, `Error`, `Accuracy`, `Epoch`, `Confusion matrix`, `Learning curves`, `Training charts`, etc. Sobra la entrada `Validation`.
- **Documentación:** [README.md:306-323](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L306-L323), [CHANGELOG.md:22](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L22)
- **Implementación:** [dataset-manager.js:494-528](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/dataset-manager.js#L494-L528), [mode-toggle-menu.js:91-113](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/mode-toggle-menu.js#L91-L113), [model-learn.js:775-832](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L775-L832)
- **Evidencia e historial:** Comparación de `msg()` con los XLIFF: 114 unidades en cada uno. Los textos del modal llegaron en [`9794c08`](https://github.com/LearningML-Education/lml-editor/commit/9794c0849bbfdd5f84271b438f9ad56c78ac7729) sin actualizar XLIFF.
- **Impacto:** Mezcla de idiomas en funciones recientes.
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas

### DIV-15: La integración con Playwright y MSW no existe

- **Estado:** Corregido el 2027-01-01 en [`66f41d9`](https://github.com/LearningML-Education/lml-editor/commit/66f41d9ee944cc0118723c3b661ec3d90cbb5db7) (T-08)
- **Categoría:** NO IMPLEMENTADA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Las pruebas de integración usan Playwright y MSW y cubren estados de carga, error y éxito.
- **Comportamiento implementado:** Hay un único fichero, con 2 pruebas de idioma, que ejecuta Bun. MSW no es dependencia, y Playwright solo mira `tests/e2e`.
- **Documentación:** [AGENTS.md:114-128](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L114-L128)
- **Implementación:** [package.json:7-20](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L7-L20), [playwright.config.js:4](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/playwright.config.js#L4), [localization.spec.js:1-30](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/tests/integration/localization.spec.js#L1-L30)
- **Evidencia e historial:** Ningún commit ha contenido `msw` en `package.json`. `AGENTS.md` solo tiene un commit, [`bd378b1`](https://github.com/LearningML-Education/lml-editor/commit/bd378b1d61d8593dd5e76f995f4c0c462f8cd8e3). El README sí describe la situación real.
- **Impacto:** Los agentes reciben instrucciones incompatibles con el README.
- **Actuación:** Solicitar decisión funcional o pedagógica; Actualizar documentación

### DIV-16: Eventos y Shadow DOM no siguen la convención, con un efecto visible

- **Estado:** En curso. El nombre del proyecto se corrigió el 2026-12-30 en [`bf121cd`](https://github.com/LearningML-Education/lml-editor/commit/bf121cd651e468edc59a4530336c7eb1017e5dfe) (T-21); quedan `remove-label` sin `composed` y la documentación de eventos
- **Categoría:** PARCIAL · **Confianza:** medio · **Esfuerzo:** bajo
- **Afirmación documental:** Emitir eventos con `bubbles` y `composed`, documentar su `detail` y usar Shadow DOM de forma consistente.
- **Comportamiento implementado:** `change-input-name` y `remove-label` se emiten sin `composed`. El primero no sale del Shadow DOM de `main-menu`, cuyo oyente está en el propio elemento: al cargar un dataset, el campo de nombre no se actualiza. `model-learn` usa Light DOM a propósito (motivo comentado en el código). No hay documentación de eventos.
- **Documentación:** [AGENTS.md:64-70](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L64-L70), [CHANGELOG.md:84](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L84)
- **Implementación:** [file-menu.js:229-232](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L229-L232), [file-menu.js:255-258](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/file-menu.js#L255-L258), [dataset-manager.js:63-65](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/dataset-manager.js#L63-L65), [main-menu.js:37-43](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/main-menu/main-menu.js#L37-L43), [model-learn.js:975-979](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L975-L979)
- **Evidencia e historial:** Deducido de la especificación DOM, sin ejecutarlo en navegador. La ruptura encaja con la migración [`580cafd`](https://github.com/LearningML-Education/lml-editor/commit/580cafd8e66dc269f0a2086bc90cf847eaddb94a). `remove-label` queda disimulado por un refresco cada segundo ([model-train.js:34-37](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-train.js#L34-L37)).
- **Impacto:** Nombre de proyecto vacío tras cargar datos.
- **Actuación:** Revisar implementación; Añadir o mejorar pruebas

### DIV-19: Elegir 100 % para validación no reserva ningún dato

- **Estado:** Corregido el 2026-12-31 en [`7de771b`](https://github.com/LearningML-Education/lml-editor/commit/7de771b52fdaeae978d084520ea3cfe5c5218e0c) (T-17)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** El control «porcentaje de muestras para validación» admite de 0 a 100.
- **Comportamiento implementado:** Con 100 no se divide el conjunto: se entrena con todo, no hay validación y el diálogo muestra una matriz de confusión vacía. Con porcentajes bajos y pocos datos el redondeo hacia abajo también puede dar 0 muestras.
- **Documentación:** [model-learn.js:883-897](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L883-L897)
- **Implementación:** `lml-algorithms@1.0.38/src/algorithms/util.js:70-97`, [model-learn.js:288-293](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L288-L293), [model-learn.js:808-827](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/model-learn.js#L808-L827)
- **Evidencia e historial:** Comprobado con `splitData`: 1 no devuelve validación; 0,99 sobre 10 ejemplos reserva 9. El rango entró en [`2d1fb15`](https://github.com/LearningML-Education/lml-editor/commit/2d1fb15b2c2ee6bb1345ef8bc5050bb5f1a24586).
- **Impacto:** Lectura equivocada de la evaluación.
- **Actuación:** Revisar implementación; Solicitar decisión funcional o pedagógica; Añadir o mejorar pruebas

### DIV-21: Las compilaciones no son reproducibles: falta el lockfile

- **Estado:** Corregido el 2026-12-31 en [`51af5f1`](https://github.com/LearningML-Education/lml-editor/commit/51af5f12bdc1542573a53e5ae67b20b0dae1c1de) (T-09)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Tests y builds deben ser reproducibles.
- **Comportamiento implementado:** `bun.lock` está en `.gitignore` y no se versiona, mientras el despliegue ejecuta `bun install --frozen-lockfile` y las dependencias usan rangos `^`.
- **Documentación:** [AGENTS.md:27-29](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L27-L29)
- **Implementación:** [.gitignore:14](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.gitignore#L14), [deploy.yml:30-31](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/.github/workflows/deploy.yml#L30-L31), [package.json:21-40](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/package.json#L21-L40)
- **Evidencia e historial:** `git ls-files bun.lock` está vacío y el fichero no tiene historial. No se ha comprobado cómo se comporta Bun en CI sin él.
- **Impacto:** Dos despliegues del mismo tag pueden llevar versiones distintas.
- **Actuación:** Revisar implementación; Solicitar decisión funcional o pedagógica

## Prioridad P3

### DIV-04: El ejemplo de Softmax redondea mal

- **Estado:** Corregido el 2026-12-31 en [`be1ab60`](https://github.com/LearningML-Education/lml-editor/commit/be1ab60b0217e11098cde22f55d063422dab33e8) (T-15)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** Softmax de 3, 1 y 0 da 84 %, 11 % y 5 %.
- **Comportamiento implementado:** Da 84,4 %, 11,4 % y 4,2 %: el último valor es 4 %.
- **Documentación:** [neural-network.es.md:36-43](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/src/components/model-editor/algorithm-theory/neural-network.es.md?plain=1#L36-L43)
- **Implementación:** `lml-algorithms@1.0.38/src/algorithms/sequential.js:317-352`
- **Evidencia e historial:** Recalculado. Igual en los 11 idiomas.
- **Impacto:** Quien repita el cálculo no obtiene el resultado.
- **Actuación:** Actualizar documentación

### DIV-09: El diagrama de componentes enlazado no existe

- **Estado:** Corregido el 2027-01-01 en [`486169c`](https://github.com/LearningML-Education/lml-editor/commit/486169ca800dc52062cfe10e88b7b39d833e4d67) (T-10)
- **Categoría:** DESACTUALIZADA · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** Imagen en `doc/img-doc/`.
- **Comportamiento implementado:** El directorio `doc/` no está en el repo.
- **Documentación:** [README.md:325-327](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L325-L327)
- **Implementación:** Ausencia de `doc/` en el árbol del commit auditado
- **Evidencia e historial:** Añadido en [`36f2395`](https://github.com/LearningML-Education/lml-editor/commit/36f2395cc07065d3c55f71a1853f004eaa68934f) y retirado al sacar la documentación a otro repo en [`623e6cd`](https://github.com/LearningML-Education/lml-editor/commit/623e6cddefe6fb59bb094cdf983df0c5678ef003) (2024-06-07).
- **Impacto:** No hay ninguna descripción de arquitectura.
- **Actuación:** Actualizar documentación

### DIV-14: El CHANGELOG cita commits y tags que no están en este repositorio

- **Estado:** Corregido el 2027-01-02 en [`b75526a`](https://github.com/LearningML-Education/lml-editor/commit/b75526ac6f0573fadf9bf86f6075679445e9ed39) (T-11)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** medio
- **Afirmación documental:** Rangos entre tags beta y «commits destacados» con hash.
- **Comportamiento implementado:** Los 20 hashes citados no existen aquí; solo hay tags v2.0.1 y v2.0.2. Faltan entradas de beta9 a beta12.
- **Documentación:** [CHANGELOG.md:24-26](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L24-L26), [CHANGELOG.md:105-111](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/CHANGELOG.md?plain=1#L105-L111)
- **Implementación:** `git cat-file` sobre los 20 hashes y `git tag`
- **Evidencia e historial:** Hay commits equivalentes con otro hash (por ejemplo [`6c302bb`](https://github.com/LearningML-Education/lml-editor/commit/6c302bbbffcc09bf66ab80ccff1eab3d86d9427f) para el borrado de ejemplos), lo que apunta a un historial reescrito o importado; no se ha demostrado.
- **Impacto:** El historial no sirve para rastrear cambios.
- **Actuación:** Actualizar documentación

### DIV-18: El `Dockerfile` no declara todas las variables documentadas

- **Estado:** Corregido el 2027-01-01 en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682) (T-06)
- **Categoría:** PARCIAL · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** En producción la configuración se cambia con `--build-arg` sobre los ARG.
- **Comportamiento implementado:** Faltan `BASE_URL`, `LML_ALGO_MODE` y `LML_ALGO_BASE_URL`; no se pueden fijar por esa vía.
- **Documentación:** [README.md:197](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/README.md?plain=1#L197)
- **Implementación:** [Dockerfile:3-9](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/Dockerfile#L3-L9)
- **Evidencia e historial:** `BASE_URL` se añadió en [`1da10f2`](https://github.com/LearningML-Education/lml-editor/commit/1da10f23d369bae187e34b8db67cbd316dce13f0). Análisis estático.
- **Impacto:** No se puede hacer una imagen para un subpath o en modo servidor como se indica.
- **Actuación:** Revisar implementación; Actualizar documentación

### DIV-20: Otras rutas de `AGENTS.md` no coinciden

- **Estado:** Corregido el 2027-01-01 en [`66f41d9`](https://github.com/LearningML-Education/lml-editor/commit/66f41d9ee944cc0118723c3b661ec3d90cbb5db7) (T-08)
- **Categoría:** INCORRECTA · **Confianza:** alto · **Esfuerzo:** bajo
- **Afirmación documental:** E2E en `.spec.ts`; pruebas unitarias de `/src/state` y de servicios.
- **Comportamiento implementado:** Los E2E son `.spec.js`, `src/state` no ha existido nunca en el historial y `src/services` no tiene pruebas unitarias.
- **Documentación:** [AGENTS.md:83-86](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L83-L86), [AGENTS.md:139](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/AGENTS.md?plain=1#L139)
- **Implementación:** [quadrants-learn-and-try.spec.js:1-5](https://github.com/LearningML-Education/lml-editor/blob/8b7cb4f48d6cd409b9c96981d613f7bddf31e955/tests/e2e/quadrants-learn-and-try.spec.js#L1-L5)
- **Evidencia e historial:** Origen: [`bd378b1`](https://github.com/LearningML-Education/lml-editor/commit/bd378b1d61d8593dd5e76f995f4c0c462f8cd8e3).
- **Impacto:** Bajo: confunde al añadir pruebas.
- **Actuación:** Actualizar documentación; Añadir o mejorar pruebas

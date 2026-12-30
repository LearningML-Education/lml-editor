# Metodología y cobertura

Foto del commit auditado: no refleja arreglos posteriores, que se siguen en el [registro de arreglos](05-plan-actualizacion.md#registro-de-arreglos).

## Qué se examinó

- Repositorio `LearningML-Education/lml-editor`, rama `main`, commit [`8b7cb4f48d6cd409b9c96981d613f7bddf31e955`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955), sin cambios locales.
- Dependencia `lml-algorithms@1.0.38` instalada, idéntica a la copia local de su repositorio. Sus referencias van con ruta y líneas, sin enlace permanente.

## Fuentes documentales

- `README.md`, `AGENTS.md`, `CHANGELOG.md`, `LICENSE` y la skill `release-manager`.
- 30 ficheros de ayuda breve y 33 de teoría.
- Textos de interfaz, 10 XLIFF y sus módulos compilados.
- `.env.dist`, `Dockerfile`, `deploy.yml` y configuración de Vite, Bun, Playwright y lit-localize, como documentación y como implementación.

## Módulos inspeccionados

Aplicación principal, menús, selector de modelo, edición de datos, aprendizaje, evaluación, playground, adaptador de algoritmos y utilidades. En la librería: KNN, Naive Bayes, red neuronal, partición y matriz de confusión, y codificadores de texto, números, audio e imagen (este último, solo la entrada y la configuración).

## Comprobaciones ejecutadas

| Comprobación | Resultado |
|---|---|
| `bun run test` y `bun test` | 18 pruebas correctas, sin fallos |
| `playwright test --list` | 9 pruebas E2E detectadas, no ejecutadas |
| Build de producción fuera del repo | Correcta; las clases de algoritmo quedan renombradas |
| KNN, Naive Bayes, texto y partición | Ejecutados con datos pequeños; resultados en cada hallazgo |
| Vecinos del dibujo de KNN | Distancias recalculadas en 11 idiomas |
| URL de Scratch | Interpretada con su misma librería |
| Traducciones de la teoría | Misma estructura y cifras en 11 idiomas |
| Cadenas de interfaz | 114 por XLIFF, todas con traducción; faltan 18 |
| Enlaces | Ruta, rango y contenido comprobados contra el commit |

Bun local es 1.3.11; el proyecto fija 1.3.6.

## Qué no se auditó

- Manual externo, tutoriales web y repositorios `lml-dev` y `lml-scratch`.
- E2E, navegador real, Docker, API de algoritmos y despliegue publicado.
- Calidad lingüística de las traducciones: se compararon estructura, cifras y fragmentos, no se revisó cada frase.
- Contenido de los datasets de ejemplo y pesos de los modelos.
- Interior de MobileNet y del reconocedor de voz.

## Incertidumbres

- DIV-10: el flujo de `lml-scratch-gui` se miró en una copia local.
- DIV-16 y UND-15: deducidos del código, sin reproducir en navegador.
- DIV-21: no se sabe cómo resuelve el despliegue la falta de lockfile.
- UND-05: se comprobó la causa en la build, no el efecto en pantalla.
- DIV-14: no se ha demostrado por qué los hashes no existen.

## Criterios

- **Afirmación:** enunciado verificable, agrupado con los equivalentes. Una divergencia corresponde a una fila de la matriz.
- **COINCIDENTE:** documentación y código son coherentes, con las salvedades de la nota.
- **DESACTUALIZADA:** hay evidencia de que describe un estado anterior.
- **INCORRECTA:** contradice el comportamiento actual.
- **PARCIAL:** se cumple solo en parte.
- **NO IMPLEMENTADA:** sin implementación tras buscar en código, dependencias e historial.
- **AMBIGUA:** admite lecturas incompatibles. No hubo ninguna.
- **NO VERIFICADA:** falta evidencia.
- **Confianza:** alta con lectura directa o ejecución; media si depende de un efecto no reproducido o de otro repositorio.
- **Prioridad:** P0 pérdida de datos; P1 funciones, algoritmos o procedimientos habituales; P2 impacto moderado; P3 menor.
- **Sin documentar:** los comportamientos se cuentan aparte y no entran en el porcentaje.

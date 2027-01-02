# Resumen ejecutivo

Commit auditado: [`8b7cb4f`](https://github.com/LearningML-Education/lml-editor/commit/8b7cb4f48d6cd409b9c96981d613f7bddf31e955) (`main`, v2.0.2).

## Avance de los arreglos

Actualizado el 2027-01-02.

| Hallazgos | Total | Corregidos | En curso | Pendientes |
|---|---|---|---|---|
| Divergencias (DIV) | 21 | 19 | 1 | 1 |
| Sin documentar (UND) | 18 | 16 | 1 | 1 |
| **Total** | 39 | 35 | 2 | 2 |

Los dos P0 (UND-01 y UND-02) están corregidos en [`4f529db`](https://github.com/LearningML-Education/lml-editor/commit/4f529dbe9fae549449d132b0152a4b4520b12982). También UND-05, y DIV-16 en parte, en [`bf121cd`](https://github.com/LearningML-Education/lml-editor/commit/bf121cd651e468edc59a4530336c7eb1017e5dfe). DIV-11 está corregido en [`d503b56`](https://github.com/LearningML-Education/lml-editor/commit/d503b5639f447707ced19e53b37bfc484d56ab1f). DIV-19 está corregido en [`7de771b`](https://github.com/LearningML-Education/lml-editor/commit/7de771b52fdaeae978d084520ea3cfe5c5218e0c). UND-15 está corregido en [`882fa25`](https://github.com/LearningML-Education/lml-editor/commit/882fa2509e0e24a3b325f399c47926403dbddd94). DIV-04 está corregido en [`be1ab60`](https://github.com/LearningML-Education/lml-editor/commit/be1ab60b0217e11098cde22f55d063422dab33e8). DIV-21 está corregido en [`51af5f1`](https://github.com/LearningML-Education/lml-editor/commit/51af5f12bdc1542573a53e5ae67b20b0dae1c1de). DIV-13 y UND-16 están corregidos en [`b031efa`](https://github.com/LearningML-Education/lml-editor/commit/b031efad65ef37265f5adc660b67ebd70ab33fc0). DIV-17 está corregido en [`332ed45`](https://github.com/LearningML-Education/lml-editor/commit/332ed45242e5817314b285819c8501898c6aea0b). DIV-06, DIV-07, DIV-08, DIV-10 y DIV-18 están corregidos en [`3d9e846`](https://github.com/LearningML-Education/lml-editor/commit/3d9e846288d5451fdd93b8a99475601c382f8682). DIV-09 está corregido en [`486169c`](https://github.com/LearningML-Education/lml-editor/commit/486169ca800dc52062cfe10e88b7b39d833e4d67). DIV-01 y DIV-02 están corregidos en [`8a347ba`](https://github.com/LearningML-Education/lml-editor/commit/8a347ba18bcea1f1c4120dc89064f30f929fd92d). DIV-15 y DIV-20 están corregidos en [`66f41d9`](https://github.com/LearningML-Education/lml-editor/commit/66f41d9ee944cc0118723c3b661ec3d90cbb5db7), UND-12 y UND-13 en [`149ed40`](https://github.com/LearningML-Education/lml-editor/commit/149ed406eda2aa6a73a2b7ebd2c04f0a0e47b702) y UND-18 en [`d79bbcb`](https://github.com/LearningML-Education/lml-editor/commit/d79bbcb13905ac95f38520cb369dbbb49da1c7aa). UND-04 está corregido en el [PR #4](https://github.com/LearningML-Education/lml-algorithms/pull/4) de `lml-algorithms`. DIV-03 está corregido en [`41fca4d`](https://github.com/LearningML-Education/lml-editor/commit/41fca4d4f4d97f238fc89ace537323180300d7c3). DIV-12 está corregido en [`4f676da`](https://github.com/LearningML-Education/lml-editor/commit/4f676da4d3cb85bec8bf7525f654546e6d9adea6). DIV-14 está corregido en [`b75526a`](https://github.com/LearningML-Education/lml-editor/commit/b75526ac6f0573fadf9bf86f6075679445e9ed39). UND-03, UND-06, UND-08, UND-09, UND-10, UND-11 y UND-17 están documentados en el [PR #1](https://github.com/LearningML-Education/lml-doc/pull/1) de `lml-doc`. Detalle en el [registro de arreglos](05-plan-actualizacion.md#registro-de-arreglos). El resto de este resumen describe el commit auditado, anterior a los arreglos.

## Conclusión

La documentación describe bien qué ofrece LearningML y cómo se publica, pero falla en tres puntos: las guías para montar el entorno, la explicación de KNN y las condiciones de licencia. Además, el código tiene dos formas de perder datos que nadie advierte.

De 54 afirmaciones analizadas, 52 se pudieron verificar: **31 coinciden (60 %) y 21 divergen**. El porcentaje se calcula sobre las 52 verificadas; las 2 no verificadas quedan fuera. Mide afirmaciones agrupadas, no la calidad global del proyecto.

| Categoría | P0 | P1 | P2 | P3 | Total |
|---|---|---|---|---|---|
| DESACTUALIZADA | 0 | 2 | 1 | 1 | 4 |
| INCORRECTA | 0 | 2 | 5 | 3 | 10 |
| PARCIAL | 0 | 1 | 4 | 1 | 6 |
| NO IMPLEMENTADA | 0 | 0 | 1 | 0 | 1 |
| AMBIGUA | 0 | 0 | 0 | 0 | 0 |
| **Total** | 0 | 5 | 11 | 5 | 21 |

Hay también 18 comportamientos sin documentar: 2 P0, 5 P1, 8 P2 y 3 P3.

## Lo más importante

1. **Pérdida de datos al cargar un fichero inválido** (UND-01, P0, ya corregido). El editor vacía los ejemplos antes de comprobar el fichero.
2. **Pérdida de datos al renombrar una clase** (UND-02, P0, ya corregido). Si el nombre ya existe, los ejemplos de la otra clase desaparecen sin aviso.
3. **Licencia contradictoria** (DIV-17, P1, ya corregido). La interfaz prohíbe copiar y modificar; el repositorio es AGPL v3.
4. **KNN no hace lo que explica la teoría** (DIV-01, P1, ya corregido). Compara direcciones, no distancias, y puede clasificar un punto en la clase lejana.
5. **Textos con tildes o en griego** (UND-04, P1, ya corregido). Solo se reconocen letras a-z y cifras; en griego no queda ninguna palabra.
6. **Modelo antiguo tras cargar otros datos** (UND-05, P1, ya corregido). Afecta a la versión publicada, no a la de desarrollo.
7. **Guías de instalación y Docker inservibles** (DIV-07 y DIV-08, P1, ya corregido). Remiten al repositorio heredado y a una imagen que ya no es de desarrollo.
8. **Modo servidor incompleto** (DIV-05, P1). No permite guardar el modelo y parte de los algoritmos sigue en local.

## Áreas más problemáticas

- **Desarrollo:** la mayoría de los errores vienen de cambios de infraestructura (paso a GitHub, `lml-dev`, `lml-scratch-gui`) que no llegaron a todo el README.
- **Algoritmos:** las fórmulas generales son correctas; fallan los ejemplos y la medida de KNN.
- **Idiomas:** la teoría está completa en 11 idiomas, pero la ayuda breve solo se tradujo al español y 18 textos recientes salen siempre en inglés.

## Decisiones que corresponden al responsable

- Qué condiciones de uso se muestran, dada la licencia AGPL.
- Si KNN debe usar distancia euclídea o si se explica la similitud coseno. Scratch comparte la librería.
- Si Naive Bayes se explica como gaussiano o se cambia la variante para textos.
- Si se mantiene Google Analytics y cómo se informa a los centros.

## Primer conjunto de acciones

Tareas T-01 a T-05 de [05-plan-actualizacion.md](05-plan-actualizacion.md), todas de esfuerzo bajo. Todas están hechas.

## Alcance y limitaciones

Análisis del código y la documentación del repositorio y de `lml-algorithms@1.0.38`, con comprobaciones puntuales ejecutadas. No se usó navegador, Docker ni servidor de algoritmos, ni se revisó el manual externo. Detalle en [06-metodologia-y-cobertura.md](06-metodologia-y-cobertura.md).

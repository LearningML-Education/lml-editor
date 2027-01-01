# AGENTS.md

Guía operativa para agentes (Codex / Claude / etc.) que trabajen en este
repositorio.

------------------------------------------------------------------------

## 0) Objetivo del repo

Aplicación web construida con: - **Bun** como runtime/gestor de
paquetes/runner - **Lit** para componentes Web Components (Shadow DOM) -
ESM (import/export)

Este documento define cómo añadir código, cómo estructurar tests y qué
criterios de aceptación deben cumplirse en PRs.

------------------------------------------------------------------------

## 1) Principios de trabajo

1.  Cambios pequeños y verificables
    -   Un PR = un objetivo claro.\
    -   Evitar mezclar refactors con features.
2.  No inventar comportamiento
    -   Si el comportamiento no está definido en el código o docs,
        documentar supuestos en el PR.
3.  Determinismo
    -   Tests y builds deben ser reproducibles: sin depender de hora
        local, red real, APIs externas o estado del host.
4.  Compatibilidad
    -   ESM por defecto.\
    -   Evitar dependencias pesadas si no aportan valor claro.

------------------------------------------------------------------------

## 2) Estructura del repositorio

-   `src/components`: componentes Lit
-   `src/services`: acceso a los algoritmos
-   `src/utils`: funciones sin interfaz
-   `src/i18n`: traducciones generadas; no se editan a mano
-   `xliff`: traducciones que se editan (ver «Traducciones» en el README)
-   `examples/datasets`: datasets de ejemplo del menú Archivo
-   `public`: imágenes y modelos de MobileNet
-   `tests/unit`, `tests/components`, `tests/integration` y `tests/e2e`
-   `tests/fixtures`: datos de prueba
-   `tests/helpers` y `tests/e2e/helpers`: código compartido por las pruebas

------------------------------------------------------------------------

## 3) Convenciones de código (Lit)

### 3.1 Componentes

-   Definir propiedades con static properties o @property().
-   Emitir eventos con CustomEvent (bubbles: true, composed: true).
-   Usar Shadow DOM de forma consistente.

### 3.2 Eventos

-   Documentar nombre del evento y estructura de detail.

### 3.3 Async rendering

-   Tras cambiar props/atributos en tests o código, usar: await
    el.updateComplete

------------------------------------------------------------------------

## 4) Estrategia de tests (pirámide)

### 4.1 Unit tests (bun:test)

Para: 
- `src/utils/**` 
- lógica sin interfaz de `src/services/**` 
- coherencia de textos y documentación (teoría, traducciones, README)

Reglas: 
- Testear comportamiento, no implementación. 
- Mockear solo dependencias externas (fetch, Date, crypto). 
- Cobertura objetivo: 80-90%

Ruta: tests/unit/**/*.test.js

------------------------------------------------------------------------

### 4.2 Component tests (DOM simulado)

Para: 
- render inicial 
- reactividad (props/attrs → rerender) 
- emisión de eventos 
- slots 
- accesibilidad básica

Reglas: 
- No testear CSS/layout. 
- Siempre usar await el.updateComplete tras cambios.

Ruta: tests/components/**/*.test.js

------------------------------------------------------------------------

### 4.3 Integration tests (bun:test)

Para: 

- varios módulos juntos, sin navegador: cambio de idioma, mensajes de error de la API

Reglas: 

- No usar red real: sustituir `fetch` en la prueba y restaurarlo al terminar. 
- Si hace falta un DOM mínimo, usar `tests/helpers/dom-shim.js`. 
- Lo que necesite un navegador real va en E2E.

Ruta: tests/integration/**/*.spec.js

------------------------------------------------------------------------

### 4.4 E2E (Playwright)

Para: 

- flujos completos en Chromium: cargar datos, entrenar y clasificar 
- interacción entre componentes que necesite un navegador

Reglas: 

- Pocos pero representativos. 
- Preferir getByRole o data-testid frente a selectores frágiles. 
- Playwright arranca el servidor de desarrollo; no hace falta levantarlo antes.

Ruta: tests/e2e/**/*.spec.js

------------------------------------------------------------------------

## 5) Criterios de aceptación

Un PR es aceptable si:

1.  Incluye tests adecuados.
2.  `bun run test` y `bun run build` pasan.
3.  `bun run test:e2e` pasa.
4.  No introduce flakiness.
5.  No depende de red real.

------------------------------------------------------------------------

## 6) Orden recomendado para agentes

1.  Enumerar casos de prueba (unit / component / integration / e2e).
2.  Implementar unit tests.
3.  Implementar component tests.
4.  Añadir integration si aplica.
5.  Añadir E2E solo si es flujo crítico.

------------------------------------------------------------------------

## 7) Anti‑patrones

-   Testear clases CSS o layout en unit/component.
-   Selectores frágiles del Shadow DOM.
-   Mockear el propio módulo bajo test.
-   Tests sin assertions fuertes.

------------------------------------------------------------------------
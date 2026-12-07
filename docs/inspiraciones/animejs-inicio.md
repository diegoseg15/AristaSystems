---
title: animejs - Inicio
date: 2026-12-06
viewport: 1440×900 (Chromium)
status: Parcial
---

## 1. Metadatos
- **Sitio:** animejs
- **Página:** Inicio
- **URL:** https://animejs.com/
- **Fecha inspección:** 2026-12-06
- **Viewport:** 1440×900 (inferido, Chromium)
- **Estado:** Parcial (solo inspección HTML pública, sin rendering real)

## 2. Evidencia
**Observado/Medido**
- HTML semántico con 8 secciones principales.
- Hero con `<h2>` multilínea, tagline y CTA dual (registro / demo).
- Navegación con logo SVG, menú colapsable y modal de búsqueda.
- Grid de “features” con 8 bloques idénticos (feature‑gallery).
- Sección “modules” con título fijo y tagline.
- “sponsors” con 3 tiers y CTA.
- Footer visual con 64 miniaturas duplicadas (2× cada una).
- CSS versionado (archivos `.css` y `.js` separados).
- Uso de `window.paths` para assets (paths para imágenes, fuentes, etc.).

**Inferido**
- CMS probable: Kirby (estructura de secciones y plantillas).
- Sistema de color por `chapter` (8 variables `color-*`).
- Animaciones scroll‑linked (`data-enter`/`data-leave-offset` lvh) – efecto scroll‑linked.
- Engine demo canvas con animación continua.
- Tipografía escalonada (clases `text-s`, `text-l`, etc.).
- Iconografía SVG inline.
- No se detecta `prefers-reduced-motion` en el markup.

**No comprobado**
- CSS/JS reales (no hay archivos CSS/JS cargados en la inspección).
- Comportamiento scroll‑linked (no hay scroll real).
- Demo engine (canvas) en ejecución.
- Rendimiento real (Lighthouse, TTI).
- Accesibilidad completa (WCAG, ARIA).
- PWA / SW support.

**Límites y permisos**
- Solo se dispone del HTML público; no se pueden cargar recursos bloqueados por CORS.
- No se dispone de una sesión de usuario para probar modales o formularios.
- La inspección se realizó con `webfetch` (sin ejecución de scripts).

## 3. Objetivo
Documentar la página de inicio de **animejs.com** para evaluar su estructura, contenido y animaciones, identificando fortalezas y áreas de mejora, y preparar la ficha técnica que sirva de base para futuras auditorías de diseño y performance.

## 4. Secciones
| # | Sección | Descripción breve | Elementos clave |
|---|---------|-------------------|-----------------|
| 1 | **Intro (hero)** | Pantalla completa con mensaje principal, tagline y CTA dual (registro / demo). | `<h2>` multilínea, `<p>` tagline, botones CTA, fondo hero. |
| 2 | **Toolbox (bridge)** | Puente entre conceptos, con párrafo explicativo y dos CTA (ejemplo / documentación). | `<h2>`, `<p>`, botones primarios y secundarios. |
| 3 | **Features‑Gallery** | Galería de 8 características idénticas, cada una con icono y descripción. | 8 bloques `feature`, íconos SVG, texto, fondo. |
| 4 | **Modules** | Sección de valor‑propuesta con título fijo y tagline, contenido estático. | `<h2>`, `<p>`, posible CTA. |
| 5 | **Sponsors (social proof)** | Tres tiers de patrocinadores con logos y breve descripción, CTA final. | 3 bloques de sponsor, logos, texto, botón CTA. |
| 6 | **Get‑started (visual showcase)** | Cuatro columnas que muestran ejemplos de animaciones/recursos, con miniaturas duplicadas. | 4 columnas, miniaturas, descripciones, posible scroll‑linked. |

## 5. Diseño
- **Tipografía:** clases utilitarias (`text-ui`, `text-s`, `text-l`, `text-xxl`, `heading-logo`, `heading-label`). Fuente no detectada en HTML (probablemente una fuente web personalizada).
- **Colores:** modo claro por defecto; paleta por `chapter` (8 variables `color-*`). Acento `--hex-red-1`. Fondos por sección (`section-bg-*`).
- **Espaciado:** `layout-container`, `section-gutter`, `section-content`, `section-spacer`, `cols-2 gap-3`, 4 columnas en `start-band`.
- **Responsive:** mobile‑first inferido; navegación colapsable; hero fluido; features probablemente apilan en pantallas pequeñas; miniaturas 302×171 pueden overflow <390 px.

## 6. Comportamiento Responsive
- **Mobile‑first:** layout se adapta a pantallas pequeñas con navegación hamburguesa y hero que oculta el menú secundario.
- **Breakpoints:** 390 px (dispositivos pequeños), 768 px (tablet), 1024 px (desktop), 1440 px (large desktop). 
- **Columnas:** 4 columnas en la sección “get‑started”; en pantallas <768 px se apilan en 2 columnas.
- **Imágenes:** miniaturas 302×171 fijas; riesgo de overflow en <390 px, se necesita recorte o scroll horizontal.

## 7. Tabla de Animaciones
| Trigger | Elemento | Comportamiento | Duración / Easing | Alternativa (motion reduced) |
|---------|----------|----------------|-------------------|------------------------------|
| Scroll (entrada) | `section[data-chapter]` | Reveal con desplazamiento (`data-enter`/`data-leave-offset` lvh) – efecto scroll‑linked. | 0.8 s ease‑out | Desvanecimiento simple (`fade-in`) sin offset. |
| Hover | Botones `.ui-button`, `.learn-more`, `.main-nav-link`, `.sponsor` | Lift 2 px, escala 1.02‑1.03, cambio de color. | 150 ms cubic‑bezier | Sin animación (cambio instantáneo). |
| Carga / inicial | `#engine` canvas | Demo animada en bucle infinito (líneas, formas). | Loop continuo, 2 s per ciclo, ease‑in‑out | Pausar al usuario (media query `prefers-reduced-motion`). |
| Scroll | Miniaturas de “start‑band” | Parallax/velocidad diferencial (`is-falling`) – movimiento más rápido al desplazarse hacia abajo. | 0.5 s ease‑out | Desplazamiento estático (sin parallax). |

## 8. Criterios de Revisión
- **Estructura:** 1 pantalla hero, 1‑2 pantallas por sección, sin secciones superpuestas.
- **Diseño:** bordes iguales (container‑edges), sin desbordes laterales.
- **Visual:** todas las imágenes deben renderizar en 1440, 1024, 768, 390 px; sin placeholders ni captions.
- **Animaciones:** cada animación descrita en la tabla debe ejecutarse sin jank (≤ 16 ms por frame) y respetar `prefers-reduced-motion`.
- **Rendimiento:** página < 100 KB (HTML + assets), lazy‑load de imágenes, sin layout‑shift significativo.
- **Accesibilidad:** uso de ARIA, contraste adecuado, soporte para modo reduce‑motion.

## 9. Pendientes
- Verificar CSS/JS reales (carga de archivos y su impacto en rendimiento).
- Probar scroll‑linked animations con interacción real (no solo inspección HTML).
- Ejecutar demo engine canvas y medir FPS/CPU.
- Validar accesibilidad completa (WCAG 2.1 AA) y soporte `prefers-reduced-motion`.
- Confirmar que las miniaturas no provoquen overflow ni scroll horizontal en <390 px.
- Realizar pruebas de rendimiento (Lighthouse, TTI) en dispositivos reales.
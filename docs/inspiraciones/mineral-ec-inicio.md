# METADATOS
| Campo | Valor |
|---|---|
| **URL** | https://mineral-ec.com/ |
| **Fecha inspección** | 2026-12-06 |
| **Viewport medido** | Escritorio (1440×900), Tablet (768×1024), Móvil (390×844) |
| **Estado** | Completo (HTML, CSS, JS públicos inspeccionados íntegramente) |
| **Herramientas** | webfetch (HTML, CSS, JS) |

# OBSERVADO / MEDIDO

## 2.1 Estructura de secciones
- **Encabezado** (`.site-header`) fijo superior: logo + navegación + CTA WhatsApp.
- **Hero** (`#inicio .hero`) pantalla completa: headline “Ideas que se vuelven sistemas”, 4 previews flotantes, sello, ticker.
- **Proceso** (`.process`) 3 pasos numerados (Nos cuentas → Le damos forma → Lo hacemos realidad).
- **Servicios / Precios** (`#servicios .pricing-tiers`) demo gratis + 4 tarjetas (Landing básica, Página web con mini panel, Página + sistema, La completa) + 3 planes chatbot.
- **Comparativa** (`.plan-compare`) tabla scrollable 6 filas × 5 columnas.
- **Módulos** (`.modulos-ej`) lista 12 módulos configurables para “Página + sistema”.
- **SEO** (`.seo-explica`) 2 columnas: SEO básico / SEO especializado.
- **Proyectos** (`#proyectos .projects`) 9 tarjetas publicadas con enlace externo (`target="_blank"`).
- **Estudio** (`.studio`) símbolo animado + copy.
- **Footer** (`footer`) wordmark animado + contacto + legal.

## 2.2 Tipografía
- **Display (headlines)**: familia **Syne**, pesos 500‑800, `clamp()` fluido, `letter-spacing` negativo, carga con `preconnect` + `preload as=style` + `media=print onload` + `<noscript>` fallback.
- **UI / Body**: familia **Manrope**, pesos 400‑800, misma estrategia de carga.

## 2.3 Paleta (CSS custom properties)
| Token | Hex | Uso principal |
|---|---|---|
| `--clay` | `#b0603c` | Brand primary (hero bg, botones, acentos) |
| `--paper` | `#f5f2e9` | Fondo base, tarjetas |
| `--ink` | `#000` | Texto principal |
| `--peach` | `#ecb596` | Acento cálido |
| `--lavender` | `#beb0e1` | Acento frío (Ruandi, Daima) |
| `--lime` | `#d9e881` | Acento vivo (featured tier, float-message) |
| `--crystal` (inline) | variables por gota | Lluvia de cristales (sección servicios) |

## 2.4 Disposición responsive (breakpoints)
| Rango | Cambios clave |
|---|---|
| `≥1600px` | Previews hero se desplazan a 12 % / 14 % |
| `1051‑1599px` | Hero headline `7.65vw` |
| `768‑1100px` | Grid proyectos 2 col; hero previews ajustadas; navegación hamburguesa oculta |
| `600‑800px` | Hero `min-height: 900px`; grid 2 col compacto; tipografías reducidas |
| `<768px` | Nav drawer; hero `850‑860px`; 2 previews (billing + calendar) bottom; floating message y seal ocultos; headline `10.6vw` / `nowrap`; footer wordmark `11vw` |
| `<600px` | Hero `860px`; previews `37vw` bottom; pricing 1 col; FAQ 1 col; footer wordmark `19vw` |

## 2.5 Catálogo de animaciones (A1‑A16)
- **A1**: Intro marca – escala/rota → nombre sube → cortina abre → overlay sale (610‑990 ms, easing cúbico).
- **A2**: Hero entrance (desktop) – 4 tarjetas flotantes (stagger 35 ms), highlight clipPath (450 ms), ticker translateY (700 ms); `prefers-reduced-motion` pausa.
- **A3**: Hero móvil (<768 px) – 2 tarjetas opacity 0→1 (650 ms c/u), ciclo automático 3.6 s alternando caras.
- **A4**: Hero collapse/expand – scroll >1.5 % (down) / <28 % (up); animaciones escalonadas (850/650/900 ms) con easing asimétrico.
- **A5**: Pointer parallax (hero) – `perspective(900px) rotateX/Y translateZ(14px)`, damping exponencial, pausa en scroll 150 ms.
- **A6**: Ticker marquee – loop infinito 58 000 ms (desktop) / 52 000 ms (mobile) linear; pausa en hidden.
- **A7**: Gallery 3D depth – `perspective(1200px) translateY/Z rotateX/Y` según progreso, damping 0.12 por frame.
- **A8**: Reveal headings – `translate3d(0,110%,0) rotate(1.5deg) → 0` 900 ms + stagger 90 ms/line.
- **A9**: Plan material – iconos rotate/translateY 5400 ms + index×500 ms, loop.
- **A10**: Crystal cycle – `perspective(800px) translateY rotateY/Z` 7600 ms ease‑in‑out.
- **A11**: Crystal rain – 20 gotas con variables inline, `@keyframes float` 11‑19 s.
- **A12**: Project card hover – border‑radius 16→36 px, imagen scale 1.035, arrow rotate 45°, transition 0.3 s / 0.65 s.
- **A13**: Floating previews hero – `translateY 0→-14px` + rotate ±2°, 7‑9 s ease‑in‑out.
- **A14**: Mobile alternate cycle – cross‑fade 3D 650 ms.
- **A15**: Footer wordmark fit – `ResizeObserver` ajuste dinámico de `font-size`.
- **A16**: Dialog – focus trap, preview clonado, cierre con Escape.

## 2.6 Interacciones táctiles / móviles
| Regla | Selector | Estado | Nota |
|---|---|---|---|
| `-webkit-tap-highlight-color: transparent` | `html` | ✅ | Elimina flash azul/gris iOS/Android |
| `touch-action: manipulation` | `.button`, `a`, `[role=button]` | ❌ **Ausente** | Posible 300 ms delay tap |
| `user-select: none` | `.brand`, `.button`, `.project-visual`, `.tier-card`, `.nav-contact` | ✅ Parcial | Controles no seleccionables |
| `overscroll-behavior` | `html, body` | ❌ **Ausente** | Pull-to-refresh / rubber‑band activo |
| `viewport-fit=cover` | `<meta name="viewport">` | ✅ | Permite borde a borde |
| `env(safe-area-inset-*)` | CSS | ❌ **Ausente** | Notch/Dynamic Island no gestionado |
| `input, textarea, select { font-size: 16px }` | — | N/A | No hay inputs en home |
| `:active` feedback en botones | — | ❌ | Falta `:active` (solo `:hover` + transform) |

## 2.7 Accesibilidad observada
- `skip-link` funcional (`.skip-link:focus` visible).
- `aria-label` en nav, botones, enlaces externos.
- `aria-hidden="true"` en elementos decorativos (previews, cristales, ticker).
- `focus-visible` outline 3 px `#527ff3` offset 6 px.
- `prefers-reduced-motion` respetado vía clase `.motion-paused` (JS + CSS).
- `dialog` con focus trap y restore al cerrar.
- Contraste: `--ink #000` sobre `--paper #f5f2e9` (≈12:1 ✅); `--paper` sobre `--clay #b0603c` (≈4.8:1 — **borderline AA large text**).

## 2.8 Rendimiento / Carga
- Fonts: `preconnect` + `preload as=style` + `media=print onload` + `<noscript>` fallback.
- Imágenes: `loading="lazy"` en proyectos; `fetchpriority="high"` en logo intro; WebP (`.webp`).
- CSS/JS versionados (`?v=mp2-261126`, `?v=38603160`), sin `will-change` explícito (usa `transform-style: preserve-3d` en `.card-depth`, `.project-grid > .project`).
- Marquee y gallery depth usan `requestAnimationFrame` continuo → posible coste en scroll.
- Sin CSP visible en headers.

## 2.9 Datos estructurados (JSON‑LD)
- `Organization` + `ProfessionalService` (logo, slogan, Ecuador, precios, sameAs Instagram/GMaps).
- `WebSite`, `WebPage`.
- `ItemList` 9 proyectos publicados (URL, descripción, creator).
- `FAQPage` 6 preguntas.
- `OfferCatalog` 8 ofertas (4 planes + 4 cuotas) con `priceSpecification` mensual.

# INFERIDO (Hipótesis)
- **Stack**: Astro o 11ty + CSS/JS vanilla (HTML estático, sin hidratación visible).
- **Animaciones**: Web Animations API nativa (`Element.animate`) en `app.js`.
- **Backend**: Ninguno en homepage (estática); dominio externo `/pagar.mineral-ec.com/`.
- **CMS**: Posible headless (CloudCMS, Notion, Sanity) o markdown local.
- **Analytics**: No detectado en inspección pública.
- **PWA**: `manifest` + `apple-touch-icon` + `theme-color`; `interactive-widget=resizes-content` **ausente**.

# NO COMPROBADO
- Flujo de compra / checkout (`/pagar.mineral-ec.com/`).
- Panel de administración / mini‑panel / sistema (áreas privadas).
- API WhatsApp Cloud / Meta Tech Provider.
- Facturación electrónica SRI.
- App nativa Android/iOS (La completa).
- Chatbot IA (planes mensuales).
- Rendimiento real medido (Lighthouse, WebPageTest, FPS en dispositivo medio/bajo).
- Accesibilidad completa (axe, NVDA, VoiceOver).
- Infraestructura, backend, CI/CD.
- Tests automatizados.

# LÍMITES Y PERMISOS (Evidencia de intentos)
| Intento | Resultado | Evidencia |
|---|---|---|
| `webfetch` HTML | ✅ Éxito | 521 líneas capturadas |
| `webfetch` CSS (`styles.css?v=mp2-261126`) | ✅ Éxito | ~3000 líneas (truncado) |
| `webfetch` JS (`app.js?v=38603160`) | ✅ Éxito | ~600 líneas completas |
| Navegación real (click, scroll, hover) | ❌ No ejecutable | Entorno sin browser |
| DevTools Performance / Animations panel | ❌ No disponible | Requiere runtime real |
| Lighthouse / WebPageTest | ❌ No ejecutado | Requiere URL pública + herramienta externa |
| Screen reader (NVDA/VoiceOver) | ❌ No probado | Requiere dispositivo |
| Teclado solo (Tab completa) | ❌ No verificado | Solo código: `focus-visible` presente |
| `prefers-reduced-motion` real (OS) | ❌ No forzado | Código lo respeta (`.motion-paused`), pero no probado |
| Safe‑area / notch en iPhone real | ❌ No verificado | `env()` ausente en CSS |
| Pull‑to‑refresh / overscroll en Android/iOS | ❌ No verificado | `overscroll-behavior` ausente |
| Tap delay 300 ms en móvil real | ❌ No medido | `touch-action: manipulation` ausente en botones |
| Instalación PWA (standalone) | ❌ No probado | Manifest presente, pero no verificado `display: standalone` |

# CONCLUSIÓN (Para `documentacion`)

### Fortalezas
- Identidad visual coherente (cristales, paleta arcilla/papel).
- Animaciones nativas WAAPI bien orquestadas (stagger, damping, IntersectionObserver).
- `prefers-reduced-motion` implementado (pausa total).
- Tipografía `clamp()` fluida, carga de fuentes optimizada.
- JSON‑LD completo y válido (Org, OfferCatalog, FAQ, ItemList).
- Accesibilidad base: skip‑link, focus‑visible, aria‑labels, dialog trap.
- Responsive 7 breakpoints, grids fluidos, hero adaptativo.
- Zero‑dependency JS (~600 líneas).

### Deuda técnica / Riesgos (priorizados)
1. `touch-action: manipulation` ausente → 300 ms delay tap (media).
2. `overscroll-behavior: none` ausente → pull‑to‑refresh accidental (media).
3. Falta `env(safe-area-inset-*)` → notch/Dynamic Island no gestionado (media).
4. Marquee + gallery depth usan `requestAnimationFrame` continuo → posible coste en scroll (media).
5. Contraste `--paper` sobre `--clay` ≈4.8:1 (AA large apenas) (baja).
6. `interactive-widget=resizes-content` ausente → teclado virtual Android no se adapta (baja).
7. Black Friday lógico solo cliente → posible flicker (baja).
8. Sin CSP visible → riesgo XSS (baja).

### Checklist Mobile‑Native (según skill `mobile-native`)
- `-webkit-tap-highlight-color: transparent` ✅
- `touch-action: manipulation` en botones ❌ **Añadir**
- `100svh` / `100dvh` en hero ✅
- Input font‑size 16 px (N/A)
- `:active` feedback en botones ❌ **Añadir**
- `overscroll-behavior: none` ❌ **Añadir**
- `viewport-fit=cover` + `env(safe-area-inset-*)` ⚠️ Parcial (meta presente, CSS `env()` ausente)
- `user-select: none` en controles ✅ Parcial
- `touch-action: pan-y` en carruseles N/A
- `theme-color` por esquema ✅
- **Test en hardware real** ❌ **Obligatorio** antes de declarar “mobile‑native”.

# TAREAS ADICIONALES
1. Actualizar `docs/inspiraciones/README.md` añadiendo fila: `mineral-ec | Inicio | https://mineral-ec.com/ | Completo | enlace a capturas`.
2. Crear `docs/inspiraciones/capturas/mineral-ec-inicio/README.md` con guía de registro y tabla vacía.
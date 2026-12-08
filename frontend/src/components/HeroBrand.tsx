import { useLayoutEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const INDEX_MARKS = ['01', '02', '03', '04'] as const

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', icon: XIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: InstagramIcon },
] as const

/* Filas del sidebar del panel: solo anchos, todo lo demás es skeleton. */
const RAIL_ROWS = [64, 50, 72, 44, 58] as const

/* Filas de la lista de módulos del panel. */
const MODULE_ROWS = [74, 58, 66] as const

/* Alturas del gráfico de barras del panel. */
const CHART_BARS = [38, 62, 47, 84, 56, 71, 44] as const

const ACTIONS = ['Deposit', 'Buy', 'Swap', 'More'] as const

/* Tonos de los iconos de la lista de transacciones. */
const TRANSACTIONS = ['orange', 'yellow', 'wine', 'dim'] as const

type Plan = {
  readonly name: string
  readonly price: string
  readonly summary: string
  readonly features: readonly string[]
  readonly featured?: boolean
}

const PLANS: readonly Plan[] = [
  {
    name: 'Sitio corporativo',
    price: '$120/mes',
    summary: 'La cara pública de tu empresa, construida para posicionar y convertir.',
    features: [
      'Diseño exclusivo, sin plantilla',
      'Hasta diez secciones',
      'SEO técnico desde el inicio',
      'Panel para editar textos',
    ],
  },
  {
    name: 'Tienda online',
    price: '$250/mes',
    summary: 'Vende desde el primer día con carrito, pagos y control de stock.',
    features: [
      'Carrito y checkout propios',
      'Pasarela de pago integrada',
      'Inventario y variantes',
      'Reportes de venta',
    ],
  },
  {
    name: 'Panel de administración',
    price: '$380/mes',
    summary: 'El centro de control de la operación: datos, usuarios y permisos.',
    features: [
      'Roles y accesos por área',
      'Reportes exportables',
      'Historial de cambios',
      'API para otros sistemas',
    ],
    featured: true,
  },
  {
    name: 'App móvil',
    price: '$450/mes',
    summary: 'Tu servicio en el bolsillo del cliente, sincronizado con el panel.',
    features: ['Android e iOS', 'Notificaciones push', 'Uso sin conexión', 'Publicación en tiendas'],
  },
]

const PROCESS = [
  {
    mark: '01',
    title: 'Escuchamos tu idea',
    text: 'Antes de escribir código entendemos el negocio: quién usa el sistema, qué decisiones toma y dónde se pierde tiempo hoy.',
  },
  {
    mark: '02',
    title: 'Diseñamos la arquitectura',
    text: 'Pantallas, datos y flujos quedan en un documento claro. Ves la propuesta completa antes de que exista la primera línea de código.',
  },
  {
    mark: '03',
    title: 'Lanzamos al mercado',
    text: 'Programamos, probamos con usuarios reales y publicamos. El proyecto se entrega con accesos, manuales y una sesión de capacitación.',
  },
] as const

const HIGHLIGHTS = ['Código original', 'Sin plantillas', 'Entrega por etapas', 'Trato directo'] as const

const TILES = [
  { name: 'Clínica Dental San José', note: 'Citas, historias clínicas y recordatorios automáticos.' },
  { name: 'Ferretería El Tornillo', note: 'Catálogo con precios por sucursal y pedidos en línea.' },
  { name: 'Librería Letras Abiertas', note: 'Venta online, reserva de títulos y club de lectura.' },
  { name: 'Transportes Ruta Norte', note: 'Seguimiento de flota y hojas de ruta digitales.' },
  { name: 'Panadería Doña Rosa', note: 'Pedidos anticipados y control de producción diaria.' },
  { name: 'Estudio Contable Meridian', note: 'Portal de clientes, documentos y vencimientos fiscales.' },
  { name: 'Gimnasio Pulso Fit', note: 'Membresías, rutinas y acceso con código QR.' },
  { name: 'Hotel Mirador del Valle', note: 'Reservas directas, tarifas por temporada y limpieza.' },
  { name: 'Agropecuaria La Vega', note: 'Inventario de insumos y trazabilidad por lote.' },
] as const

const MODULES = [
  { name: 'Facturación', text: 'Comprobantes, impuestos y notas de crédito sin planillas aparte.' },
  { name: 'Inventario', text: 'Existencias, entradas y salidas con alertas de reposición.' },
  { name: 'Clientes', text: 'Ficha única con historial, contacto y seguimiento comercial.' },
  { name: 'Reportes', text: 'Cifras del negocio filtradas por fecha, sede o responsable, listas para exportar.' },
  { name: 'Agendamiento', text: 'Horarios, cupos y confirmaciones que se envían solas.' },
  { name: 'Notificaciones', text: 'Avisos por correo o WhatsApp cuando algo cambia, con plantillas editables.' },
  { name: 'Proveedores', text: 'Órdenes de compra, costos y tiempos de entrega.' },
  { name: 'Punto de venta', text: 'Cobro en mostrador con impresión de ticket y cierre de caja.' },
] as const

const FAQ = [
  {
    q: '¿Cuánto tarda el desarrollo?',
    a: 'Un sitio corporativo toma entre tres y cinco semanas; un sistema con panel, entre ocho y catorce según los módulos. El calendario queda por escrito antes de arrancar.',
  },
  {
    q: '¿Incluye hosting y dominio?',
    a: 'No están dentro del precio base, pero los gestionamos y quedan a tu nombre desde el primer día. El proyecto nunca queda atado a nosotros.',
  },
  {
    q: '¿Puedo hacer cambios después?',
    a: 'Sí. Entregamos el código y un panel para editar contenido sin tocar programación. Si prefieres que lo hagamos nosotros, existe un plan mensual de mantenimiento.',
  },
  {
    q: '¿Hay garantía?',
    a: 'Treinta días de corrección de errores sin costo después de la entrega. Pasado ese plazo, el soporte se acuerda por contrato.',
  },
  {
    q: '¿Trabajan sobre un sistema que ya existe?',
    a: 'Sí. Nos integramos por API, migramos los datos o reconstruimos por partes sin detener la operación.',
  },
] as const

/*
 * Estilos del componente. Se inyectan aquí porque el alcance de este cambio es
 * únicamente este archivo; la base de la página vive en App.css.
 *
 * El "transformador" recorre diez etapas con el scroll, sin keyframes:
 * las piezas leen variables que escribe el efecto de scroll.
 *   0.00 - 0.10  laptop quieta, nada se mueve          --s1 0
 *   0.10 - 0.20  la tapa empieza a abrirse              \
 *   0.20 - 0.30  el teclado empieza a levantarse         > --s1 0 -> 1
 *   0.30 - 0.40  las piezas se separan                  /
 *   0.40 - 0.50  las piezas giran en el aire            \
 *   0.50 - 0.62  las piezas se reposicionan              > --s2 0 -> 1
 *   0.62 - 0.75  se arma el cuerpo del celular          \
 *   0.75 - 0.85  pantalla y detalles                     > --s3 0 -> 1
 *   0.85 - 0.97  detalles finales, celular casi listo   /
 *   0.97 - 1.00  celular completo y estable             --morph 1
 * El progreso se mide contra el panel de proceso: llega a 1 cuando su centro
 * queda centrado en pantalla, así el celular acaba de armarse justo cuando
 * el panel entra al medio de la vista.
 *   --morph  : progreso global, para el copy y el viaje al panel.
 *   --tumble : campana de --s2; da el giro máximo a mitad del recorrido.
 *   --travel : 0 -> 1 para el desplazamiento final al panel de proceso.
 * Cada variable llega ya suavizada desde JS (smoothstep); el CSS solo
 * interpola width/height/top de tres marcos y transform/opacity del resto.
 */
const COMPONENT_CSS = `
/* ---------- Página ---------- */

.hero {
  --hero-pad: clamp(1.25rem, 3vw, 2.5rem);
  --morph: 0;
  --s1: 0;
  --s2: 0;
  --s3: 0;
  --tumble: 0;
  --travel: 0;
  gap: 0;
}

.hero__nav {
  padding-block: 0.25rem 0.5rem;
}

.hero__grid {
  min-height: calc(100svh - 7rem);
  padding-block: clamp(1.5rem, 4vh, 3rem);
}

.hero__copy {
  opacity: calc(1 - var(--morph) * 0.38);
  transform: translate3d(calc(var(--morph) * -1.25rem), 0, 0);
}

.hero__copy-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
}

.hero__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.25rem;
  border-bottom: 1px solid rgba(249, 249, 249, 0.3);
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  color: var(--brand-white);
  font-size: 0.8125rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: color 160ms var(--ease-out), border-color 160ms var(--ease-out);
}

.hero__cta,
.hero__title-line {
  opacity: 1;
}

.hero__cta {
  text-decoration: none;
}

.hero__cta--ghost {
  border: 1px solid rgba(0, 0, 0, 0.28);
  background: transparent;
  color: var(--brand-black);
}

/* ---------- Escenario ---------- */

.hero__stage {
  position: relative;
  z-index: 2;
  justify-self: end;
  width: min(100%, 34rem);
  aspect-ratio: 1 / 0.96;
  margin: 0;
  pointer-events: none;
  /*
   * Al final del morph el dispositivo viaja al costado izquierdo del panel de
   * proceso. El desplazamiento lo mide el efecto de scroll (--stage-shift-*)
   * para igualar el borde del celular con la esquina del panel.
   */
  transform: translate3d(
      calc(var(--travel) * var(--stage-shift-x, 0px)),
      calc(var(--travel) * var(--stage-shift-y, 0px)),
      0
    )
    scale(calc(1 - var(--morph) * 0.05));
  transform-origin: 50% 50%;
}

.hero__device {
  position: relative;
  width: 100%;
  height: 100%;
}

.rig {
  position: absolute;
  inset: 0;
  perspective: 1400px;
  transform: rotate(calc(var(--tumble) * 1.5deg));
  transform-style: preserve-3d;

  /*
   * Puntos de partida y de llegada de cada pieza. La tapa arranca como laptop
   * (84 x 55 %) y termina como pantalla de celular (34 x 70 %); la base pasa
   * de 96 x 13 % a la carcasa del teléfono (36 x 72 %). Todo se interpola con
   * --s2 en un solo lugar, así el CSS y el JS comparten los mismos números.
   */
  --lap-lid-w: 84%;
  --lap-lid-h: 55%;
  --lap-deck-w: 96%;
  --lap-deck-h: 13%;
  --phone-w: 34%;
  --phone-h: 70%;
  --phone-body-w: 36%;
  --phone-body-h: 72%;
}

/* --- Tapa / pantalla --- */

.rig__lid-wrap {
  position: absolute;
  left: 50%;
  /* Etapa 2: la tapa sube. Etapa 3: baja al centro del teléfono. */
  top: calc(37.5% - 7% * var(--s1) * (1 - var(--s2)) + 12.5% * var(--s2));
  z-index: 3;
  width: calc(var(--lap-lid-w) + var(--s2) * (var(--phone-w) - var(--lap-lid-w)));
  height: calc(var(--lap-lid-h) + var(--s2) * (var(--phone-h) - var(--lap-lid-h)));
  perspective: 1200px;
  transform: translate(-50%, -50%) rotate(calc(-2deg * var(--s1) + var(--tumble) * 8deg))
    rotateY(calc(var(--tumble) * 18deg));
  transform-style: preserve-3d;
}

.rig__lid {
  position: relative;
  width: 100%;
  height: 100%;
  padding: calc(2.6% - var(--s2) * 1.4%);
  border: 1px solid rgba(249, 249, 249, 0.22);
  border-radius: calc(var(--radius-sm) + var(--s3) * 8px);
  background: var(--brand-black);
  box-shadow: 0 22px 38px -26px rgba(0, 0, 0, 0.95);
  transform-origin: 50% 100%;
  /* -64° cerrada -> 45° despiezada -> 0° plana como pantalla del teléfono. */
  transform: rotateX(calc(-64deg + 109deg * var(--s1) - 45deg * var(--s2)));
}

.rig__cam {
  position: absolute;
  top: calc(2.4% - var(--s2) * 1.6%);
  left: 50%;
  z-index: 2;
  width: 0.3rem;
  height: 0.3rem;
  border-radius: 999px;
  background: var(--brand-black);
  box-shadow: 0 0 0 1px rgba(249, 249, 249, 0.2);
  opacity: clamp(0, calc(1 - var(--s3) * 2), 1);
  transform: translateX(-50%);
}

.rig__screen {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: calc(var(--radius-sm) + var(--s3) * 8px);
  background: var(--brand-black);
  isolation: isolate;
}

.rig__screen-content {
  position: absolute;
  inset: 0;
}

/* --- Base, teclado y bisagra --- */

.rig__hinge {
  position: absolute;
  left: 50%;
  top: calc(65.5% + var(--s1) * 2%);
  z-index: 2;
  width: calc(78% - var(--s1) * 20%);
  height: 0.25rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.24);
  opacity: clamp(0, calc(1 - var(--s1) * 1.6), 1);
  transform: translateX(-50%);
}

.rig__deck-wrap {
  position: absolute;
  left: 50%;
  /* Etapa 2: la base se hunde. Etapa 3: sube y crece hasta el cuerpo del teléfono. */
  top: calc(72.5% + 4% * var(--s1) * (1 - var(--s2)) - 22.5% * var(--s2));
  z-index: 1;
  width: calc(var(--lap-deck-w) + var(--s2) * (var(--phone-body-w) - var(--lap-deck-w)));
  height: calc(var(--lap-deck-h) + var(--s2) * (var(--phone-body-h) - var(--lap-deck-h)));
  transform: translate(-50%, -50%) rotate(calc(3deg * var(--s1) - var(--tumble) * 12deg))
    rotateX(calc(-6deg * var(--s2)));
  transform-style: preserve-3d;
}

.rig__deck {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgba(249, 249, 249, 0.16);
  border-radius: calc(var(--radius-sm) + var(--s2) * 8px);
  background: var(--brand-black);
  box-shadow: 0 24px 32px -26px rgba(0, 0, 0, 0.95);
  /* Etapa 4: la base se disuelve dentro de la carcasa del teléfono. */
  opacity: clamp(0, calc(1 - var(--s3) * 1.15), 1);
}

.rig__keys {
  position: absolute;
  top: 18%;
  left: 5%;
  right: 5%;
  height: 42%;
  border-radius: var(--radius-sm);
  background-image:
    repeating-linear-gradient(90deg, rgba(249, 249, 249, 0.16) 0 0.5rem, transparent 0.5rem 0.85rem),
    repeating-linear-gradient(0deg, rgba(249, 249, 249, 0.1) 0 0.25rem, transparent 0.25rem 0.55rem);
  transform-origin: 50% 100%;
  opacity: clamp(0, calc(1 - var(--s2) * 1.5), 1);
  transform: translateY(calc(-40% * var(--s1))) rotateX(calc(-25deg * var(--s1)));
}

.rig__pad {
  position: absolute;
  bottom: 9%;
  left: 50%;
  width: 24%;
  height: 26%;
  border: 1px solid rgba(249, 249, 249, 0.24);
  border-radius: var(--radius-sm);
  opacity: clamp(0, calc(1 - var(--s2) * 1.5), 1);
  transform: translate(-50%, calc(-20% * var(--s1)));
}

/* Indicador del teclado de la laptop; se apaga al empezar el despiece. */
.rig__home {
  position: absolute;
  left: 50%;
  bottom: 4%;
  width: 32%;
  height: 0.1875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.42);
  opacity: clamp(0, calc(1 - var(--s1) * 1.5), 1);
  transform: translateX(-50%);
}

/* --- Carcasa del celular --- */

/*
 * display:contents deja que las piezas del teléfono participen del z-index de
 * .rig sin crear un contexto propio, así la carcasa queda detrás de la tapa y
 * el notch por delante de ella.
 */
.rig__phone {
  display: contents;
}

.rig__phone-body {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 0;
  width: var(--phone-body-w);
  height: var(--phone-body-h);
  border: 1px solid rgba(249, 249, 249, 0.22);
  border-radius: var(--radius-lg);
  background: var(--brand-black);
  box-shadow: 0 26px 46px -28px rgba(0, 0, 0, 0.95);
  opacity: clamp(0, calc((var(--s3) - 0.2) * 2.2), 1);
  transform: translate(-50%, -50%);
}

.rig__phone-screen {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 4;
  width: var(--phone-w);
  height: var(--phone-h);
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, rgba(249, 249, 249, 0.14), transparent 42%);
  opacity: clamp(0, calc((var(--s3) - 0.5) * 2.4), 1);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.rig__phone-notch {
  position: absolute;
  left: 50%;
  top: calc(50% - var(--phone-body-h) / 2 + 2.4%);
  z-index: 5;
  width: 9%;
  height: 0.35rem;
  border-radius: 999px;
  background: var(--brand-black);
  box-shadow: 0 0 0 1px rgba(249, 249, 249, 0.2);
  opacity: clamp(0, calc((var(--s3) - 0.5) * 2.4), 1);
  transform: translateX(-50%);
}

.rig__phone-home {
  position: absolute;
  left: 50%;
  top: calc(50% + var(--phone-body-h) / 2 - 4.6%);
  z-index: 5;
  width: 12%;
  height: 0.1875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.5);
  opacity: clamp(0, calc((var(--s3) - 0.5) * 2.4), 1);
  transform: translateX(-50%);
}

.rig__glow {
  position: absolute;
  left: 50%;
  top: calc(50% + var(--s3) * 2%);
  width: calc(66% - var(--s2) * 30%);
  height: calc(11% - var(--s2) * 4%);
  border-radius: 999px;
  background: var(--brand-orange);
  filter: blur(34px);
  opacity: 0.34;
  transform: translate(-50%, 46%);
  pointer-events: none;
}

/* ---------- Bloques skeleton ---------- */

.sk {
  display: block;
  flex: none;
  min-width: 0;
  border-radius: var(--radius-sm);
  background: rgba(249, 249, 249, 0.14);
}

.sk--dim {
  background: rgba(249, 249, 249, 0.09);
}

.sk--mid {
  background: rgba(249, 249, 249, 0.17);
}

.sk--lit {
  background: rgba(249, 249, 249, 0.3);
}

.sk--orange {
  background: var(--brand-orange);
}

.sk--yellow {
  background: var(--brand-yellow);
}

.sk--wine {
  background: var(--brand-wine);
}

.sk-h-xs {
  height: 0.1875rem;
  border-radius: 999px;
}

.sk-h-sm {
  height: 0.25rem;
  border-radius: 999px;
}

.sk-h-md {
  height: 0.4375rem;
  border-radius: 999px;
}

.sk-h-lg {
  height: 0.75rem;
  border-radius: var(--radius-sm);
}

/* ---------- Skeleton del panel (laptop) ---------- */

.sk-dash {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: 22% minmax(0, 1fr);
  gap: 3.5%;
  padding: 4%;
  opacity: clamp(0, calc(1.4 - var(--s2) * 2.2), 1);
  transform: translateY(calc(var(--s2) * -10%));
}

.sk-dash__rail {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
  padding-right: 0.4rem;
  border-right: 1px solid rgba(249, 249, 249, 0.08);
}

.sk-dash__mark {
  width: 0.85rem;
  height: 0.85rem;
  border-radius: var(--radius-sm);
  background: var(--brand-orange);
}

.sk-dash__nav {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 0.3rem;
}

.sk-nav {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  min-width: 0;
}

.sk-nav__dot {
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 3px;
  background: rgba(249, 249, 249, 0.16);
}

.sk-nav--on .sk-nav__dot {
  background: var(--brand-orange);
}

.sk-nav .sk {
  flex: 0 1 auto;
}

.sk-dash__foot {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: auto;
  min-width: 0;
}

.sk-dash__avatar {
  flex: none;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.24);
}

.sk-dash__body {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
}

.sk-dash__top {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.sk-dash__search {
  flex: 1;
  height: 0.6875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.08);
}

.sk-dash__hero {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-top: 0.1rem;
}

.sk-dash__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.4rem;
}

.sk-cardbox {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.45rem;
  border: 1px solid rgba(249, 249, 249, 0.07);
  border-radius: var(--radius-md);
  background: rgba(249, 249, 249, 0.04);
}

.sk-cardbox__row {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.sk-cardbox__dot {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.22);
}

.sk-dash__chart {
  display: flex;
  flex: 1 1 auto;
  align-items: flex-end;
  gap: 0.3rem;
  min-height: 1.5rem;
  padding: 0.45rem 0.45rem 0;
  overflow: hidden;
  border: 1px solid rgba(249, 249, 249, 0.07);
  border-radius: var(--radius-md);
  background: rgba(249, 249, 249, 0.03);
}

.sk-dash__chart span {
  flex: 1 1 0;
  border-radius: 3px 3px 0 0;
  background: rgba(249, 249, 249, 0.16);
}

.sk-dash__chart span:nth-child(4) {
  background: var(--brand-orange);
}

.sk-bar {
  height: 0.3125rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.1);
}

.sk-bar__fill {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: var(--brand-orange);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

.sk-dash__mods {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-top: auto;
}

.sk-mod {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
}

.sk-mod__icon {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 3px;
  background: rgba(249, 249, 249, 0.2);
}

.sk-mod__icon--accent {
  background: var(--brand-orange);
}

.sk-mod .sk {
  flex: 0 1 auto;
}

.sk-mod__tail {
  margin-left: auto;
  flex: none;
  width: 14%;
}

/* ---------- Skeleton de la app (celular) ---------- */

.sk-app {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.45rem 0.55rem 0.4rem;
  opacity: clamp(0, calc(var(--s2) * 3 - 1.3), 1);
  transform: translateY(calc((1 - var(--s2)) * 10%));
}

.sk-app__status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem;
}

.sk-app__signal {
  display: flex;
  align-items: center;
  gap: 0.125rem;
}

.sk-dot {
  width: 0.1875rem;
  height: 0.1875rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.34);
}

.sk-app__head {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin-top: 0.15rem;
}

.sk-app__num {
  height: 1.25rem;
  border-radius: var(--radius-sm);
}

.sk-app__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  height: 3.1rem;
  padding: 0.5rem 0.6rem;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: linear-gradient(118deg, #000000 0%, #c10801 46%, #f16001 76%, #d9c3ab 100%);
}

.sk-app__chip {
  width: 0.75rem;
  height: 0.5rem;
  border-radius: 3px;
  background: rgba(253, 217, 114, 0.85);
}

.sk--cardline {
  background: rgba(249, 249, 249, 0.62);
}

.sk-app__ring {
  position: absolute;
  right: -0.9rem;
  bottom: -1.4rem;
  width: 3.4rem;
  height: 3.4rem;
  border: 1px solid rgba(249, 249, 249, 0.4);
  border-radius: 50%;
}

.sk-app__actions {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.2rem;
  margin-top: 0.1rem;
}

.sk-action {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  min-width: 0;
}

.sk-action__btn {
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.1);
}

.sk-action__glyph {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 2px;
  background: rgba(249, 249, 249, 0.4);
}

.sk-action__glyph--on {
  background: var(--brand-orange);
}

.sk-action .sk {
  flex: none;
}

.sk-app__cashback {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.5rem;
  border: 1px solid rgba(253, 217, 114, 0.42);
  border-radius: var(--radius-md);
  background: rgba(249, 249, 249, 0.04);
}

.sk-app__cashback .sk {
  flex: 0 1 auto;
}

.sk-app__list {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.4rem;
  min-height: 0;
  margin-top: 0.15rem;
  overflow: hidden;
}

.sk-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}

.sk-row__icon {
  flex: none;
  width: 1.05rem;
  height: 1.05rem;
  border-radius: var(--radius-sm);
}

.sk-row__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.sk-row__text .sk {
  flex: none;
}

.sk-row__amount {
  flex: none;
  width: 22%;
}

.sk-app__home {
  flex: none;
  align-self: center;
  width: 32%;
  height: 0.1875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.34);
}

/* ---------- Estado inicial de las animaciones de entrada ---------- */

.hero--motion .hero__title-line,
.hero--motion .hero__lead,
.hero--motion .hero__copy .hero__cta,
.hero--motion .hero__copy .hero__link,
.hero--motion .hero__index-item,
.hero--motion .hero__device,
.hero--motion .hero__socials,
.hero--motion .hero__reveal {
  opacity: 0;
}

.hero--motion .rig__deck-wrap,
.hero--motion .rig__glow {
  opacity: 0;
}

/* ---------- Bandas de contenido ---------- */

.hero__band {
  margin-inline: calc(var(--hero-pad) * -1);
  padding: clamp(3rem, 7vw, 6rem) var(--hero-pad);
}

.hero__band-inner {
  width: 100%;
  max-width: 78rem;
  margin-inline: auto;
}

/*
 * Cuando el celular queda a la izquierda del panel de proceso, el contenido
 * cede el ancho que ocupa el dispositivo (--device-clearance, medida por JS).
 */
#proceso .hero__band-inner {
  transition: padding-left 360ms var(--ease-out);
}

.hero--device-left #proceso .hero__band-inner {
  padding-left: var(--device-clearance, 0px);
}

.hero__band--dark {
  background: var(--brand-black);
  color: var(--brand-white);
}

.hero__band--light {
  background: var(--brand-white);
  color: var(--brand-black);
}

.hero__band-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.875rem;
  max-width: 46rem;
}

.hero__band-title {
  margin: 0;
  font-size: clamp(1.875rem, 3.6vw, 3rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.hero__band-text {
  max-width: 52ch;
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
}

.hero__band--dark .hero__band-text {
  color: rgba(249, 249, 249, 0.7);
}

.hero__band--light .hero__band-text {
  color: rgba(0, 0, 0, 0.62);
}

/* ---------- Proceso ---------- */

.hero__steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2.5rem);
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding: 0;
  list-style: none;
}

.hero__step {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding-top: 1.125rem;
  border-top: 1px solid rgba(249, 249, 249, 0.18);
}

.hero__step-mark {
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--brand-orange);
  font-variant-numeric: tabular-nums;
}

.hero__step-title {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 1.625rem);
  font-weight: 500;
  letter-spacing: -0.015em;
}

.hero__step-text {
  max-width: 40ch;
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(249, 249, 249, 0.68);
}

.hero__highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
  margin: clamp(2rem, 4vw, 2.75rem) 0 0;
  padding: clamp(1rem, 2vw, 1.25rem) 0 0;
  border-top: 1px solid rgba(249, 249, 249, 0.12);
  list-style: none;
}

.hero__highlight {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(249, 249, 249, 0.64);
}

.hero__highlight::before {
  content: '';
  flex: none;
  width: 0.375rem;
  height: 0.375rem;
  background: var(--brand-orange);
}

/* ---------- Servicios ---------- */

.hero__plans {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.6vw, 1.25rem);
  margin-top: clamp(2rem, 4vw, 3rem);
  align-items: stretch;
}

.hero__plan {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: clamp(1.125rem, 2.2vw, 1.75rem);
  border: 1px solid rgba(0, 0, 0, 0.16);
  border-radius: var(--radius-lg);
  background: var(--brand-white);
}

.hero__plan--featured {
  border-color: var(--brand-black);
  background: var(--brand-black);
  color: var(--brand-white);
}

.hero__plan-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.hero__plan-badge {
  flex: none;
  padding: 0.2rem 0.5rem;
  border: 1px solid rgba(253, 217, 114, 0.45);
  border-radius: var(--radius-sm);
  font-size: 0.625rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brand-yellow);
}

.hero__plan-name {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.hero__plan-price {
  display: flex;
  align-items: baseline;
  gap: 0.375rem;
  margin: 0;
  font-size: 1.625rem;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--brand-black);
}

.hero__plan-price-label {
  font-size: 0.6875rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(0, 0, 0, 0.52);
}

.hero__plan--featured .hero__plan-price {
  color: var(--brand-yellow);
}

.hero__plan--featured .hero__plan-price-label {
  color: rgba(249, 249, 249, 0.6);
}

.hero__plan-summary {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(0, 0, 0, 0.62);
}

.hero__plan--featured .hero__plan-summary {
  color: rgba(249, 249, 249, 0.72);
}

.hero__plan-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0.875rem 0 0;
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  list-style: none;
  font-size: 0.875rem;
  line-height: 1.45;
}

.hero__plan--featured .hero__plan-list {
  border-color: rgba(249, 249, 249, 0.16);
}

.hero__plan-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.hero__plan-item svg {
  flex: none;
  margin-top: 0.15em;
  color: var(--brand-orange);
}

.hero__plan-cta {
  justify-content: center;
  margin-top: auto;
}

/* ---------- Mosaico de tipos de proyecto ---------- */

.hero__mosaic {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.6vw, 1rem);
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding: 0;
  list-style: none;
}

.hero__tile {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 9.5rem;
  padding: 1.125rem;
  border: 1px solid rgba(0, 0, 0, 0.16);
  border-radius: var(--radius-md);
  background: var(--brand-white);
}

.hero__tile:nth-child(2n) {
  border-color: var(--brand-black);
  background: var(--brand-black);
  color: var(--brand-white);
}

.hero__tile-name {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.hero__tile-note {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(0, 0, 0, 0.55);
}

.hero__tile:nth-child(2n) .hero__tile-note {
  color: rgba(249, 249, 249, 0.6);
}

/* ---------- Módulos ---------- */

.hero__modules {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-top: clamp(2rem, 4vw, 3rem);
  padding: 1px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: rgba(249, 249, 249, 0.16);
  list-style: none;
}

.hero__module {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: clamp(1.125rem, 2vw, 1.5rem);
  background: var(--brand-black);
}

.hero__module-name {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
}

.hero__module-dot {
  flex: none;
  width: 0.375rem;
  height: 0.375rem;
  background: var(--brand-orange);
}

.hero__module-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(249, 249, 249, 0.64);
}

/* ---------- Cierre + FAQ ---------- */

.hero__final {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.hero__final-title {
  max-width: 18ch;
  margin: 0;
  font-size: clamp(2rem, 4.4vw, 3.5rem);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.hero__final-text {
  max-width: 48ch;
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(0, 0, 0, 0.62);
}

.hero__final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 0.5rem;
}

.hero__final .hero__link {
  border-color: rgba(0, 0, 0, 0.3);
  color: var(--brand-black);
}

.hero__faq {
  width: 100%;
  max-width: 54rem;
  margin: clamp(2.5rem, 5vw, 4rem) auto 0;
  border-top: 1px solid rgba(0, 0, 0, 0.16);
}

.hero__faq-item {
  border-bottom: 1px solid rgba(0, 0, 0, 0.16);
}

.hero__faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.125rem 0;
  font-size: 1rem;
  font-weight: 500;
  list-style: none;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}

.hero__faq-item summary::-webkit-details-marker {
  display: none;
}

.hero__faq-toggle {
  flex: none;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--brand-orange);
  transition: transform 200ms var(--ease-out);
}

.hero__faq-item[open] .hero__faq-toggle {
  transform: rotate(45deg);
}

.hero__faq-answer {
  max-width: 68ch;
  margin: 0 0 1.25rem;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(0, 0, 0, 0.66);
}

/* ---------- Pie ---------- */

.hero__footer {
  margin-inline: calc(var(--hero-pad) * -1);
  margin-bottom: calc(var(--hero-pad) * -1);
  padding: clamp(2.5rem, 5vw, 4rem) var(--hero-pad) clamp(1.5rem, 3vw, 2rem);
  background: var(--brand-black);
  color: var(--brand-white);
}

.hero__footer-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 2rem;
  max-width: 78rem;
  margin-inline: auto;
}

.hero__footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.hero__footer-text {
  max-width: 34ch;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(249, 249, 249, 0.6);
}

.hero__footer-label {
  margin: 0 0 0.25rem;
  font-size: 0.6875rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(249, 249, 249, 0.72);
}

.hero__footer-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  color: rgba(249, 249, 249, 0.72);
}

.hero__footer a {
  color: inherit;
  text-decoration: none;
  transition: color 160ms var(--ease-out);
}

.hero__footer-legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  max-width: 78rem;
  margin: clamp(2rem, 4vw, 3rem) auto 0;
  padding-top: 1rem;
  border-top: 1px solid rgba(249, 249, 249, 0.12);
  font-size: 0.75rem;
  color: rgba(249, 249, 249, 0.62);
}

/* ---------- Interacciones ---------- */

@media (hover: hover) and (pointer: fine) {
  .hero__link:hover {
    border-color: var(--brand-orange);
    color: var(--brand-orange);
  }

  .hero__final .hero__link:hover {
    border-color: var(--brand-orange);
    color: var(--brand-orange);
  }

  .hero__cta--ghost:hover {
    border-color: var(--brand-black);
    background: var(--brand-black);
    color: var(--brand-white);
  }

  .hero__plan--featured .hero__cta:hover {
    background: var(--brand-yellow);
    color: var(--brand-black);
  }

  .hero__footer a:hover {
    color: var(--brand-orange);
  }

  .hero__faq-item summary:hover {
    color: var(--brand-orange);
  }
}

/* ---------- Responsive ---------- */

@media (min-width: 961px) {
  .hero__grid {
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.02fr) auto;
  }
}

@media (min-width: 1200px) {
  .hero__stage {
    width: min(100%, 38rem);
  }
}

@media (max-height: 780px) and (min-width: 961px) {
  .hero__stage {
    width: min(100%, 29rem);
  }
}

@media (max-width: 1100px) {
  .hero__plans {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero__modules {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  /* En pantalla angosta no hay scroll que transformar: se muestra el celular. */
  .hero {
    --morph: 1;
    --s1: 1;
    --s2: 1;
    --s3: 1;
    --tumble: 0;
  }

  .hero__grid {
    min-height: 0;
    padding-block: 1rem 0;
  }

  .hero__copy {
    opacity: 1;
    transform: none;
  }

  .hero__stage {
    order: 1;
    width: min(100%, 20rem);
    aspect-ratio: 1 / 1.34;
    justify-self: center;
    transform: none;
  }

  .rig__lid-wrap {
    top: 6%;
    width: 58%;
    height: 82%;
    transform: translate(-50%, 0);
  }

  .rig__hinge {
    display: none;
  }

  .rig__glow {
    top: 86%;
    width: 52%;
    height: 5%;
  }

  .hero__socials {
    order: 2;
  }

  .hero__steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }

  .hero__mosaic {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero__footer-inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .hero__footer-brand {
    grid-column: 1 / -1;
  }

  .hero__faq-item summary {
    font-size: 0.9375rem;
  }
}

@media (max-width: 600px) {
  .hero__plans {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero__modules {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero__final-actions {
    flex-direction: column;
    width: 100%;
  }

  .hero__final-actions .hero__cta {
    justify-content: center;
    width: 100%;
  }

  .hero__footer-inner {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ---------- Movimiento reducido ---------- */

@media (prefers-reduced-motion: reduce) {
  .hero__stage,
  .hero__copy {
    transform: none;
  }

  .hero__cta,
  .hero__link,
  .hero__faq-toggle,
  .hero__footer a {
    transition: none;
  }
}
`

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13.6 8.3h-1.1c-.9 0-1.4.5-1.4 1.4v1.5h2.2l-.3 2.2h-1.9V20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.9 8.6l6.2 6.8M15.1 8.6l-6.2 6.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16.4" cy="7.6" r="0.9" fill="currentColor" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      className="hero__cta-arrow"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4.2 4.2L19 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* Bloque skeleton: un rectángulo sin texto real. */
function Sk({ className, width }: { className: string; width?: string }) {
  return <span className={`sk ${className}`} style={width ? { width } : undefined} />
}

/* Panel de administración (estilo toko): cabecera, sidebar, tarjetas y progreso. */
function DashSkeleton() {
  return (
    <div className="sk-dash">
      <div className="sk-dash__rail">
        <span className="sk-dash__mark" />

        <div className="sk-dash__nav">
          {RAIL_ROWS.map((width, index) => (
            <span key={width} className={index === 0 ? 'sk-nav sk-nav--on' : 'sk-nav'}>
              <span className="sk-nav__dot" />
              <Sk className="sk-h-xs sk--mid" width={`${width}%`} />
            </span>
          ))}
        </div>

        <div className="sk-dash__foot">
          <span className="sk-dash__avatar" />
          <Sk className="sk-h-xs sk--dim" width="52%" />
        </div>
      </div>

      <div className="sk-dash__body">
        <div className="sk-dash__top">
          <span className="sk-dash__search" />
          <Sk className="sk-h-sm sk--dim" width="18%" />
          <span className="sk-dash__avatar" />
        </div>

        <div className="sk-dash__hero">
          <Sk className="sk-h-lg sk--lit" width="62%" />
          <Sk className="sk-h-xs sk--dim" width="42%" />
        </div>

        <div className="sk-dash__cards">
          {[0, 1].map((card) => (
            <span key={card} className="sk-cardbox">
              <span className="sk-cardbox__row">
                <span className="sk-cardbox__dot" />
                <Sk className="sk-h-xs sk--mid" width="54%" />
              </span>
              <Sk className="sk-h-xs sk--dim" width="82%" />
              <Sk className="sk-h-xs sk--dim" width="46%" />
            </span>
          ))}
        </div>

        <div className="sk-dash__chart">
          {CHART_BARS.map((height) => (
            <span key={height} style={{ height: `${height}%` }} />
          ))}
        </div>

        <div className="sk-bar">
          <span className="sk-bar__fill" />
        </div>

        <div className="sk-dash__mods">
          {MODULE_ROWS.map((width, index) => (
            <span key={width} className="sk-mod">
              <span className={index === 0 ? 'sk-mod__icon sk-mod__icon--accent' : 'sk-mod__icon'} />
              <Sk className="sk-h-xs sk--mid" width={`${width}%`} />
              <Sk className="sk-h-xs sk--dim sk-mod__tail" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* App de pagos (estilo RedotPay): saldo, tarjeta, acciones y movimientos. */
function AppSkeleton() {
  return (
    <div className="sk-app">
      <div className="sk-app__status">
        <Sk className="sk-h-xs sk--mid" width="16%" />
        <span className="sk-app__signal">
          <span className="sk-dot" />
          <span className="sk-dot" />
          <span className="sk-dot" />
        </span>
        <Sk className="sk-h-xs sk--dim" width="18%" />
      </div>

      <div className="sk-app__head">
        <Sk className="sk-h-xs sk--dim" width="36%" />
        <Sk className="sk-app__num sk--lit" width="66%" />
      </div>

      <div className="sk-app__card">
        <span className="sk-app__chip" />
        <Sk className="sk-h-xs sk--cardline" width="52%" />
        <Sk className="sk-h-xs sk--cardline" width="34%" />
        <span className="sk-app__ring" />
      </div>

      <div className="sk-app__actions">
        {ACTIONS.map((action, index) => (
          <span key={action} className="sk-action">
            <span className="sk-action__btn">
              <span className={index === 0 ? 'sk-action__glyph sk-action__glyph--on' : 'sk-action__glyph'} />
            </span>
            <Sk className="sk-h-xs sk--mid" width="76%" />
          </span>
        ))}
      </div>

      <div className="sk-app__cashback">
        <Sk className="sk-h-sm sk--yellow" width="24%" />
        <Sk className="sk-h-xs sk--dim" width="46%" />
      </div>

      <div className="sk-app__list">
        {TRANSACTIONS.map((tone, index) => (
          <span key={tone} className="sk-row">
            <span className={`sk-row__icon sk--${tone}`} />
            <span className="sk-row__text">
              <Sk className="sk-h-xs sk--mid" width={`${72 - index * 9}%`} />
              <Sk className="sk-h-xs sk--dim" width={`${44 - index * 6}%`} />
            </span>
            <Sk className="sk-h-xs sk--mid sk-row__amount" />
          </span>
        ))}
      </div>

      <span className="sk-app__home" />
    </div>
  )
}

/*
 * El dispositivo. Tapa, bisagra y base son marcos independientes: el scroll
 * los despieza (--s1), los hace girar en el aire (--s2) y los vuelve a
 * ensamblar como celular (--s3). El teclado se apaga y la base se retira
 * mientras la tapa se convierte en la carcasa del teléfono.
 */
function DeviceMorph() {
  return (
    <div className="rig">
      <span className="rig__glow" />

      <div className="rig__lid-wrap">
        <div className="rig__lid">
          <span className="rig__cam" />
          <div className="rig__screen">
            <DashSkeleton />
            <AppSkeleton />
          </div>
        </div>
      </div>

      <span className="rig__hinge" />

      <div className="rig__deck-wrap">
        <div className="rig__deck">
          <span className="rig__keys" />
          <span className="rig__pad" />
        </div>
      </div>

      <span className="rig__home" />

      {/* Piezas del celular que aparecen al final */}
      <div className="rig__phone-body" />
      <div className="rig__phone-screen" />
      <div className="rig__phone-notch" />
      <div className="rig__phone-home" />
    </div>
  )
}

function SocialRail({ className }: { className: string }) {
  return (
    <ul className={className}>
      {SOCIALS.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            className="hero__social-link"
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`AristaSystems en ${label}`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  )
}

function HeroBrand() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    /* Con movimiento reducido no hay animación ni transformación. */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    root.classList.add('hero--motion')

    const pick = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))

    /* Las variables del morph viven en la rejilla: invalida solo esa rama. */
    const morphTarget = root.querySelector<HTMLElement>('.hero__grid') ?? root

    const animations = [
      animate(pick('.hero__title-line'), {
        opacity: [0, 1],
        translateY: [28, 0],
        duration: 400,
        ease: 'outQuad',
        delay: stagger(70, { start: 140 }),
      }),
      animate(pick('.hero__lead'), {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 400,
        ease: 'outQuad',
        delay: 320,
      }),
      animate(pick('.hero__copy .hero__cta, .hero__copy .hero__link'), {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 400,
        ease: 'outQuad',
        delay: stagger(60, { start: 380 }),
      }),
      animate(pick('.hero__index-item'), {
        opacity: [0, 1],
        translateX: [-10, 0],
        duration: 400,
        ease: 'outQuad',
        delay: stagger(70, { start: 260 }),
      }),
      animate(pick('.hero__device'), {
        opacity: [0, 1],
        translateX: [40, 0],
        duration: 700,
        ease: 'outQuad',
        delay: 160,
      }),
      animate(pick('.hero__socials'), {
        opacity: [0, 1],
        translateX: [12, 0],
        duration: 400,
        ease: 'outQuad',
        delay: 560,
      }),

      /* La laptop se abre, la base entra y los skeletons respiran. */
      animate(pick('.rig__lid'), {
        rotateX: [-64, 0],
        duration: 980,
        ease: 'outQuint',
        delay: 240,
      }),
      animate(pick('.rig__deck-wrap'), {
        opacity: [0, 1],
        duration: 720,
        ease: 'outQuad',
        delay: 180,
      }),
      animate(pick('.rig__deck'), {
        translateY: [12, 0],
        scaleX: [0.92, 1],
        duration: 720,
        ease: 'outQuad',
        delay: 180,
      }),
      animate(pick('.rig__glow'), {
        opacity: [0, 0.34],
        duration: 800,
        ease: 'outQuad',
        delay: 760,
      }),
      animate(pick('.rig .sk'), {
        opacity: [0.72, 1],
        duration: 1500,
        ease: 'inOutSine',
        loop: true,
        alternate: true,
        delay: stagger(24, { start: 700 }),
      }),
      animate(pick('.sk-bar__fill'), {
        scaleX: [0, 0.72],
        duration: 1400,
        ease: 'inOutQuad',
        delay: 900,
      }),
    ]

    /*
     * Cada bloque con .hero__reveal aparece al entrar en pantalla; el retardo
     * usa la posición entre hermanos para escalonar tarjetas y módulos.
     */
    const reveals: ReturnType<typeof animate>[] = []
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const target = entry.target as HTMLElement
          revealObserver.unobserve(target)

          const siblings = target.parentElement ? Array.from(target.parentElement.children) : []
          const order = Math.max(0, siblings.indexOf(target))

          reveals.push(
            animate(target, {
              opacity: [0, 1],
              translateY: [22, 0],
              duration: 520,
              ease: 'outQuad',
              delay: order * 70,
            }),
          )
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -60px 0px' },
    )

    pick('.hero__reveal').forEach((target) => revealObserver.observe(target))

    /*
     * Diez etapas sobre el progreso del scroll. El progreso se mide contra el
     * panel de proceso: 0 en la cabecera y 1 cuando el centro del panel queda
     * centrado en pantalla, así el celular acaba de armarse justo cuando el
     * panel entra al medio. Cada tramo se suaviza con smoothstep y queda
     * clavado en 1 al salir, así el CSS puede sumar los aportes de las etapas
     * ya completadas sin volver a calcular nada.
     */
    const STAGE = {
      idle: 0.1,
      lid: 0.2,
      keys: 0.3,
      apart: 0.4,
      tumble: 0.5,
      reposition: 0.62,
      body: 0.75,
      screen: 0.85,
      detail: 0.97,
      done: 1,
    } as const
    const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
    const stage = (value: number, from: number, to: number) => {
      const t = clamp01((value - from) / (to - from))
      return t * t * (3 - 2 * t)
    }
    const MORPH_VARS = ['--morph', '--travel', '--s1', '--s2', '--s3', '--tumble'] as const

    let frame = 0
    /* Centro del panel de proceso en coordenadas del documento (px). */
    let processCenterY = 0
    const desktop = window.matchMedia('(min-width: 961px)')
    const stageEl = root.querySelector<HTMLElement>('.hero__stage')
    const processInner = root.querySelector<HTMLElement>('#proceso .hero__band-inner')

    /*
     * Punto de llegada del celular: con todas las etapas a 0 el escenario está
     * en pose de laptop, así que su caja y la del panel dan el desplazamiento
     * exacto que alinea el borde del teléfono con la esquina del proceso.
     */
    const measure = () => {
      if (!desktop.matches || !stageEl || !processInner) {
        processCenterY = 0
        root.style.removeProperty('--stage-shift-x')
        root.style.removeProperty('--stage-shift-y')
        root.style.removeProperty('--device-clearance')
        return
      }

      const saved = MORPH_VARS.map((name) => morphTarget.style.getPropertyValue(name))
      MORPH_VARS.forEach((name) => morphTarget.style.setProperty(name, '0'))

      const stageRect = stageEl.getBoundingClientRect()
      const bandRect = processInner.getBoundingClientRect()

      /* Centro del panel en el documento: allí el progreso debe llegar a 1. */
      processCenterY = bandRect.top + bandRect.height / 2 + window.scrollY

      MORPH_VARS.forEach((name, index) => {
        const value = saved[index]
        if (value) morphTarget.style.setProperty(name, value)
        else morphTarget.style.removeProperty(name)
      })

      const pad = parseFloat(getComputedStyle(root).paddingLeft) || 0
      const scale = 0.95
      const phoneWidth = stageRect.width * 0.34 * scale
      const phoneLeft = stageRect.left + stageRect.width * 0.5 - phoneWidth / 2
      const phoneTop = stageRect.top + stageRect.height * (0.5 - 0.34 * scale)

      root.style.setProperty('--stage-shift-x', `${(pad - phoneLeft).toFixed(1)}px`)
      root.style.setProperty('--stage-shift-y', `${(bandRect.top - phoneTop).toFixed(1)}px`)
      root.style.setProperty(
        '--device-clearance',
        `${Math.max(0, pad + phoneWidth + 32 - bandRect.left).toFixed(1)}px`,
      )
    }

    const applyMorph = () => {
      frame = 0

      if (!desktop.matches) {
        MORPH_VARS.forEach((name) => morphTarget.style.removeProperty(name))
        root.classList.remove('hero--device-left')
        return
      }

      /*
       * El recorrido termina cuando el panel de proceso queda centrado, con un
       * mínimo de 0.8 viewports para que el morph nunca sea un salto.
       */
      const viewport = window.innerHeight
      const start = 24
      const centerScroll = processCenterY > 0 ? processCenterY - viewport / 2 : 0
      const span = Math.max(viewport * 0.8, centerScroll - start)
      const progress = clamp01((window.scrollY - start) / span)

      /*
       * 5 etapas, cada una con 0.2 de ancho (excluyendo el overlap entre s2/s3):
       *   0.0 - 0.10: idle (laptop quieta)
       *   0.10 - 0.30: despiece (tapa sube/abre, teclado levanta, base se hunde)
       *   0.30 - 0.60: transformación (piezas giran, laptop→celular)
       *   0.60 - 0.80: ensamblaje (piezas se reacomodan)
       *   0.80 - 1.00: móvil completo
       *
       * Cada etapa usa su propio smoothstep para pausas visibles entre fases.
       */
      const stageDespiece =
        stage(progress, STAGE.idle, STAGE.lid) * 0.34 +
        stage(progress, STAGE.lid, STAGE.keys) * 0.33 +
        stage(progress, STAGE.keys, STAGE.apart) * 0.33
      const stageMorphing =
        stage(progress, STAGE.apart, STAGE.tumble) * 0.5 +
        stage(progress, STAGE.tumble, STAGE.reposition) * 0.5
      const stageAssembly =
        stage(progress, STAGE.reposition, STAGE.body) * 0.45 +
        stage(progress, STAGE.body, STAGE.screen) * 0.35 +
        stage(progress, STAGE.screen, STAGE.detail) * 0.2

      /*
       * s1: despiece (tapa y teclado). Va de 0 (laptop) a 1 (todo despiezado).
       * s2: transformación (giro en el aire). Va de 0 a 1.
       * s3: ensamblaje (carcasa celular). Va de 0 a 1.
       * --morph: progreso global.
       * --travel: desplazamiento al panel.
       * --tumble: campana de s2, giro máximo a la mitad.
       */
      const s1 = stageDespiece
      const s2 = stageMorphing
      const s3 = stageAssembly
      const travel = stage(progress, 0.72, STAGE.done)

      morphTarget.style.setProperty('--morph', progress.toFixed(3))
      morphTarget.style.setProperty('--travel', travel.toFixed(3))
      morphTarget.style.setProperty('--s1', s1.toFixed(3))
      morphTarget.style.setProperty('--s2', s2.toFixed(3))
      morphTarget.style.setProperty('--s3', s3.toFixed(3))
      morphTarget.style.setProperty('--tumble', Math.sin(s2 * Math.PI).toFixed(3))
      root.classList.toggle('hero--device-left', progress >= 0.9)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(applyMorph)
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    /*
     * Las fuentes y los cambios de contenido alteran la altura del panel
     * después del montaje; se vuelve a medir cuando el documento cambia de
     * tamaño para no perder la sincronía entre el celular y #proceso.
     */
    const layoutObserver = new ResizeObserver(onResize)

    layoutObserver.observe(document.body)

    measure()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      layoutObserver.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
      revealObserver.disconnect()
      reveals.forEach((animation) => animation.revert())
      animations.forEach((animation) => animation.revert())
      root.classList.remove('hero--motion')
      root.classList.remove('hero--device-left')
      root.style.removeProperty('--stage-shift-x')
      root.style.removeProperty('--stage-shift-y')
      root.style.removeProperty('--device-clearance')
      MORPH_VARS.forEach((name) => morphTarget.style.removeProperty(name))
    }
  }, [])

  return (
    <main className="hero" ref={rootRef}>
      <style>{COMPONENT_CSS}</style>

      <header className="hero__nav">
        <a className="hero__logo" href="#inicio">
          Arista<span className="hero__logo-suffix">Systems</span>
        </a>

        <div className="hero__nav-actions">
          <button type="button" className="hero__icon-button" aria-label="Buscar">
            <SearchIcon />
          </button>
          <button type="button" className="hero__icon-button" aria-label="Abrir menú">
            <MenuIcon />
          </button>
        </div>
      </header>

      <div className="hero__grid">
        <ol className="hero__index" aria-hidden="true">
          {INDEX_MARKS.map((mark, position) => (
            <li
              key={mark}
              className={
                position === 0 ? 'hero__index-item hero__index-item--active' : 'hero__index-item'
              }
            >
              {mark}
            </li>
          ))}
        </ol>

        <div className="hero__copy">
          <h1 className="hero__title" id="inicio">
            <span className="hero__title-line">Construimos</span>
            <span className="hero__title-line">sistemas que</span>
            <span className="hero__title-line">funcionan</span>
          </h1>

          <p className="hero__lead">
            Diseñamos y programamos sitios, paneles y aplicaciones a la medida de tu operación. Un
            solo equipo para pasar del boceto a un producto en producción, medible y fácil de
            mantener.
          </p>

          <div className="hero__copy-actions">
            <a className="hero__cta" href="#proceso">
              DISCOVER
              <ArrowIcon />
            </a>
            <a className="hero__link" href="#servicios">
              Conoce los servicios
            </a>
          </div>
        </div>

        <figure
          className="hero__stage"
          role="img"
          aria-label="Laptop con un panel de administración dibujado en bloques que, al hacer scroll, se despieza, gira en el aire y se rearma como un celular con una app de pagos, que luego se desplaza a la izquierda"
        >
          <div className="hero__device">
            <DeviceMorph />
          </div>
        </figure>

        <SocialRail className="hero__socials" />
      </div>

      <section className="hero__band hero__band--dark" id="proceso" aria-labelledby="proceso-title">
        <div className="hero__band-inner">
          <header className="hero__band-head hero__reveal">
            <h2 className="hero__band-title" id="proceso-title">
              Tres etapas, cero sorpresas.
            </h2>
            <p className="hero__band-text">
              El mismo recorrido sirve para un sitio sencillo o para un sistema completo. Nada
              empieza hasta que el alcance está aprobado.
            </p>
          </header>

          <ol className="hero__steps">
            {PROCESS.map(({ mark, title, text }) => (
              <li key={mark} className="hero__step hero__reveal">
                <span className="hero__step-mark">{mark}</span>
                <h3 className="hero__step-title">{title}</h3>
                <p className="hero__step-text">{text}</p>
              </li>
            ))}
          </ol>

          <ul className="hero__highlights hero__reveal">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="hero__highlight">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hero__band hero__band--light" id="servicios" aria-labelledby="servicios-title">
        <div className="hero__band-inner">
          <header className="hero__band-head hero__reveal">
            <h2 className="hero__band-title" id="servicios-title">
              Cuatro servicios, una misma forma de trabajar.
            </h2>
            <p className="hero__band-text">
              Cada servicio se cotiza según el alcance real. El precio y las fechas se firman antes
              de abrir el editor.
            </p>
          </header>

          <div className="hero__plans">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={plan.featured ? 'hero__plan hero__plan--featured hero__reveal' : 'hero__plan hero__reveal'}
              >
                <div className="hero__plan-head">
                  <h3 className="hero__plan-name">{plan.name}</h3>
                  {plan.featured ? <span className="hero__plan-badge">Recomendado</span> : null}
                </div>

                <p className="hero__plan-price">
                  <span className="hero__plan-price-label">Desde</span>
                  {plan.price}
                </p>

                <p className="hero__plan-summary">{plan.summary}</p>

                <ul className="hero__plan-list">
                  {plan.features.map((feature) => (
                    <li key={feature} className="hero__plan-item">
                      <CheckIcon />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  className={plan.featured ? 'hero__cta hero__plan-cta' : 'hero__cta hero__cta--ghost hero__plan-cta'}
                  href="#contacto"
                >
                  Pedir cotización
                </a>
              </article>
            ))}
          </div>

          <ul className="hero__mosaic">
            {TILES.map(({ name, note }) => (
              <li key={name} className="hero__tile hero__reveal">
                <p className="hero__tile-name">{name}</p>
                <p className="hero__tile-note">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hero__band hero__band--dark" id="modulos" aria-labelledby="modulos-title">
        <div className="hero__band-inner">
          <header className="hero__band-head hero__reveal">
            <h2 className="hero__band-title" id="modulos-title">
              Piezas que se suman a medida.
            </h2>
            <p className="hero__band-text">
              Arranca con lo esencial y agrega funciones cuando la operación lo pida. Todos los
              módulos comparten la misma base, así que nada se rehace.
            </p>
          </header>

          <ul className="hero__modules">
            {MODULES.map(({ name, text }) => (
              <li key={name} className="hero__module hero__reveal">
                <h3 className="hero__module-name">
                  <span className="hero__module-dot" aria-hidden="true" />
                  {name}
                </h3>
                <p className="hero__module-text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hero__band hero__band--light" id="contacto" aria-labelledby="contacto-title">
        <div className="hero__band-inner">
          <div className="hero__final hero__reveal">
            <h2 className="hero__final-title" id="contacto-title">
              Hablemos de tu proyecto.
            </h2>
            <p className="hero__final-text">
              Escríbenos con lo que tienes en mente. En dos días hábiles recibes una propuesta con
              alcance, precio y fechas concretas.
            </p>

            <div className="hero__final-actions">
              <a className="hero__cta" href="mailto:contacto@aristasystems.com">
                Solicitar propuesta
                <ArrowIcon />
              </a>
              <a className="hero__link" href="#modulos">
                Ver módulos
              </a>
            </div>
          </div>

          <div className="hero__faq hero__reveal">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="hero__faq-item">
                <summary>
                  {q}
                  <span className="hero__faq-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="hero__faq-answer">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="hero__footer">
        <div className="hero__footer-inner">
          <div className="hero__footer-brand">
            <a className="hero__logo" href="#inicio">
              Arista<span className="hero__logo-suffix">Systems</span>
            </a>
            <p className="hero__footer-text">
              Software a medida para empresas que necesitan herramientas propias y no plantillas
              adaptadas.
            </p>
          </div>

          <nav aria-label="Enlaces del pie">
            <p className="hero__footer-label">Navegación</p>
            <ul className="hero__footer-list">
              <li>
                <a href="#proceso">Proceso</a>
              </li>
              <li>
                <a href="#servicios">Servicios</a>
              </li>
              <li>
                <a href="#modulos">Módulos</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="hero__footer-label">Contacto</p>
            <ul className="hero__footer-list">
              <li>
                <a href="mailto:contacto@aristasystems.com">contacto@aristasystems.com</a>
              </li>
              <li>Respuesta en 2 días hábiles</li>
              <li>Lunes a viernes · 9:00 a 18:00</li>
            </ul>
          </div>
        </div>

        <div className="hero__footer-legal">
          <span>© 2026 AristaSystems. Todos los derechos reservados.</span>
          <span>Privacidad · Términos</span>
        </div>
      </footer>
    </main>
  )
}

export default HeroBrand

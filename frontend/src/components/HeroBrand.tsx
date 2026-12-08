import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const INDEX_MARKS = ['01', '02', '03', '04'] as const

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', icon: XIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: InstagramIcon },
] as const

type SegmentTone = 'orange' | 'white' | 'gray' | 'yellow'

type Segment = readonly [width: number, tone: SegmentTone]

type CodeLine = { readonly indent: boolean; readonly segments: readonly Segment[] }

const SCREEN_LINES: readonly CodeLine[] = [
  { indent: false, segments: [[26, 'orange'], [14, 'white'], [9, 'gray']] },
  { indent: true, segments: [[18, 'white'], [22, 'gray']] },
  { indent: true, segments: [[10, 'yellow'], [26, 'white']] },
  { indent: true, segments: [[30, 'gray'], [10, 'orange']] },
  { indent: false, segments: [[16, 'gray'], [32, 'white']] },
  { indent: true, segments: [[22, 'white'], [12, 'yellow'], [7, 'gray']] },
  { indent: true, segments: [[11, 'orange'], [27, 'gray']] },
  { indent: false, segments: [[36, 'white'], [9, 'gray']] },
]

const PHONE_LINES = SCREEN_LINES.slice(0, 6)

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
    price: '$1,200',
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
    price: '$2,500',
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
    price: '$3,800',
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
    price: '$4,500',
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
 */
const COMPONENT_CSS = `
/* ---------- Página ---------- */

.hero {
  --hero-pad: clamp(1.25rem, 3vw, 2.5rem);
  --morph: 0;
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
  opacity: calc(1 - var(--morph) * 0.4);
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

/* ---------- Escenario: laptop que se vuelve celular ---------- */

.hero__stage {
  position: relative;
  justify-self: end;
  width: min(42rem, 100%);
  aspect-ratio: 16 / 10;
  margin: 0;
  transform: translate3d(calc(var(--morph) * -30vw), calc(var(--morph) * 6vh), 0)
    scale(calc(1 - var(--morph) * 0.5));
  transform-origin: 50% 50%;
}

.hero__device {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.laptop,
.phone {
  grid-area: 1 / 1;
}

.laptop {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 86%;
  max-width: 34rem;
  perspective: 1000px;
  opacity: calc(1 - var(--morph) * 2.4);
}

.laptop__lid {
  position: relative;
  flex: none;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 2.4%;
  border: 1px solid rgba(249, 249, 249, 0.26);
  border-radius: var(--radius-md);
  background: var(--brand-black);
  box-shadow: 0 24px 40px -24px rgba(0, 0, 0, 0.95);
  transform-origin: 50% 100%;
  transform-style: preserve-3d;
}

.laptop__cam {
  position: absolute;
  top: 1%;
  left: 50%;
  width: 0.25rem;
  height: 0.25rem;
  border-radius: 50%;
  background: var(--brand-black);
  box-shadow: 0 0 0 1px rgba(249, 249, 249, 0.24);
  transform: translateX(-50%);
}

.laptop__screen {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  padding: 4%;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--brand-black);
}

.dev-bar {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex: none;
}

.dev-dot {
  width: 0.3125rem;
  height: 0.3125rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.26);
}

.dev-dot--accent {
  background: var(--brand-orange);
}

.dev-tab {
  width: 22%;
  height: 0.3125rem;
  margin-left: auto;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.16);
}

.dev-code {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  min-height: 0;
  padding-top: 1%;
}

.dev-line {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  height: 0.375rem;
  transform-origin: 0 50%;
}

.dev-line--indent {
  padding-left: 9%;
}

.dev-seg {
  flex: 0 0 auto;
  height: 100%;
  border-radius: 999px;
}

.dev-seg--orange {
  background: var(--brand-orange);
}

.dev-seg--white {
  background: rgba(249, 249, 249, 0.82);
}

.dev-seg--gray {
  background: rgba(100, 100, 100, 0.95);
}

.dev-seg--yellow {
  background: var(--brand-yellow);
}

.laptop__cursor {
  position: absolute;
  left: 4%;
  bottom: 20%;
  width: 0.375rem;
  height: 0.5625rem;
  border-radius: 1px;
  background: var(--brand-orange);
}

.dev-status {
  flex: none;
  height: 0.1875rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.16);
}

.dev-status-fill {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: var(--brand-orange);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

.laptop__glow {
  position: absolute;
  left: 8%;
  right: 8%;
  bottom: -6%;
  z-index: 0;
  height: 22%;
  border-radius: var(--radius-md);
  background: var(--brand-orange);
  filter: blur(26px);
  opacity: 0.35;
  pointer-events: none;
}

.laptop__hinge {
  flex: none;
  width: 78%;
  height: 0.1875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.26);
}

.laptop__deck {
  position: relative;
  flex: none;
  width: 108%;
  aspect-ratio: 6 / 1;
  margin-top: -0.125rem;
  border: 1px solid rgba(249, 249, 249, 0.16);
  border-top: 0;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  background: var(--brand-black);
  box-shadow: 0 26px 34px -24px rgba(0, 0, 0, 0.95);
  transform-origin: 50% 0;
}

.laptop__deck::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 18%;
  height: 0.25rem;
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  background: rgba(249, 249, 249, 0.1);
  transform: translateX(-50%);
}

.laptop__keys {
  position: absolute;
  top: 20%;
  left: 6%;
  right: 6%;
  height: 34%;
  border-radius: var(--radius-sm);
  background-image:
    repeating-linear-gradient(90deg, rgba(249, 249, 249, 0.18) 0 0.5rem, transparent 0.5rem 0.8rem),
    repeating-linear-gradient(0deg, rgba(249, 249, 249, 0.12) 0 0.25rem, transparent 0.25rem 0.5rem);
  opacity: 0.8;
}

.laptop__trackpad {
  position: absolute;
  bottom: 8%;
  left: 50%;
  width: 26%;
  height: 24%;
  border: 1px solid rgba(249, 249, 249, 0.26);
  border-radius: var(--radius-sm);
  transform: translateX(-50%);
}

.phone {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 96%;
  aspect-ratio: 9 / 16;
  padding: 0.375rem;
  border: 1px solid rgba(249, 249, 249, 0.28);
  border-radius: var(--radius-lg);
  background: var(--brand-black);
  box-shadow: 0 24px 40px -26px rgba(0, 0, 0, 0.95);
  opacity: calc((var(--morph) - 0.4) * 2.2);
}

.phone__screen {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  padding: 0.625rem 0.5rem;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--brand-black);
}

.phone__notch {
  position: absolute;
  top: 0.1875rem;
  left: 50%;
  z-index: 1;
  width: 30%;
  height: 0.1875rem;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.2);
  transform: translateX(-50%);
}

.phone .dev-code {
  gap: 0.375rem;
}

.phone .dev-line {
  height: 0.25rem;
}

/* ---------- Estado inicial de las animaciones ---------- */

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

.hero--motion .laptop__lid {
  transform: rotateX(-54deg);
}

.hero--motion .laptop__deck,
.hero--motion .laptop__glow,
.hero--motion .dev-line {
  opacity: 0;
}

.hero--motion .dev-status-fill {
  transform: scaleX(0);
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
  gap: 2rem;
  min-height: 8.5rem;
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
  font-size: 0.75rem;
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
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.04fr) auto;
  }
}

@media (min-width: 1200px) {
  .hero__stage {
    width: min(44rem, 100%);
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
  .hero__grid {
    min-height: 0;
    padding-block: 1rem 0;
  }

  .hero__stage {
    order: 1;
    width: 100%;
    max-width: 34rem;
    aspect-ratio: 16 / 10;
    justify-self: center;
    transform: none;
  }

  .phone {
    display: none;
  }

  .laptop {
    width: 80%;
    opacity: 1;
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
  .hero__stage {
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
      <path d="M8.9 8.6l6.2 6.8M15.1 8.6l-6.2 6.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
    <svg className="hero__cta-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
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

function ScreenLines({ lines }: { lines: readonly CodeLine[] }) {
  return (
    <div className="dev-code">
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className={line.indent ? 'dev-line dev-line--indent' : 'dev-line'}>
          {line.segments.map(([width, tone], segmentIndex) => (
            <span
              key={segmentIndex}
              className={`dev-seg dev-seg--${tone}`}
              style={{ width: `${width}%` }}
            />
          ))}
        </span>
      ))}
    </div>
  )
}

function Laptop() {
  return (
    <div className="laptop" aria-hidden="true">
      <div className="laptop__lid">
        <span className="laptop__cam" />
        <div className="laptop__screen">
          <div className="dev-bar">
            <span className="dev-dot dev-dot--accent" />
            <span className="dev-dot" />
            <span className="dev-dot" />
            <span className="dev-tab" />
          </div>

          <ScreenLines lines={SCREEN_LINES} />

          <span className="laptop__cursor" />

          <div className="dev-status">
            <span className="dev-status-fill" />
          </div>
        </div>
        <span className="laptop__glow" />
      </div>

      <span className="laptop__hinge" />
      <div className="laptop__deck">
        <span className="laptop__keys" />
        <span className="laptop__trackpad" />
      </div>
    </div>
  )
}

function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <span className="phone__notch" />
      <div className="phone__screen">
        <div className="dev-bar">
          <span className="dev-dot dev-dot--accent" />
          <span className="dev-dot" />
          <span className="dev-tab" />
        </div>

        <ScreenLines lines={PHONE_LINES} />

        <div className="dev-status">
          <span className="dev-status-fill" />
        </div>
      </div>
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

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    root.classList.add('hero--motion')

    const pick = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))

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

      /* Laptop: la tapa se abre, la base entra y el código se escribe. */
      animate(pick('.laptop__lid'), {
        rotateX: [-54, 0],
        duration: 950,
        ease: 'outQuint',
        delay: 240,
      }),
      animate(pick('.laptop__deck'), {
        opacity: [0, 1],
        translateY: [10, 0],
        scaleX: [0.9, 1],
        duration: 700,
        ease: 'outQuad',
        delay: 180,
      }),
      animate(pick('.laptop__glow'), {
        opacity: [0, 0.5],
        duration: 800,
        ease: 'outQuad',
        delay: 760,
      }),
      animate(pick('.dev-line'), {
        opacity: [0, 1],
        scaleX: [0.25, 1],
        duration: 320,
        ease: 'outQuad',
        delay: stagger(40, { start: 820 }),
      }),
      animate(pick('.dev-status-fill'), {
        scaleX: [0, 1],
        duration: 1500,
        ease: 'inOutQuad',
        delay: 1200,
      }),
      animate(pick('.laptop__cursor'), {
        opacity: [1, 0],
        duration: 540,
        ease: 'linear',
        loop: true,
        alternate: true,
      }),
    ]

    /*
     * Cada bloque marcado con .hero__reveal se revela al entrar en pantalla.
     * El retardo usa la posición entre sus hermanos para escalonar tarjetas.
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
     * Morph guiado por scroll: la laptop se reduce y se desplaza a la izquierda
     * mientras su gemela vertical aparece. Solo en escritorio.
     */
    let frame = 0
    const desktop = window.matchMedia('(min-width: 961px)')

    const applyMorph = () => {
      frame = 0

      if (!desktop.matches) {
        root.style.setProperty('--morph', '0')
        return
      }

      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.62)))
      root.style.setProperty('--morph', progress.toFixed(3))
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(applyMorph)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      revealObserver.disconnect()
      reveals.forEach((animation) => animation.revert())
      animations.forEach((animation) => animation.revert())
      root.classList.remove('hero--motion')
      root.style.removeProperty('--morph')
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
              className={position === 0 ? 'hero__index-item hero__index-item--active' : 'hero__index-item'}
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
          aria-label="Laptop con un editor de código que, al hacer scroll, se reduce a un celular y se desplaza a la izquierda"
        >
          <div className="hero__device">
            <Laptop />
            <Phone />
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

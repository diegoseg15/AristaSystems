import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const INDEX_MARKS = ['01', '02', '03', '04'] as const

const PILLARS = [
  { mark: '01', label: 'Interfaces' },
  { mark: '02', label: 'Sistemas' },
  { mark: '03', label: 'Rendimiento' },
  { mark: '04', label: 'Accesibilidad' },
] as const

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

/*
 * Estilos del componente. Se inyectan aquí porque el alcance de este cambio es
 * únicamente este archivo; el resto de la hoja vive en App.css.
 */
const COMPONENT_CSS = `
/* ---------- Laptop (divs + Anime.js) ---------- */

.hero__media--laptop {
  display: grid;
  place-items: center;
  padding: clamp(1rem, 4vw, 1.75rem);
  background: var(--brand-black);
  aspect-ratio: 4 / 5;
}

.laptop {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 19rem;
  perspective: 1000px;
}

.laptop__lid {
  position: relative;
  flex: none;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 2.4%;
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, rgba(249, 249, 249, 0.26), rgba(100, 100, 100, 0.34));
  box-shadow: 0 20px 34px -22px rgba(0, 0, 0, 0.95);
  transform: rotateX(-54deg);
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
  box-shadow: 0 0 0 1px rgba(249, 249, 249, 0.22);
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
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(249, 249, 249, 0.09), rgba(0, 0, 0, 0) 62%),
    var(--brand-black);
}

.laptop__bar {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex: none;
}

.laptop__dot {
  width: 0.3125rem;
  height: 0.3125rem;
  border-radius: 50%;
  background: rgba(249, 249, 249, 0.26);
}

.laptop__dot--accent {
  background: var(--brand-orange);
}

.laptop__tab {
  width: 22%;
  height: 0.3125rem;
  margin-left: auto;
  border-radius: 999px;
  background: rgba(249, 249, 249, 0.16);
}

.laptop__code {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  min-height: 0;
  padding-top: 1%;
}

.laptop__line {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  height: 0.375rem;
  opacity: 0;
  transform-origin: 0 50%;
}

.laptop__line--indent {
  padding-left: 9%;
}

.laptop__seg {
  flex: 0 0 auto;
  height: 100%;
  border-radius: 999px;
}

.laptop__seg--orange {
  background: var(--brand-orange);
}

.laptop__seg--white {
  background: rgba(249, 249, 249, 0.82);
}

.laptop__seg--gray {
  background: rgba(100, 100, 100, 0.95);
}

.laptop__seg--yellow {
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

.laptop__status {
  flex: none;
  height: 0.1875rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(100, 100, 100, 0.45);
}

.laptop__status-fill {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--brand-orange), var(--brand-yellow));
  transform: scaleX(0);
  transform-origin: 0 50%;
}

.laptop__glow {
  position: absolute;
  inset: 5% 5% -12%;
  z-index: 2;
  border-radius: var(--radius-md);
  background: radial-gradient(75% 110% at 50% 100%, rgba(235, 80, 2, 0.5), rgba(235, 80, 2, 0) 68%);
  mix-blend-mode: screen;
  opacity: 0;
  pointer-events: none;
}

.laptop__hinge {
  flex: none;
  width: 78%;
  height: 0.1875rem;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(249, 249, 249, 0.34), rgba(100, 100, 100, 0.5));
}

.laptop__deck {
  position: relative;
  flex: none;
  width: 108%;
  aspect-ratio: 6 / 1;
  margin-top: -0.125rem;
  opacity: 0;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  background: linear-gradient(
    180deg,
    rgba(249, 249, 249, 0.22),
    rgba(100, 100, 100, 0.3) 34%,
    rgba(0, 0, 0, 0.92) 100%
  );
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
  background: rgba(0, 0, 0, 0.85);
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
    repeating-linear-gradient(90deg, rgba(249, 249, 249, 0.2) 0 0.5rem, transparent 0.5rem 0.8rem),
    repeating-linear-gradient(0deg, rgba(249, 249, 249, 0.14) 0 0.25rem, transparent 0.25rem 0.5rem);
  opacity: 0.8;
}

.laptop__trackpad {
  position: absolute;
  bottom: 8%;
  left: 50%;
  width: 26%;
  height: 24%;
  border: 1px solid rgba(249, 249, 249, 0.28);
  border-radius: var(--radius-sm);
  transform: translateX(-50%);
}

/* ---------- Contenido inferior ---------- */

.hero__below {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: clamp(1.5rem, 4vw, 3.5rem);
  margin-top: clamp(2rem, 5vh, 3.5rem);
  padding-top: clamp(1.5rem, 3vw, 2.25rem);
  border-top: 1px solid rgba(249, 249, 249, 0.16);
}

.hero__below-index {
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2vw, 1.5rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__below-index-item {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  color: var(--brand-gray);
  opacity: 0;
}

.hero__below-index-mark {
  font-size: 1.5rem;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.hero__below-index-item--active .hero__below-index-mark {
  color: var(--brand-orange);
}

.hero__below-index-label {
  font-size: 0.6875rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero__below-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
}

.hero__below-eyebrow {
  margin: 0;
  font-size: 0.6875rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--brand-orange);
}

.hero__below-title {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: clamp(2.5rem, 7vw, 5rem);
  font-weight: 600;
  line-height: 0.92;
  letter-spacing: -0.03em;
  color: var(--brand-white);
  opacity: 0;
}

.hero__below-title-line {
  display: block;
}

.hero__below-title-line:last-child {
  padding-left: 0.14em;
}

.hero__below-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 2.5rem);
  width: 100%;
  max-width: 44rem;
}

.hero__below-column {
  opacity: 0;
}

.hero__below-column-title {
  margin: 0 0 0.5rem;
  font-size: 1.0625rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--brand-white);
}

.hero__below-column-text {
  max-width: 34ch;
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(249, 249, 249, 0.72);
}

.hero__below-socials {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
  opacity: 0;
}

/* ---------- Secciones que se revelan al hacer scroll ---------- */

.hero__sections {
  display: grid;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  margin-top: clamp(3rem, 8vh, 6rem);
  padding-top: clamp(1.5rem, 3vw, 2.25rem);
  border-top: 1px solid rgba(249, 249, 249, 0.16);
}

.hero__reveal {
  opacity: 0;
}

.hero__sections-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.hero__sections-title {
  max-width: 24ch;
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--brand-white);
}

.hero__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}

.hero__section-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  overflow: hidden;
  border: 1px solid rgba(249, 249, 249, 0.14);
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, rgba(249, 249, 249, 0.05), rgba(0, 0, 0, 0) 62%);
  transition: border-color 240ms var(--ease-out);
}

.hero__section-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  background: radial-gradient(80% 60% at 50% 0%, rgba(235, 80, 2, 0.16), rgba(235, 80, 2, 0) 70%);
  opacity: 0;
  transition: opacity 240ms var(--ease-out);
  pointer-events: none;
}

/* El brillo vive en ::after; el contenido se pinta por encima. */
.hero__section-card > * {
  position: relative;
  z-index: 1;
}

.hero__section-icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-sm);
  background: rgba(235, 80, 2, 0.12);
  color: var(--brand-orange);
}

.hero__section-title {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--brand-white);
}

.hero__section-mark {
  font-size: 0.6875rem;
  letter-spacing: 0.16em;
  color: var(--brand-gray);
  font-variant-numeric: tabular-nums;
}

.hero__section-text {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(249, 249, 249, 0.72);
}

.hero__stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
  padding-top: clamp(0.5rem, 1.5vw, 1rem);
  border-top: 1px solid rgba(249, 249, 249, 0.1);
}

.hero__stack-label {
  margin: 0;
  font-size: 0.6875rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--brand-gray);
}

.hero__stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__stack-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: rgba(249, 249, 249, 0.72);
}

.hero__stack-item::before {
  content: '';
  width: 0.3125rem;
  height: 0.3125rem;
  border-radius: 50%;
  background: var(--brand-orange);
}

@media (hover: hover) and (pointer: fine) {
  .hero__section-card:hover {
    border-color: rgba(235, 80, 2, 0.5);
  }

  .hero__section-card:hover::after {
    opacity: 1;
  }
}

@media (max-width: 960px) {
  .hero__media--laptop {
    aspect-ratio: 16 / 10;
  }

  .hero__below {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .hero__below-index {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem 1.5rem;
  }

  .hero__below-socials {
    flex-direction: row;
    margin-left: -0.75rem;
  }

  .hero__below-columns {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero__cards {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .laptop__lid {
    transform: rotateX(0deg);
  }

  .laptop__deck,
  .laptop__line,
  .laptop__glow,
  .hero__below-index-item,
  .hero__below-title,
  .hero__below-column,
  .hero__below-socials,
  .hero__reveal {
    opacity: 1;
  }

  .laptop__status-fill {
    transform: scaleX(1);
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

function LayoutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 9.5h17M9 9.5v10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3.6 20 7.8l-8 4.2-8-4.2 8-4.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M4 12.2l8 4.2 8-4.2M4 16.4l8 4.2 8-4.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function GaugeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path d="M4 17a8 8 0 1 1 16 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 17l4.2-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.3" fill="currentColor" />
    </svg>
  )
}

const STACK = ['React', 'TypeScript', 'Vite', 'Node', 'SQL', 'CI/CD'] as const

const SECTIONS = [
  {
    mark: '01',
    title: 'Interfaces',
    text: 'Flujos que se entienden sin manual: jerarquía clara, estados previstos y respuesta al primer toque.',
    icon: LayoutIcon,
  },
  {
    mark: '02',
    title: 'Sistemas',
    text: 'Tokens, componentes y contratos tipados. Una base compartida que crece con el equipo sin duplicar decisiones.',
    icon: LayersIcon,
  },
  {
    mark: '03',
    title: 'Rendimiento',
    text: 'Presupuestos de carga, consultas medidas y código que aguanta el tráfico antes de que aparezca el problema.',
    icon: GaugeIcon,
  },
] as const

function Laptop() {
  return (
    <div className="laptop" role="img" aria-label="Laptop dibujada con CSS mostrando un editor de código">
      <div className="laptop__lid">
        <span className="laptop__cam" />
        <div className="laptop__screen">
          <div className="laptop__bar">
            <span className="laptop__dot laptop__dot--accent" />
            <span className="laptop__dot" />
            <span className="laptop__dot" />
            <span className="laptop__tab" />
          </div>

          <div className="laptop__code">
            {SCREEN_LINES.map((line, lineIndex) => (
              <span
                key={lineIndex}
                className={line.indent ? 'laptop__line laptop__line--indent' : 'laptop__line'}
              >
                {line.segments.map(([width, tone], segmentIndex) => (
                  <span
                    key={segmentIndex}
                    className={`laptop__seg laptop__seg--${tone}`}
                    style={{ width: `${width}%` }}
                  />
                ))}
              </span>
            ))}
          </div>

          <span className="laptop__cursor" />

          <div className="laptop__status">
            <span className="laptop__status-fill" />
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

    const pick = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))

    const animations = [
      animate(pick('.hero__title-line'), {
        opacity: [0, 1],
        translateY: [28, 0],
        duration: 400,
        ease: 'outQuad',
        delay: stagger(70),
      }),
      animate(pick('.hero__cta'), {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 400,
        ease: 'outQuad',
        delay: 200,
      }),
      animate(pick('.hero__media'), {
        opacity: [0, 1],
        translateX: [56, 0],
        duration: 600,
        ease: 'outQuad',
      }),
      animate(pick('.hero__detail'), {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 500,
        ease: 'outQuad',
        delay: stagger(80, { start: 320 }),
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
        opacity: [0, 1],
        duration: 800,
        ease: 'outQuad',
        delay: 760,
      }),
      animate(pick('.laptop__line'), {
        opacity: [0, 1],
        scaleX: [0.25, 1],
        duration: 320,
        ease: 'outQuad',
        delay: stagger(55, { start: 860 }),
      }),
      animate(pick('.laptop__status-fill'), {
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

      /* Contenido inferior. */
      animate(pick('.hero__below-index-item'), {
        opacity: [0, 1],
        translateX: [-12, 0],
        duration: 400,
        ease: 'outQuad',
        delay: stagger(70, { start: 380 }),
      }),
      animate(pick('.hero__below-title'), {
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 600,
        ease: 'outQuad',
        delay: 420,
      }),
      animate(pick('.hero__below-column'), {
        opacity: [0, 1],
        translateY: [16, 0],
        duration: 500,
        ease: 'outQuad',
        delay: stagger(90, { start: 480 }),
      }),
      animate(pick('.hero__below-socials'), {
        opacity: [0, 1],
        translateX: [12, 0],
        duration: 400,
        ease: 'outQuad',
        delay: 560,
      }),
    ]

    /*
     * Las secciones de scroll se revelan cuando entran en el viewport. Se
     * desobservan tras animarse para que el reveal ocurra una sola vez.
     */
    const revealOrder = new Map<HTMLElement, number>()
    pick('.hero__reveal').forEach((target, index) => revealOrder.set(target, index))

    const reveals: ReturnType<typeof animate>[] = []
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const target = entry.target as HTMLElement
          revealObserver.unobserve(target)
          reveals.push(
            animate(target, {
              opacity: [0, 1],
              translateY: [24, 0],
              duration: 520,
              ease: 'outQuad',
              delay: (revealOrder.get(target) ?? 0) * 80,
            }),
          )
        })
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' },
    )

    revealOrder.forEach((_index, target) => revealObserver.observe(target))

    return () => {
      revealObserver.disconnect()
      reveals.forEach((animation) => animation.revert())
      animations.forEach((animation) => animation.revert())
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
            <span className="hero__title-line">ARISTA</span>
            <span className="hero__title-line">DARK</span>
          </h1>

          <p className="hero__lead">
            Ingeniería de producto sobre negro absoluto: interfaces que se leen en un vistazo y
            sistemas que no se rompen.
          </p>

          <button type="button" className="hero__cta">
            DISCOVER
            <ArrowIcon />
          </button>
        </div>

        <figure className="hero__media hero__media--laptop">
          <Laptop />
        </figure>

        <SocialRail className="hero__socials" />
      </div>

      <div className="hero__details">
        <article className="hero__detail">
          <h2 className="hero__detail-title">Light Style</h2>
          <p className="hero__detail-text">
            Interfaces claras, jerarquía visible y cero ruido: cada elemento justifica su lugar en
            la pantalla.
          </p>
        </article>

        <article className="hero__detail">
          <h2 className="hero__detail-title">Minimalist</h2>
          <p className="hero__detail-text">
            Sistemas mínimos, precisos y medibles. Menos piezas para mantener, menos formas de
            fallar.
          </p>
        </article>
      </div>

      <section className="hero__below" aria-label="Arista Dark">
        <ol className="hero__below-index">
          {PILLARS.map(({ mark, label }, position) => (
            <li
              key={mark}
              className={
                position === 0
                  ? 'hero__below-index-item hero__below-index-item--active'
                  : 'hero__below-index-item'
              }
            >
              <span className="hero__below-index-mark">{mark}</span>
              <span className="hero__below-index-label">{label}</span>
            </li>
          ))}
        </ol>

        <div className="hero__below-body">
          <p className="hero__below-eyebrow">AristaSystems — Estudio de producto</p>

          <h2 className="hero__below-title">
            <span className="hero__below-title-line">ARISTA</span>
            <span className="hero__below-title-line">DARK</span>
          </h2>

          <div className="hero__below-columns">
            <article className="hero__below-column">
              <h3 className="hero__below-column-title">Producto</h3>
              <p className="hero__below-column-text">
                Del brief al deploy: definimos el alcance, dibujamos el flujo y lo llevamos a
                producción sin capas de más ni decisiones sin dueño.
              </p>
            </article>

            <article className="hero__below-column">
              <h3 className="hero__below-column-title">Sistemas</h3>
              <p className="hero__below-column-text">
                Tokens, componentes y contratos tipados. Una base que escala con el equipo y no
                contra él, con cada patrón documentado en el código.
              </p>
            </article>
          </div>

          <button type="button" className="hero__cta">
            DISCOVER
            <ArrowIcon />
          </button>
        </div>

        <SocialRail className="hero__below-socials" />
      </section>

      <section className="hero__sections" aria-label="Método de trabajo">
        <div className="hero__sections-head hero__reveal">
          <p className="hero__below-eyebrow">AristaSystems — Método</p>
          <h2 className="hero__sections-title">Menos superficie. Más producto.</h2>
        </div>

        <div className="hero__cards">
          {SECTIONS.map(({ mark, title, text, icon: Icon }) => (
            <article key={mark} className="hero__section-card hero__reveal">
              <span className="hero__section-icon">
                <Icon />
              </span>
              <h3 className="hero__section-title">
                {title}
                <span className="hero__section-mark">{mark}</span>
              </h3>
              <p className="hero__section-text">{text}</p>
            </article>
          ))}
        </div>

        <div className="hero__stack hero__reveal">
          <p className="hero__stack-label">Stack</p>
          <ul className="hero__stack-list">
            {STACK.map((item) => (
              <li key={item} className="hero__stack-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default HeroBrand

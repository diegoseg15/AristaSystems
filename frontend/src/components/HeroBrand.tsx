import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80'

const INDEX_MARKS = ['01', '02', '03', '04'] as const

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', icon: XIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: InstagramIcon },
] as const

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

function LaptopFallback() {
  return (
    <svg className="hero__laptop" viewBox="0 0 320 240" role="img" aria-label="Laptop con un editor de código abierto">
      <rect x="48" y="26" width="224" height="150" rx="8" fill="none" stroke="#F9F9F9" strokeWidth="2" />
      <path d="M20 196h280l-16-20H36z" fill="none" stroke="#F9F9F9" strokeWidth="2" strokeLinejoin="round" />
      <rect x="66" y="46" width="58" height="6" rx="3" fill="#EB5002" />
      <rect x="66" y="66" width="120" height="6" rx="3" fill="#646464" />
      <rect x="66" y="84" width="96" height="6" rx="3" fill="#646464" />
      <rect x="66" y="102" width="140" height="6" rx="3" fill="#646464" />
      <rect x="66" y="120" width="72" height="6" rx="3" fill="#F9F9F9" />
      <rect x="132" y="198" width="56" height="4" rx="2" fill="#646464" />
    </svg>
  )
}

function HeroBrand() {
  const rootRef = useRef<HTMLElement>(null)
  const [imageFailed, setImageFailed] = useState(false)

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
    ]

    return () => {
      animations.forEach((animation) => animation.revert())
    }
  }, [])

  return (
    <main className="hero" ref={rootRef}>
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
            <svg className="hero__cta-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <figure className="hero__media">
          {imageFailed ? (
            <LaptopFallback />
          ) : (
            <img
              src={HERO_IMAGE}
              alt="Laptop con un editor de código abierto"
              width="1200"
              height="800"
              loading="eager"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </figure>

        <ul className="hero__socials">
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
    </main>
  )
}

export default HeroBrand

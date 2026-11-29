import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import emailjs from '@emailjs/browser'
import giftOfTimeImage from './assets/gift-of-time.jpg'
import portraitImage from './assets/honore-portrait.jpg'
import romeoJulietImage from './assets/romeo-juliet.jpg'
import stagePortraitImage from './assets/stage-portrait.jpg'
import ensembleImage from './assets/ubumuntu-ensemble.jpg'
import honoreMovementImage from './assets/honore-movement.jpg'
import untoldStoryImage from './assets/untold-story.jpg'
import ThreeScrollHero from './components/ThreeScrollHero'

type PageMeta = {
  title: string
  description: string
}

const metaByPath: Record<string, PageMeta> = {
  '/': {
    title: 'Honore Hartel — Dance Artist, Choreographer, Teacher & Actor',
    description:
      'Honore Hartel is a Kigali-based dance artist, choreographer, teacher, actor, and creator of the KIMO movement language.',
  },
  '/portfolio/': {
    title: 'Performance — Honore Hartel',
    description:
      'Selected international and Rwandan performance work by Honore Hartel, including Romeo / Juliet — Paradise and Gift of Time.',
  },
  '/portfolio/performance/': {
    title: 'Performance — Honore Hartel',
    description:
      'Selected international and Rwandan performance work by Honore Hartel, including Romeo / Juliet — Paradise and Gift of Time.',
  },
  '/portfolio/choreography/': {
    title: 'Choreography — Honore Hartel',
    description:
      'Selected choreography works by Honore Hartel, rooted in Rwandan movement and made for the stage and screen.',
  },
  '/portfolio/film-screen/': {
    title: 'Film & Screen — Honore Hartel',
    description:
      'Film, acting, and movement-for-camera work by Honore Hartel, including the short film Untold Story.',
  },
  '/classes/': {
    title: 'Classes at Home of Dance — Honore Hartel',
    description:
      'Book Afro Fusion, children’s dance, and guest workshops with Honore Hartel and Home of Dance in Kigali.',
  },
  '/contact/': {
    title: 'Contact — Honore Hartel',
    description:
      'Let’s work together. Send Honore Hartel a message about a project, class, performance, or collaboration.',
  },
  '/press/': {
    title: 'Press — Honore Hartel',
    description:
      'Press features and media coverage of Rwandan dance artist Honore Hartel.',
  },
}

function normalizePath(path: string) {
  const clean = path.split('?')[0].split('#')[0]
  if (!clean || clean === '/') return '/'
  return `/${clean.replace(/^\/+|\/+$/g, '')}/`
}

function getPageMeta(path: string): PageMeta {
  const normalized = normalizePath(path)
  return (
    metaByPath[normalized] ?? {
      title: 'Page not found — Honore Hartel',
      description: 'Return to the official website of Honore Hartel.',
    }
  )
}

const portfolioLinks = [
  { label: 'Performance', href: '/portfolio/performance/' },
  { label: 'Choreography', href: '/portfolio/choreography/' },
  { label: 'Film & Screen', href: '/portfolio/film-screen/' },
]

const performanceWorks = [
  {
    title: 'Romeo / Juliet — Paradise',
    year: '2026',
    place: 'Germany',
    role: 'Lead performer · Romeo',
    description:
      'A German–Rwandan contemporary reimagining of Shakespeare, performed across Görlitz, Cottbus, and Bautzen.',
    image: romeoJulietImage,
    width: 1800,
    height: 1200,
    alt: 'Honore Hartel performing in Romeo / Juliet — Paradise under a stage spotlight',
    href: 'https://youtu.be/loTygOn0Xbs?si=wyqDkoZjcLgZ0Yr2',
  },
  {
    title: 'Gift of Time',
    year: '2024',
    place: 'Kigali, Rwanda',
    role: 'Performer · Choreography transmission',
    description:
      'A 100-dancer commemorative work for Kwibuka30, tracing Rwanda’s journey through loss, resilience, and transformation.',
    image: giftOfTimeImage,
    width: 1800,
    height: 1200,
    alt: 'A large dance ensemble performing Gift of Time on stage',
    href: 'https://www.youtube.com/watch?v=0_AMzkaXCs0',
  },
  {
    title: 'Rhymes of Remembrance',
    year: '2025',
    place: 'Kigali, Rwanda',
    role: 'Performer',
    description:
      'Poetry, testimony, and sound translated into movement for Kwibuka31.',
    image: stagePortraitImage,
    width: 1800,
    height: 1199,
    alt: 'Honore Hartel and fellow performers together on stage',
    href: 'https://www.youtube.com/watch?v=zObtKvHdBLU',
  },
  {
    title: 'The We in Me',
    year: '2025',
    place: 'Ubumuntu Arts Festival',
    role: 'Performer',
    description:
      'An ensemble performance presented at Ubumuntu Arts Festival in Kigali.',
    image: ensembleImage,
    width: 1800,
    height: 1200,
    alt: 'A contemporary dance ensemble performing in warm stage light',
  },
]

const choreographyWorks = [
  {
    title: 'KIMO Dance Style',
    year: '2025',
    place: 'Kigali, Rwanda',
    role: 'Choreography · Movement language',
    description:
      'A movement practice where Rwandan tradition meets modern dance styles, created to carry culture into a contemporary, global language.',
    videoId: '2_JvU2gDASI',
    image: stagePortraitImage,
    tone: 'ochre',
  },
  {
    title: 'TheNextGENA',
    year: '2025',
    place: 'Rwanda',
    role: 'Choreography · Creative direction',
    description:
      'A national dance development initiative creating space for young dancers to learn, connect, create, perform, and grow.',
    videoId: 'gOngYdInVNI',
    image: ensembleImage,
    tone: 'green',
  },
]

const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? ''
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? ''
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? ''

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 9 5 5 5-5" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}

function SiteHeader({ currentPath }: { currentPath: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [portfolioOpen, setPortfolioOpen] = useState(false)
  const isPortfolio = currentPath.startsWith('/portfolio/')

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setPortfolioOpen(false)
      }
    }

    document.body.classList.toggle('menu-is-open', menuOpen)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('menu-is-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    setPortfolioOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Honore Hartel — home">
          Honore Hartel
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="/#about">About</a>
          <div
            className={`nav-portfolio${portfolioOpen ? ' is-open' : ''}`}
            onMouseLeave={() => setPortfolioOpen(false)}
          >
            <span className="nav-portfolio-trigger">
              <a
                href="/portfolio/performance/"
                aria-current={isPortfolio ? 'page' : undefined}
                onFocus={() => setPortfolioOpen(true)}
              >
                Portfolio
              </a>
              <button
                type="button"
                aria-label="Open portfolio menu"
                aria-expanded={portfolioOpen}
                onClick={() => setPortfolioOpen((open) => !open)}
              >
                <ChevronDown />
              </button>
            </span>
            <div className="portfolio-dropdown">
              {portfolioLinks.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
          <a
            href="/classes/"
            aria-current={currentPath === '/classes/' ? 'page' : undefined}
          >
            Classes
          </a>
          <a
            href="/press/"
            aria-current={currentPath === '/press/' ? 'page' : undefined}
          >
            Press
          </a>
          <a
            href="/contact/"
            aria-current={currentPath === '/contact/' ? 'page' : undefined}
          >
            Contact
          </a>
        </nav>

        <a className="header-cta" href="/contact/">
          Get in touch
          <ArrowUpRight />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      <nav
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
      >
        <a href="/#about" onClick={closeMenu}>
          About
        </a>
        <details open={portfolioOpen}>
          <summary onClick={() => setPortfolioOpen((open) => !open)}>
            Portfolio
            <ChevronDown />
          </summary>
          <div>
            {portfolioLinks.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>
        </details>
        <a href="/classes/" onClick={closeMenu}>
          Classes
        </a>
        <a href="/press/" onClick={closeMenu}>
          Press
        </a>
        <a href="/contact/" onClick={closeMenu}>
          Contact
        </a>
        <a className="mobile-contact" href="/contact/" onClick={closeMenu}>
          Get in touch
          <ArrowUpRight />
        </a>
      </nav>
    </header>
  )
}

function SiteFooter() {
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!emailJsPublicKey || !emailJsServiceId || !emailJsTemplateId) {
      setNewsletterStatus('error')
      return
    }

    setNewsletterStatus('submitting')
    try {
      await emailjs.sendForm(emailJsServiceId, emailJsTemplateId, form, {
        publicKey: emailJsPublicKey,
        blockHeadless: true,
        limitRate: { id: 'honore-newsletter', throttle: 10_000 },
      })
      form.reset()
      setNewsletterStatus('success')
    } catch (error) {
      if (import.meta.env.DEV) console.error('Newsletter signup failed.', error)
      setNewsletterStatus('error')
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <h2>Interested in working with Honore?</h2>
        <a className="footer-cta-button" href="/contact/">
          Start here
        </a>
      </div>
      <nav className="footer-links" aria-label="Social and project links">
        <a
          href="https://www.youtube.com/@honore_hartel"
          target="_blank"
          rel="noreferrer"
        >
          YouTube
        </a>
        <a
          href="https://www.instagram.com/honore_hartel/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>
        <a
          href="https://www.facebook.com/share/16T2CtvCwf/?mibextid=wwXIfr"
          target="_blank"
          rel="noreferrer"
        >
          Facebook
        </a>
        <a
          href="https://www.instagram.com/home.ofdance?igsh=MTNvazk1OW4yNmJoMg=="
          target="_blank"
          rel="noreferrer"
        >
          Home of Dance
        </a>
      </nav>
      <div className="newsletter">
        <SectionLabel>Stay in the loop</SectionLabel>
        <p>Occasional news about Honore’s work, classes, and new projects.</p>
        <form onSubmit={handleNewsletterSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" name="email" type="email" placeholder="Your email address" required />
          <input type="hidden" name="form_type" value="Newsletter signup" />
          <button type="submit" disabled={newsletterStatus === 'submitting'}>
            {newsletterStatus === 'submitting' ? 'Joining…' : 'Subscribe'}
          </button>
        </form>
        <small>By subscribing, you agree to receive occasional emails from Honore Hartel.</small>
        {newsletterStatus === 'success' && <p role="status">You’re on the list. Thank you.</p>}
        {newsletterStatus === 'error' && <p role="status">Signup is temporarily unavailable. Please try again later.</p>}
      </div>
      <p className="footer-copyright">
        © {new Date().getFullYear()} Honore Hartel. All rights reserved.
      </p>
    </footer>
  )
}

function PageShell({
  currentPath,
  children,
}: {
  currentPath: string
  children: ReactNode
}) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader currentPath={currentPath} />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label">{children}</p>
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="11" />
      <path d="M16 9.5v7l4.5 2.5" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="11" />
      <path d="M5 16h22M16 5c3.3 3.1 5 6.8 5 11s-1.7 7.9-5 11c-3.3-3.1-5-6.8-5-11s1.7-7.9 5-11Z" />
    </svg>
  )
}

function StudentsIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="11" r="4" />
      <circle cx="7.5" cy="14" r="3" />
      <circle cx="24.5" cy="14" r="3" />
      <path d="M9.5 25v-2.2c0-3.7 2.9-6.8 6.5-6.8s6.5 3.1 6.5 6.8V25M3.5 24v-1.4c0-2.8 1.8-5.2 4.5-5.6M28.5 24v-1.4c0-2.8-1.8-5.2-4.5-5.6" />
    </svg>
  )
}

function Stat({
  value,
  suffix,
  label,
  icon,
}: {
  value: number
  suffix?: string
  label: string
  icon: ReactNode
}) {
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const start = performance.now()
        const duration = 1100
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplay(Math.round(value * eased))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        setDisplay(0)
        frame = requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <div className="stat" ref={ref}>
      <span className="stat-icon">{icon}</span>
      <strong>
        {display}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <ThreeScrollHero />

      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-copy">
              <h2 id="about-title">Meet Honore</h2>
              {/* <p className="letter-greeting">Dear friend,</p> */}
              <p>
                Honore Manzi Murengezi, known as Honore Hartel, is an international dance artist, choreographer, teacher, and 
                actor based in Kigali, Rwanda. His work moves across performance, choreography, film,
                 and dance education, from theatre productions in Kigali to stages in Germany, 
                 the UAE, and Sri Lanka.
              </p>
              <p>
                He is the founder of Home of Dance and the creator of KIMO, a movement language 
                rooted in Rwandan tradition and open to the contemporary world. His work has been 
                featured internationally, including by Deutsche Welle, for the way it carries Rwandan 
                culture into a modern, global language of movement.
              </p>
              <p>
               Across everything he does, his focus stays the same: using movement to carry culture, tell stories, and connect people.
              </p>
              {/* <p className="letter-signature">With warmth,<br />Honore</p> */}
              <a className="text-link" href="/portfolio/performance/">
                View portfolio <ArrowRight />
              </a>
            </div>
            <figure className="about-portrait">
              <img
                src={portraitImage}
                alt="Portrait of Honore Hartel in Kigali"
                // width="1440"
                // height="1800"
                loading="lazy"
              />
              <figcaption>Kigali, Rwanda · Working worldwide</figcaption>
            </figure>
          </div>
          <div className="stats-grid" aria-label="Career highlights">
            <Stat value={4} suffix="+" label="Years of experience" icon={<ClockIcon />} />
            <Stat value={4} label="Countries" icon={<GlobeIcon />} />
            <Stat value={1000} suffix="+" label="Students taught" icon={<StudentsIcon />} />
            <Stat value={100} suffix="+" label="Classes & Workshops" icon={<ClockIcon />} />
          </div>
        </div>
      </section>

      <section className="kimo section" id="kimo" aria-labelledby="kimo-title">
        <div className="section-inner">
          <div className="kimo-heading">
            <h2 id="kimo-title">KIMO Dance Style</h2>
            <p>Where Rwandan tradition meets modern dance styles</p>
          </div>
          <div className="kimo-copy">
            <div className="video-embed kimo-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/2_JvU2gDASI"
                title="KIMO Dance Style by Honore Hartel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div>
              <p className="pb-10 !leading-8">
                KIMO is a dynamic dance style born from the fusion of Rwandan
                traditional dance and modern influences — a vibrant form that
                celebrates Rwanda's rich cultural heritage while embracing
                contemporary creativity.
              </p>
              <p className="pt-5 !leading-8">
                Inspired by the depth of Kinyarwanda, KIMO seamlessly blends
                traditional movement with modern elements, offering a captivating
                experience that showcases the beauty and diversity of Rwandan
                dance on a global stage. Through KIMO, I aim to bridge tradition
                and modernity, sharing the cultural significance of Rwandan dance
                with audiences worldwide.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  )
}

function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <header className="page-intro">
      <div className="section-inner">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1>{title}</h1>
        {children && <div className="page-intro-copy">{children}</div>}
      </div>
    </header>
  )
}

function PortfolioSubnav({ currentHref }: { currentHref: string }) {
  return (
    <nav className="portfolio-subnav" aria-label="Portfolio sections">
      <div className="section-inner">
        <div>
          {portfolioLinks.map((item) => (
            <a className={item.href === currentHref ? 'is-current' : ''} href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

const categoryIntros = {
  performance: {
    title: 'Performance',
    description:
      'On stage, Honore moves across contemporary, traditional Rwandan, and street forms, often within a single piece. From festival stages to live productions, performance is where the inheritance he carries meets an audience, in the body and in the moment.',
  },
  choreography: {
    title: 'Choreography',
    description:
      'As a choreographer, Honore builds movement that carries meaning as much as shape. His work spans music videos, commissioned pieces, and his own creations, drawing traditional Rwandan movement into a contemporary language. Each piece begins from a question, and the choreography is how he answers it.',
  },
  film: {
    title: 'Film & Screen',
    description:
      'On screen, Honore works as both a dancer and an actor. His film and screen work ranges from dance films and music videos to roles in film and television, where movement becomes another way of telling a story. This is choreography made for the frame, and presence made for the lens.',
  },
}

function PortfolioCategoryIntro({ category }: { category: keyof typeof categoryIntros }) {
  const intro = categoryIntros[category]
  return (
    <header className="portfolio-category-intro section-inner">
      <SectionLabel>Portfolio</SectionLabel>
      <h1>{intro.title}</h1>
      <p>{intro.description}</p>
    </header>
  )
}

type ProjectBlockProps = {
  title: string
  year: string
  place: string
  role: string
  description: string
  image: string
  alt: string
  tone: string
  videoId?: string
  href?: string
}

function ProjectBlock({
  title,
  year,
  place,
  role,
  description,
  image,
  alt,
  tone,
  videoId,
  href,
}: ProjectBlockProps) {
  return (
    <article className={`portfolio-project portfolio-project--${tone}`}>
      <div className="section-inner portfolio-project-grid">
        <div className="portfolio-project-copy">
          <div className="work-meta"><span>{year}</span><span>{place}</span></div>
          <h2 className="!ml-[-20px]">{title}</h2>
          <p className="work-role">{role}</p>
          <p>{description}</p>
          {href && (
            <a className="text-link" href={href} target="_blank" rel="noreferrer">
              Watch the work <ArrowUpRight />
            </a>
          )}
        </div>
        <figure className="portfolio-project-media">
          {videoId ? (
            <div className="video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                title={`${title} — Honore Hartel`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <img src={image} alt={alt} loading="lazy" />
          )}
          <figcaption>{title} · {year}</figcaption>
        </figure>
      </div>
    </article>
  )
}

function PerformancePage() {
  return (
    <>
      <PortfolioSubnav currentHref="/portfolio/performance/" />
      <PortfolioCategoryIntro category="performance" />
      <div className="portfolio-projects">
        {performanceWorks.slice(0, 3).map((work, index) => (
          <ProjectBlock
            key={work.title}
            title={work.title}
            year={work.year}
            place={work.place}
            role={work.role}
            description={work.description}
            image={work.image}
            alt={work.alt}
            tone={['ink', 'rust', 'blue'][index]}
            href={work.href}
          />
        ))}
      </div>
      <PortfolioDownload />
    </>
  )
}

function ChoreographyPage() {
  return (
    <>
      <PortfolioSubnav currentHref="/portfolio/choreography/" />
      <PortfolioCategoryIntro category="choreography" />
      <div className="portfolio-projects">
        {choreographyWorks.map((work) => (
          <ProjectBlock
            key={work.title}
            title={work.title}
            year={work.year}
            place={work.place}
            role={work.role}
            description={work.description}
            image={work.image}
            alt={`${work.title} by Honore Hartel`}
            tone={work.tone}
            videoId={work.videoId}
          />
        ))}
      </div>
      <PortfolioDownload />
    </>
  )
}

function PortfolioDownload() {
  return (
    <div className="portfolio-download section-inner">
      <div>
        <SectionLabel>Portfolio PDF</SectionLabel>
        <h2>Take the full history with you.</h2>
      </div>
      <a className="button button--line" href="https://storage.googleapis.com/honoremanzimurengezi/HMM_Portfolio%20(1).pdf" target="_blank" rel="noreferrer">
        Download full portfolio <ArrowUpRight />
      </a>
    </div>
  )
}

function FilmScreenPage() {
  const films = [
    {
      title: 'Untold Story',
      year: '2025',
      place: 'Rwanda',
      role: 'Actor · Dancer · Creative',
      description:
        'An intimate short film about the silent battles dancers carry beyond the glow of the stage, created with Kiseki Films.',
      videoId: 'Wo2TUVKasP0',
      image: untoldStoryImage,
      tone: 'rose',
    },
    {
      title: 'Where Am I Going?',
      year: '2026',
      place: 'Rwanda',
      role: 'Short film',
      description:
        'A movement-led short film from Honore Hartel, created for the screen.',
      videoId: 'xEiYcVraQ6o',
      image: honoreMovementImage,
      tone: 'night',
    },
  ]

  return (
    <>
      <PortfolioSubnav currentHref="/portfolio/film-screen/" />
      <PortfolioCategoryIntro category="film" />
      <div className="portfolio-projects">
        {films.map((film) => (
          <ProjectBlock
            key={film.videoId}
            title={film.title}
            year={film.year}
            place={film.place}
            role={film.role}
            description={film.description}
            image={film.image}
            alt={`${film.title} — short film by Honore Hartel`}
            tone={film.tone}
            videoId={film.videoId}
            href={`https://www.youtube.com/watch?v=${film.videoId}`}
          />
        ))}
      </div>
      <PortfolioDownload />
    </>
  )
}

function ContactForm({
  defaultService = '',
  compact = false,
}: {
  defaultService?: string
  compact?: boolean
}) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!emailJsPublicKey || !emailJsServiceId || !emailJsTemplateId) {
      setStatus('error')
      setStatusMessage(
        'Email delivery is being connected. Please use the email or phone details shown here for now.',
      )
      return
    }

    const honeypot = new FormData(form).get('_gotcha')
    if (typeof honeypot === 'string' && honeypot.trim()) {
      form.reset()
      setStatus('success')
      setStatusMessage('Thank you. Your message has been received.')
      return
    }

    setStatus('submitting')
    setStatusMessage('Sending your message…')

    try {
      await emailjs.sendForm(emailJsServiceId, emailJsTemplateId, form, {
        publicKey: emailJsPublicKey,
        blockHeadless: true,
        limitRate: {
          id: compact ? 'honore-class-booking' : 'honore-contact',
          throttle: 10_000,
        },
      })
      form.reset()
      setStatus('success')
      setStatusMessage('Thank you. Your message has been sent to Honore.')
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('EmailJS submission failed.', error)
      }
      setStatus('error')
      setStatusMessage('Your message could not be sent. Please try again in a moment.')
    }
  }

  return (
    <form
      className={`contact-form${compact ? ' contact-form--compact' : ''}`}
      id={compact ? 'class-booking-form' : 'contact-form'}
      onSubmit={handleSubmit}
      aria-busy={status === 'submitting'}
    >
      <input
        type="hidden"
        name="subject"
        value={
          compact
            ? 'New class booking request — Honore Hartel'
            : 'New website enquiry — Honore Hartel'
        }
      />
      <input
        type="hidden"
        name="form_type"
        value={compact ? 'Class booking' : 'General enquiry'}
      />
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-row">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Enquiry
          <select name="service" defaultValue={defaultService} required>
            <option value="" disabled>Choose one</option>
            <option>Performance</option>
            <option>Choreography</option>
            <option>Class booking</option>
            <option>Workshop</option>
            <option>Film / acting</option>
            <option>Creative collaboration</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" type="date" />
        </label>
      </div>
      <label>
        City / venue
        <input name="location" type="text" />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={compact ? 4 : 6}
          placeholder={
            compact
              ? 'Class, age or level, and anything we should know.'
              : 'Tell Honore about the project, timing, audience, or idea.'
          }
          required
        />
      </label>
      <button className="form-submit" type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : compact ? 'Request a class' : 'Send message'}
        {status !== 'submitting' && <ArrowRight />}
      </button>
      <p className={`form-status form-status--${status}`} role="status" aria-live="polite">
        {statusMessage || 'Your details are used only to reply to this enquiry.'}
      </p>
    </form>
  )
}

function ClassesPage() {
  return (
    <>
      <PageIntro eyebrow="Classes" title="Home of Dance" />
      <section className="classes-overview section" aria-labelledby="home-of-dance-story">
        <div className="section-inner classes-story-grid">
          <div className="classes-copy">
            <h2 id="home-of-dance-story">Movement, learning, and connection in Kigali.</h2>
            <p>
              Home of Dance is a Kigali-based dance platform founded in 2024, after two years of teaching classes and workshops. 
              It has grown into a home for movement in Rwanda, welcoming more than 
              300 students of all ages and levels, from children to adults, 
              and has hosted 7 teachers of different styles. Without a permanent 
              space of its own, Home of Dance runs weekly open-level classes and 
              pop-up workshops across the city, and since 2025 has partnered with 
              Institut Français Rwanda to host regular classes.

            </p>
            <p>
              In 2026, in collaboration with African Mirror, Home of Dance 
              initiated TheNextGENA, a national program to discover and develop 
              the next generation of Rwandan dancers.  It travels across the 
              country to reach dancers where they are, having already worked 
              in three of Rwanda's five provinces and trained more than 150 
              dancers. Rather than teaching from scratch, TheNextGENA helps 
              young dancers shape their own creative voice from what they already 
              carry, and connects them to stages, crews, and real opportunities. 
              The long-term vision is to establish TheNextGENA as an annual 
              flagship event for African dance, a platform where emerging talent
               is seen, developed, and given a future.
            </p>
          </div>
          <div className="classes-video-block">
            <div className="home-of-dance-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/gOngYdInVNI"
                title="Home of Dance"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <a
              className="media-external-link"
              href="https://www.youtube.com/watch?v=gOngYdInVNI"
              target="_blank"
              rel="noreferrer"
            >
              Home of Dance · Watch on YouTube <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section className="booking-paths section" aria-labelledby="booking-paths-title">
        <div className="section-inner">
          <SectionLabel>Booking</SectionLabel>
          <h2 id="booking-paths-title">Book your spot</h2>
          <div className="booking-path-grid">
            <article>
              <span>01</span>
              <h3>Weekly classes</h3>
              <p>Join the regular Afro Fusion and kids' Afro Hip Hop classes.</p>
              <a
                className="button button--dark"
                href="https://homeofdance.sinc.events/"
                target="_blank"
                rel="noreferrer"
              >
                Book via Sinc <ArrowUpRight />
              </a>
            </article>
            <article>
              <span>02</span>
              <h3>Private classes &amp; events</h3>
              <p>Request a private session, a group class, or dance for your event.</p>
              <a className="button button--line" href="#class-booking-form">
                Request here <ArrowRight />
              </a>
            </article>
          </div>
        </div>
      </section>
      <section className="nextgena section" aria-labelledby="nextgena-title">
        <div className="section-inner nextgena-grid">
          <div>
            <SectionLabel>TheNextGENA</SectionLabel>
            <h2 id="nextgena-title">Growing Rwanda’s next generation of dancers.</h2>
          </div>
          <div>
            <p>
              TheNextGENA is a national dance development initiative created by Home of
              Dance × African Mirror, dedicated to nurturing the next generation of dancers
              and strengthening Rwanda’s dance ecosystem. Through dance education, creative
              exchange, collaboration, performance, and professional opportunities, it
              connects dancers, teachers, choreographers, crews, communities, and creative
              institutions across Rwanda, creating spaces where people can learn, connect,
              create, perform, and grow.
            </p>
            <a className="text-link" href="https://www.youtube.com/watch?v=gOngYdInVNI" target="_blank" rel="noreferrer">
              Watch TheNextGENA <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section
        className="class-booking section"
        id="class-booking-form"
        aria-labelledby="class-booking-title"
      >
        <div className="section-inner booking-grid">
          <div>
            <SectionLabel>Private &amp; events</SectionLabel>
            <h2 id="class-booking-title">Tell us what you have in mind.</h2>
            <p>
              Share the group, occasion, location, and date. Home of Dance will
              reply with the right format for you.
            </p>
          </div>
          <ContactForm defaultService="Private class or event" compact />
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let’s work together" />
      <section className="contact-section section">
        <div className="section-inner contact-grid">
          <aside className="contact-details">
            <SectionLabel>Direct</SectionLabel>
            <a href="mailto:manzihonore1@gmail.com">
              <span>Email</span>
              manzihonore1@gmail.com
            </a>
            <a href="tel:+250788634358">
              <span>Phone</span>
              +250 788 634 358
            </a>
            <p><span>Based in</span>Kigali, Rwanda · Available worldwide</p>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

function PressPage() {
  const press = [
    {
      source: 'Deutsche Welle',
      title: 'How tradition moves forward in Rwanda',
      type: 'Video feature · 2026',
      href: 'https://www.dw.com/en/how-tradition-moves-forward-in-rwanda/video-76792121',
    },
    {
      source: 'The New Times Rwanda',
      title: 'How dance can become a money-making career',
      type: 'Profile · 2022',
      href: 'https://www.newtimes.co.rw/article/1210/lifestyle/people/local-performer-on-how-dance-can-be-a-money-making-career',
    },
  ]

  return (
    <>
      <PageIntro eyebrow="Media" title="Press">
        <p>Features, conversations, and stories about Honore’s work across dance, culture, and film.</p>
      </PageIntro>
      <section className="press section">
        <div className="section-inner press-list">
          <article className="press-feature">
            <div className="video-embed press-video">
              <iframe
                src="https://www.dw.com/en/how-tradition-moves-forward-in-rwanda/video-76792121"
                title="Deutsche Welle feature on Honore Hartel"
                allow="autoplay; fullscreen"
                loading="lazy"
              />
            </div>
            <div className="press-feature-copy">
              <span>{press[0].source}</span>
              <h2>{press[0].title}</h2>
              <p>{press[0].type}</p>
              <a className="text-link" href={press[0].href} target="_blank" rel="noreferrer">Open feature <ArrowUpRight /></a>
            </div>
          </article>
          <a href={press[1].href} target="_blank" rel="noreferrer" className="press-item press-clipping">
            <span>{press[1].source}</span>
            <h2>{press[1].title}</h2>
            <p>{press[1].type}</p>
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </>
  )
}

function NotFoundPage() {
  return (
    <section className="not-found section">
      <div className="section-inner">
        <SectionLabel>404</SectionLabel>
        <h1>Page not found</h1>
        <a className="button button--dark" href="/">Return home <ArrowRight /></a>
      </div>
    </section>
  )
}

function App() {
  const currentPath = normalizePath(window.location.pathname)
  const pageMeta = getPageMeta(currentPath)
  let page: ReactNode

  useEffect(() => {
    document.title = pageMeta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', pageMeta.description)
  }, [pageMeta.description, pageMeta.title])

  switch (currentPath) {
    case '/':
      page = <HomePage />
      break
    case '/portfolio/':
      page = <PerformancePage />
      break
    case '/portfolio/performance/':
      page = <PerformancePage />
      break
    case '/portfolio/choreography/':
      page = <ChoreographyPage />
      break
    case '/portfolio/film-screen/':
      page = <FilmScreenPage />
      break
    case '/classes/':
      page = <ClassesPage />
      break
    case '/contact/':
      page = <ContactPage />
      break
    case '/press/':
      page = <PressPage />
      break
    default:
      page = <NotFoundPage />
  }

  return <PageShell currentPath={currentPath}>{page}</PageShell>
}

export default App

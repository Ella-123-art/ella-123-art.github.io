import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

import {
  about,
  certifications,
  education,
  experience,
  nav,
  principles,
  profile,
  projects,
  skillGroups,
  story,
  type Project,
} from './data/content'

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return {
    theme,
    toggle: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  }
}

function External({ href, children }: { href: string; children: string }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  )
}

function Cta({
  href,
  children,
  external,
  download,
}: {
  href: string
  children: string
  external?: boolean
  download?: boolean
}) {
  return (
    <p className="section-cta">
      <a
        className="cta"
        href={href}
        download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {external ? <span className="sr"> (opens in a new tab)</span> : null}
      </a>
    </p>
  )
}

function useReveal<T extends Element>(ref: RefObject<T | null>) {
  const [shown, setShown] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (shown) return
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, shown])

  return shown
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useReveal(ref)
  return (
    <div ref={ref} className={`reveal${shown ? ' is-in' : ''}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

function Study({ project, index, id }: { project: Project; index: number; id: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const shown = useReveal(ref)
  return (
    <li ref={ref} id={id} className={`study reveal${shown ? ' is-in' : ''}`}>
      <p className="study-no">{String(index + 1).padStart(2, '0')}</p>
      <div>
        <p className="study-kicker">{project.area}</p>
        <h3>{project.name}</h3>
        <div className="study-layout">
          <div className="study-copy">
            <p>
              <strong>Problem. </strong>
              {project.problem}
            </p>
            <p>
              <strong>What I did. </strong>
              {project.did}
            </p>
            <p>
              <strong>Outcome. </strong>
              {project.outcome}
            </p>
          </div>
          <dl className="facts">
            <div>
              <dt>Stack</dt>
              <dd>{project.tech.join(', ')}</dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd className="study-links">
                <a className="cta" href={project.url} target="_blank" rel="noopener noreferrer">
                  View repository
                  <span className="sr"> (opens in a new tab)</span>
                </a>
                {project.liveUrl ? <External href={project.liveUrl}>Live app</External> : null}
              </dd>
            </div>
          </dl>
        </div>
        {project.steps ? (
          <ol className="process">
            {project.steps.map((step) => (
              <li key={step.label}>
                <h4>{step.label}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </li>
  )
}

function HeroMark() {
  return (
    <p className="hero-mark" aria-hidden="true">
      Em
    </p>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('reveal-on')
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-bar">
          <a href="#top" className="wordmark">
            <span className="wordmark-mark" aria-hidden="true">
              Em
            </span>
            <span className="wordmark-name">{profile.shortName}</span>
          </a>
          <nav className="nav-links desktop-nav" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-tools">
            <button
              type="button"
              className="text-button"
              aria-pressed={theme === 'dark'}
              onClick={toggle}
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <button
              type="button"
              className="text-button menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="nav-links mobile-nav wrap" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="content">
        <section className="mast wrap" id="top" aria-labelledby="intro-heading">
          <p className="dateline">
            <span>Portfolio</span>
            <span className="dateline-rule" aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
          <div className="hero-grid">
            <HeroMark />
            <h1 id="intro-heading">
              Emmanuella
              <span className="family">Martey Odetsi</span>
            </h1>
            <div className="hero-side">
              <p className="kicker">{profile.headline}</p>
              <p className="lede">{profile.intro}</p>
              <p className="actions">
                <a className="cta" href={profile.cvUrl} download>
                  Download CV
                </a>
                <External href={profile.linkedin}>LinkedIn</External>
                <External href={profile.github}>GitHub</External>
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>01</span> About
            </p>
            <Reveal>
              <h2 id="about-heading">Economics first, then the machines.</h2>
              <div className="prose">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <dl className="skills">
                {skillGroups.map((group) => (
                  <div key={group.id}>
                    <dt>{group.title}</dt>
                    <dd>{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
              <Cta href="#story">Read my story</Cta>
            </Reveal>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>02</span> Story
            </p>
            <Reveal>
              <h2 id="story-heading">My story</h2>
              <div className="prose">
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Cta href={profile.cvUrl} download>
                Download CV
              </Cta>
            </Reveal>
          </div>
        </section>

        <section className="section" id="practice" aria-labelledby="practice-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>03</span> Practice
            </p>
            <Reveal>
              <h2 id="practice-heading">How I work</h2>
              <ol className="principles">
                {principles.map((item, index) => (
                  <li key={item.title}>
                    <h3>
                      <span className="sr">0{index + 1}. </span>
                      {item.title}
                    </h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ol>
              <Cta href="#projects">See the projects</Cta>
            </Reveal>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>04</span> Work
            </p>
            <Reveal>
              <h2 id="experience-heading">Places and dates</h2>
              <ol className="jobs">
                {experience.map((job) => (
                  <li key={`${job.org}-${job.period}`}>
                    <div>
                      <p className="meta">{job.period}</p>
                      <p className="meta">{job.location}</p>
                    </div>
                    <div>
                      <h3>{job.role}</h3>
                      <p className="org">{job.org}</p>
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
              <Cta href={profile.linkedin} external>
                LinkedIn
              </Cta>
            </Reveal>
          </div>
        </section>

        <section className="section" id="study" aria-labelledby="study-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>05</span> Study
            </p>
            <Reveal>
              <h2 id="study-heading">Degrees</h2>
              <div className="records">
                {education.map((item) => (
                  <article className="record" key={item.credential}>
                    <p className="meta">{item.period}</p>
                    <div>
                      <h3>{item.credential}</h3>
                      <p className="meta">{item.school}</p>
                      <p>{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>

              <h2 className="subhead" id="certifications">
                Certificates
              </h2>
              <div className="records certs">
                {certifications.map((item) => (
                  <article className="record" key={item.name}>
                    <p className="meta">
                      {item.period}
                      {item.status === 'Preparing' ? ' · Preparing' : ''}
                    </p>
                    <div>
                      <h3>{item.name}</h3>
                      <p className="meta">{item.issuer}</p>
                    </div>
                  </article>
                ))}
              </div>
              <Cta href={`mailto:${profile.email}`}>Email me</Cta>
            </Reveal>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>06</span> Projects
            </p>
            <div>
              <Reveal>
                <h2 id="projects-heading">Notes from the repositories</h2>
                <p className="prose">
                  These are public repositories on <External href={profile.github}>github.com/Ella-123-art</External>.
                  Forks, empty repositories, and short exercises are left out. The Bolt Food checkout and the
                  coursework design system are written up as studies, because that is what the repositories are.
                </p>
              </Reveal>
              <ol className="studies">
                {projects.map((project, index) => (
                  <Study
                    key={project.repo}
                    id={`project-${project.repo.replace(/^-/, '')}`}
                    project={project}
                    index={index}
                  />
                ))}
              </ol>
              <Cta href={profile.github} external>
                All repositories
              </Cta>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="wrap section-grid">
            <p className="section-label">
              <span>07</span> Contact
            </p>
            <Reveal>
              <h2 id="contact-heading">Write to me</h2>
              <div className="contact-grid">
                <p className="lede">
                  I am in {profile.location}. Email is the direct route. LinkedIn and GitHub are the public
                  record of the work above.
                </p>
                <p className="actions">
                  <a className="cta" href={`mailto:${profile.email}`}>
                    Email me
                  </a>
                  <External href={profile.linkedin}>LinkedIn</External>
                  <a className="link" href={profile.cvUrl} download>
                    Download CV
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>
            {profile.name}. {profile.location}.
          </p>
        </div>
      </footer>
    </>
  )
}

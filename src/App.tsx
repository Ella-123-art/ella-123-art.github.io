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

function useReveal<T extends Element>(ref: RefObject<T | null>) {
  const [shown, setShown] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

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

function External({ href, className, children }: { href: string; className?: string; children: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  )
}

function Study({ project, index, id }: { project: Project; index: number; id: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const shown = useReveal(ref)
  return (
    <li ref={ref} id={id} className={`study reveal${shown ? ' is-in' : ''}`}>
      <div className="study-banner">
        <p className="study-no">{String(index + 1).padStart(2, '0')}</p>
        <span className="badge badge-red">{project.area}</span>
      </div>
      <div className="study-body">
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
                <External className="btn btn-red" href={project.url}>
                  View repository
                </External>
                {project.liveUrl ? (
                  <External className="text-link" href={project.liveUrl}>
                    Live app
                  </External>
                ) : null}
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

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('reveal-on')
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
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
            <span className="place">{profile.location}</span>
            <a className="btn btn-red" href={profile.cvUrl} download>
              Download CV
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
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
        <section className="hero" id="top" aria-labelledby="intro-heading">
          <p className="hero-mark" aria-hidden="true">
            Em
          </p>
          <div className="wrap">
            <p className="eyebrow">{profile.location}</p>
            <h1 id="intro-heading">
              Emmanuella
              <br />
              <em>Martey Odetsi</em>
            </h1>
            <p className="hero-lead">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-red" href={profile.cvUrl} download>
                Download CV
              </a>
              <External className="btn btn-ghost" href={profile.linkedin}>
                LinkedIn
              </External>
              <External className="btn btn-ghost" href={profile.github}>
                GitHub
              </External>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">01 — About</p>
                <h2 id="about-heading">
                  Economics first, <em>then the machines.</em>
                </h2>
              </div>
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
              <div className="actions">
                <a className="btn btn-gold" href="#story">
                  Read my story
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-alt" id="story" aria-labelledby="story-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">02 — Story</p>
                <h2 id="story-heading">
                  My <em>story</em>
                </h2>
              </div>
              <div className="prose">
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="actions">
                <a className="btn btn-red" href={profile.cvUrl} download>
                  Download CV
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="practice" aria-labelledby="practice-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">03 — Practice</p>
                <h2 id="practice-heading">
                  How I <em>work</em>
                </h2>
              </div>
            </Reveal>
            <div className="card-grid">
              {principles.map((item, index) => (
                <Principle key={item.title} index={index} title={item.title} text={item.text} />
              ))}
            </div>
            <div className="actions">
              <a className="btn btn-ghost" href="#projects">
                See the projects
              </a>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="experience" aria-labelledby="experience-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">04 — Work</p>
                <h2 id="experience-heading">
                  Places and <em>dates</em>
                </h2>
              </div>
              <ol className="jobs">
                {experience.map((job) => (
                  <li className="job" key={`${job.org}-${job.period}`}>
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
              <div className="actions">
                <External className="btn btn-gold" href={profile.linkedin}>
                  LinkedIn
                </External>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="study" aria-labelledby="study-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">05 — Study</p>
                <h2 id="study-heading">
                  Degrees and <em>certificates</em>
                </h2>
              </div>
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
              <div className="records">
                {certifications.map((item) => (
                  <article className="record" key={item.name}>
                    <p className="meta">{item.period}</p>
                    <div>
                      <span className={item.status === 'Preparing' ? 'badge badge-gold' : 'badge badge-red'}>
                        {item.status}
                      </span>
                      <h3>{item.name}</h3>
                      <p className="meta">{item.issuer}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="actions">
                <a className="btn btn-red" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">06 — Projects</p>
                <h2 id="projects-heading">
                  Notes from the <em>repositories</em>
                </h2>
                <p className="prose">
                  These are public repositories on{' '}
                  <External className="text-link" href={profile.github}>
                    github.com/Ella-123-art
                  </External>
                  . Forks, empty repositories, and short exercises are left out. The Bolt Food checkout and the
                  coursework design system are written up as studies, because that is what the repositories are.
                </p>
              </div>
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
            <div className="actions">
              <External className="btn btn-gold" href={profile.github}>
                All repositories
              </External>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="wrap">
            <Reveal>
              <div className="contact-panel">
                <div>
                  <p className="eyebrow">07 — Contact</p>
                  <h2 id="contact-heading">
                    Write to <em>me</em>
                  </h2>
                  <p className="lede">
                    I am in {profile.location}. Email is the direct route. LinkedIn and GitHub are the public record
                    of the work above.
                  </p>
                </div>
                <div className="actions">
                  <a className="btn btn-red" href={`mailto:${profile.email}`}>
                    Email me
                  </a>
                  <External className="btn btn-ghost" href={profile.linkedin}>
                    LinkedIn
                  </External>
                  <a className="btn btn-ghost" href={profile.cvUrl} download>
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p>
            {profile.name}. {profile.location}.
          </p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </footer>
    </>
  )
}

function Principle({ index, title, text }: { index: number; title: string; text: string }) {
  const ref = useRef<HTMLElement>(null)
  const shown = useReveal(ref)
  return (
    <article ref={ref} className={`card reveal${shown ? ' is-in' : ''}`}>
      <span className="icon-badge" aria-hidden="true">
        {index + 1}
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}

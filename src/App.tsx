import { ArrowUpRight, Download, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from './components/ui/button'
import {
  about,
  certifications,
  education,
  experience,
  nav,
  profile,
  projects,
  skillGroups,
} from './data/content'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .26.18.59.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.52V24H.24V8.25zM8.34 8.25h4.33v2.15h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.93V24h-4.52v-7.86c0-1.87-.03-4.28-2.61-4.28-2.61 0-3.01 2.04-3.01 4.14V24H8.34V8.25z" />
    </svg>
  )
}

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

export default function App() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <a href="#top" className="serif text-lg no-underline">
            {profile.shortName}
          </a>
          <nav className="nav-links hidden md:flex" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggle}
            >
              {theme === 'dark' ? <Sun /> : <Moon />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="nav-links wrap flex flex-col pb-4 md:hidden" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="content">
        <section className="hero wrap" id="top">
          <p className="eyebrow rise">{profile.location}</p>
          <h1 className="rise">
            {profile.name.split(' ').slice(0, 1)}
            <br />
            {profile.name.split(' ').slice(1).join(' ')}
          </h1>
          <p className="eyebrow rise rise-delay">{profile.headline}</p>
          <p className="lede rise rise-delay">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href={profile.cvUrl} download>
                <Download />
                Download CV
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon />
                GitHub
              </a>
            </Button>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="wrap">
            <p className="eyebrow">About</p>
            <h2 id="about-heading">Economics, computing, and cloud.</h2>
            <div className="prose">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="wrap">
            <p className="eyebrow">Skills</p>
            <h2 id="skills-heading">What I use.</h2>
            <div className="skill-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.id}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="wrap">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-heading">Where I have worked.</h2>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={`${job.org}-${job.period}`}>
                  <div>
                    <p className="meta">{job.period}</p>
                    <p className="meta">{job.location}</p>
                  </div>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="meta">{job.org}</p>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-heading">
          <div className="wrap">
            <p className="eyebrow">Education</p>
            <h2 id="education-heading">Study.</h2>
            <div className="edu-list">
              {education.map((item) => (
                <article className="edu-row" key={item.credential}>
                  <div>
                    <h3>{item.credential}</h3>
                    <p className="meta">{item.school}</p>
                    <p className="mt-2 mb-0 text-[var(--muted)]">{item.detail}</p>
                  </div>
                  <p className="meta">{item.period}</p>
                </article>
              ))}
            </div>

            <div className="mt-12" id="certifications">
              <p className="eyebrow">Certifications</p>
              <h2>Credentials.</h2>
              <div className="cert-grid">
                {certifications.map((item) => (
                  <article className="cert-card" key={item.name}>
                    <div>
                      <span className={`badge ${item.status === 'Preparing' ? 'preparing' : ''}`}>
                        {item.status}
                      </span>
                      <h3>{item.name}</h3>
                      <p className="meta">{item.issuer}</p>
                    </div>
                    <p className="meta">{item.period}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="wrap">
            <p className="eyebrow">Projects</p>
            <h2 id="projects-heading">Public work on GitHub.</h2>
            <p className="prose mb-6 text-[var(--muted)]">
              These cards are taken from public repositories on{' '}
              <a className="text-[var(--accent)] underline underline-offset-4" href={profile.github}>
                github.com/Ella-123-art
              </a>
              . Forks, empty repos and short
              exercises are left out. Descriptions follow each repository’s own README.
            </p>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.repo}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="badge">{project.area}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="tech-row" aria-label="Technologies">
                    {project.tech.map((item) => (
                      <li className="tech" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="card-links">
                    <a href={project.url} target="_blank" rel="noreferrer">
                      Repository <ArrowUpRight className="inline size-4" aria-hidden="true" />
                    </a>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Live app <ArrowUpRight className="inline size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="wrap">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading">Say hello.</h2>
            <div className="contact-panel">
              <div>
                <h3 className="serif m-0 text-3xl">I read every note.</h3>
                <p>
                  Email is the direct route. LinkedIn and GitHub are the public record of the work
                  above.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Button asChild>
                  <a href={`mailto:${profile.email}`}>
                    <Mail />
                    {profile.email}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <GitHubIcon />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap flex flex-wrap justify-between gap-2">
          <p className="m-0">
            {profile.name} · {profile.location}
          </p>
          <p className="m-0">Content is edited in src/data/content.ts.</p>
        </div>
      </footer>
    </>
  )
}

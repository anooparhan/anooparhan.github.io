import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import {
  LuArrowDown, LuArrowLeft, LuArrowRight, LuArrowUpRight, LuBraces, LuCheck,
  LuCopy, LuDownload, LuGraduationCap, LuMail, LuMapPin, LuMenu, LuPhone,
  LuRadar, LuSparkles, LuTerminal, LuX, LuZap,
} from 'react-icons/lu'
import heroArt from './assets/violet-loop.webp'
import AmbientCanvas from './AmbientCanvas'
import { Icon, TechnologyIcon } from './icons'
import { education, experience, productionWork, profile, projects, skills } from './portfolio'
import ProjectsShowcase from './ProjectsShowcase'
import ScrollEffects from './ScrollEffects'
import './App.css'

const marqueeStack = [
  'Python', 'Django', 'DRF', 'FastAPI', 'PostgreSQL', 'Apache Kafka',
  'Celery', 'Celery Beat', 'Redis', 'OpenAI API', 'RAG', 'Meta Graph API',
  'React', 'Docker', 'Nginx', 'Linux hosting', 'GitLab CI/CD', 'JWT',
]

const heroFocusAreas = [
  'Python & FastAPI microservices',
  'Real-time Meta lead sync & CRM pipelines',
  'OpenAI RAG chatbots & wallet systems',
  '24/7 domain uptime monitoring & outage alerts',
  'Dockerized Linux deployments & CI/CD',
]

const heroTelemetry = [
  { value: '06', label: 'Shipped systems' },
  { value: 'RAG + Kafka', label: 'AI & event stack' },
  { value: '24/7', label: 'Prod & domain ops' },
]

const sections = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Operations', '#operations'],
  ['About', '#about'],
]

const phoneLink = `tel:${profile.phone.replaceAll(' ', '')}`
const portfolioPdf = `${import.meta.env.BASE_URL}Anoop-R-A-Portfolio.pdf`

function Brand() {
  return (
    <a className="brand" href="#top">
      <span className="brand-mark">
        <LuBraces aria-hidden="true" />
      </span>
      <span className="brand-text">{profile.name}</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef(null)

  function closeWithEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuToggle.current?.focus()
    }
  }

  return (
    <header className="site-header" data-scrolled="false" onKeyDown={closeWithEscape}>
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" id="site-nav" aria-label="Main navigation" data-open={menuOpen}>
          {sections.map(([text, href]) => (
            <a key={href} href={href} data-section-link onClick={() => setMenuOpen(false)}>
              {text}
            </a>
          ))}
          <a className="mobile-contact" href="#contact" data-section-link onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <a className="button header-contact" href="#contact" data-section-link>
          <span>Get in touch</span>
          <LuArrowUpRight aria-hidden="true" />
        </a>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-controls="site-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          ref={menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  const [focusIndex, setFocusIndex] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return undefined
    const timer = window.setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % heroFocusAreas.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="container hero" aria-labelledby="intro-title">
      <div className="hero-content">
        <p className="eyebrow hero-role">
          <span className="role-dot" />
          <span>{profile.role}</span>
        </p>
        <h1 id="intro-title">
          <span className="hero-greeting">Hi, I’m </span>
          <span className="hero-name">
            {profile.name}
            <span className="hero-punctuation">.</span>
          </span>
        </h1>
        <p className="hero-description">
          I architect Python APIs, event-driven backends, AI integrations, Meta lead sync engines,
          and automated monitoring tools — then run them on cloud Linux servers.
        </p>

        <div className="hero-ticker" aria-live="polite">
          <span className="hero-ticker-icon" aria-hidden="true">
            <LuTerminal />
          </span>
          <span className="hero-ticker-label">focus://</span>
          <span className="hero-ticker-text" key={focusIndex}>
            {heroFocusAreas[focusIndex]}
          </span>
        </div>

        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            <span>Explore my work</span>
            <LuArrowDown aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" />
            <span>GitHub</span>
            <LuArrowUpRight aria-hidden="true" />
          </a>
          <a className="button button-ghost" href={portfolioPdf} download>
            <LuDownload aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>

        <div className="hero-meta-bar">
          <p className="location">
            <LuMapPin aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
          <ul className="hero-stats" aria-label="Engineering highlights">
            {heroTelemetry.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero-visual" data-spotlight data-tilt aria-hidden="true">
        <div className="hero-visual-grid" />
        <div className="hero-orbit hero-orbit-outer" />
        <div className="hero-orbit hero-orbit-inner" />
        <img src={heroArt} alt="" width="1254" height="1254" fetchPriority="high" />
        <div className="hero-scanline" />
        <div className="hero-frame">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="hero-float-chip chip-top-left">
          <LuSparkles />
          <span>RAG · OpenAI</span>
        </div>
        <div className="hero-float-chip chip-top-right">
          <LuZap />
          <span>Meta Sync · Live</span>
        </div>
        <div className="hero-float-chip chip-bottom-left">
          <LuRadar />
          <span>Domain Watch · 24/7</span>
        </div>
      </div>
    </section>
  )
}

function TechMarquee() {
  return (
    <div className="stack-marquee-shell" aria-label="Core technologies" data-reveal>
      <div className="stack-marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="stack-marquee-list" aria-hidden={copy === 1}>
            {marqueeStack.map((label) => (
              <li key={`${copy}-${label}`}>
                <TechnologyIcon name={label} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function SectionHeading({ label, title, id }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

function ProjectDialog({ project, initialSelection, onClose, onNavigate }) {
  const dialog = useRef(null)
  const [selection, setSelection] = useState(initialSelection)
  const current = project.architecture[selection] ?? project.architecture[0]
  const currentIdx = projects.findIndex((item) => item.id === project.id)
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIdx + 1) % projects.length]

  function openDialog(element) {
    dialog.current = element
    if (element && !element.open) element.showModal()
  }

  return (
    <dialog
      className={`project-dialog theme-${project.theme}`}
      aria-labelledby="case-title"
      ref={openDialog}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}
    >
      <div className="dialog-content">
        <button
          className="icon-button dialog-close"
          type="button"
          aria-label="Close case study"
          onClick={() => dialog.current?.close()}
        >
          <LuX aria-hidden="true" />
        </button>

        <div className="dialog-topline">
          <span className="dialog-badge">
            <span />
            {project.status}
          </span>
          <span className="dialog-metric">{project.metric}</span>
        </div>

        <p className="eyebrow">{project.number} · {project.type}</p>
        <h2 id="case-title">{project.name}</h2>
        <p className="dialog-intro">{project.contribution}</p>

        <h3>Explore the system architecture</h3>
        <div className="system-steps" role="group" aria-label="System components">
          {project.architecture.map((step, index) => (
            <button
              type="button"
              className="system-step"
              key={step.label}
              aria-pressed={selection === index}
              aria-controls="system-detail"
              onClick={() => setSelection(index)}
            >
              <Icon name={step.icon} />
              <span>{step.label}</span>
            </button>
          ))}
        </div>

        <div className="system-detail" id="system-detail" aria-live="polite">
          <div className="system-detail-content" key={`${project.id}-${current.label}`}>
            <h4>{current.label}</h4>
            <p>{current.detail}</p>
          </div>
        </div>

        <ul className="tags" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="dialog-switcher">
          <button type="button" className="dialog-switch-btn" onClick={() => onNavigate(prevProject)}>
            <LuArrowLeft aria-hidden="true" />
            <span>{prevProject.name}</span>
          </button>
          <button type="button" className="dialog-switch-btn" onClick={() => onNavigate(nextProject)}>
            <span>{nextProject.name}</span>
            <LuArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  )
}

function Experience() {
  return (
    <section className="container section experience-section" id="experience" aria-labelledby="experience-title">
      <div data-reveal>
        <SectionHeading label="Career" title="Experience." id="experience-title" />
      </div>
      <ol className="experience-grid" aria-label="Employment history">
        {experience.map((job) => (
          <li
            className={`experience-card theme-${job.theme}${job.current ? ' experience-card-current' : ''}`}
            key={job.company}
            data-reveal
            data-spotlight
          >
            <div className="job-meta">
              <p className="job-dates">{job.dates}</p>
              <span className="job-icon" aria-hidden="true">
                <Icon name={job.icon} />
              </span>
            </div>
            <div className="job-detail">
              <h3>{job.title}</h3>
              <p className="job-company">{job.company}</p>
              <ul className="job-highlights">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <ul className="tags job-tags" aria-label="Technologies">
                {job.stack.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Operations() {
  return (
    <section className="container section operations-section" id="operations" aria-labelledby="operations-title">
      <div data-reveal>
        <SectionHeading label="Deployment & hosting" title="Production operations." id="operations-title" />
      </div>
      <div className="operations-grid">
        {productionWork.map((item) => (
          <article className="operations-card" key={item.title} data-reveal data-spotlight>
            <div className="operations-card-top">
              <span className="skill-icon">
                <Icon name={item.icon} />
              </span>
              <span className="ops-badge">
                <i aria-hidden="true" />
                {item.badge}
              </span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="container section" id="about" aria-labelledby="about-title">
      <div className="about-intro">
        <div data-reveal>
          <SectionHeading label="About me" title="From API to production." id="about-title" />
          <p>
            I’m a backend-focused full stack developer based in Thrissur. I work across the full
            lifecycle of a system — from API design, Meta webhook sync engines, and automated
            security watchdogs to background workers, CI/CD pipelines, and Linux production ops.
          </p>
          <p>
            My recent work spans a production lead CRM, CareerLama’s microservices & RAG chatbot,
            an HR management suite, real-time Meta analytics syncing, a 24/7 domain monitoring
            watchdog, and the Arkaiz web platform.
          </p>
        </div>
        <div className="education-card" data-reveal data-spotlight>
          <h3>
            <LuGraduationCap aria-hidden="true" /> Education & training
          </h3>
          <ul>
            {education.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>
                  {item.school}
                  {item.dates && ` · ${item.dates}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="skills-grid" aria-label="Engineering skills">
        {skills.map((skill) => (
          <article className={`skill-card theme-${skill.theme}`} key={skill.title} data-reveal data-spotlight>
            <h3>
              <span className="skill-icon">
                <Icon name={skill.icon} />
              </span>
              {skill.title}
            </h3>
            <ul className="skill-items">
              {skill.items.map((technology) => (
                <li key={technology}>
                  <TechnologyIcon name={technology} />
                  <span>{technology}</span>
                </li>
              ))}
            </ul>
            <p className="print-only">{skill.items.join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copiedKey, setCopiedKey] = useState(null)

  async function copyValue(key, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current))
      }, 2000)
    } catch {
      // Clipboard API unavailable in non-secure context; native links remain usable
    }
  }

  return (
    <section className="container section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel" data-reveal data-spotlight>
        <div className="contact-aura" aria-hidden="true" />
        <div className="contact-copy">
          <SectionHeading label="Contact" title="Let’s build something sharp." id="contact-title" />
          <p>Hiring for a backend or full stack role, or shipping an ambitious platform? I’d like to hear what you’re building.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              <LuMail aria-hidden="true" />
              <span>Email me</span>
              <LuArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedinIn aria-hidden="true" />
              <span>LinkedIn</span>
              <LuArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="contact-details">
          <li>
            <LuMail aria-hidden="true" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button
              type="button"
              className={`copy-chip${copiedKey === 'email' ? ' is-copied' : ''}`}
              onClick={() => copyValue('email', profile.email)}
              aria-label="Copy email address"
            >
              {copiedKey === 'email' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
              <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
            </button>
          </li>
          <li>
            <LuPhone aria-hidden="true" />
            <a href={phoneLink}>{profile.phone}</a>
            <button
              type="button"
              className={`copy-chip${copiedKey === 'phone' ? ' is-copied' : ''}`}
              onClick={() => copyValue('phone', profile.phone)}
              aria-label="Copy phone number"
            >
              {copiedKey === 'phone' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
              <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </li>
          <li className="contact-location">
            <LuMapPin aria-hidden="true" />
            <span>{profile.location}</span>
          </li>
          <li className="print-only">
            <FaGithub aria-hidden="true" />
            <a href={profile.github}>{profile.github.replace('https://', '')}</a>
          </li>
          <li className="print-only">
            <FaLinkedinIn aria-hidden="true" />
            <a href={profile.linkedin}>{profile.linkedin.replace('https://www.', '')}</a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  const [openCase, setOpenCase] = useState(null)

  function openProject(project, initialSelection = 0) {
    setOpenCase({ project, initialSelection })
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AmbientCanvas />
      <ScrollEffects />
      <Header />
      <main id="main">
        <Hero />
        <TechMarquee />
        <ProjectsShowcase projects={projects} onOpen={openProject} />
        <Experience />
        <Operations />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <a className="pdf-link" href={portfolioPdf} download>
            <LuDownload aria-hidden="true" /> Download portfolio PDF
          </a>
          <div className="footer-links">
            <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
            <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email">
              <LuMail aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
      {openCase && (
        <ProjectDialog
          key={openCase.project.id}
          project={openCase.project}
          initialSelection={openCase.initialSelection}
          onClose={() => setOpenCase(null)}
          onNavigate={(nextProject) => setOpenCase({ project: nextProject, initialSelection: 0 })}
        />
      )}
    </div>
  )
}

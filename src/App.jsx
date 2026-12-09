import { useRef, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import {
  LuActivity, LuArrowDown, LuArrowUpRight, LuBot, LuBraces, LuBrainCircuit, LuChartNoAxesColumnIncreasing,
  LuClock3, LuCloudUpload, LuCodeXml, LuDatabase, LuDownload, LuFileSearch, LuFileText,
  LuGitBranch, LuGraduationCap, LuHeadset, LuInbox, LuKeyRound, LuLayers3, LuMail, LuMapPin,
  LuMenu, LuNetwork, LuPhone, LuPlug, LuRectangleEllipsis, LuSearch, LuServer, LuShieldCheck, LuUsers,
  LuWallet, LuWorkflow, LuX,
} from 'react-icons/lu'
import {
  SiApachekafka, SiCelery, SiDjango, SiDocker, SiFastapi, SiGitlab, SiGunicorn,
  SiJsonwebtokens, SiLinux, SiNginx, SiOpenai, SiPostgresql, SiPython, SiRedis, SiSqlite,
} from 'react-icons/si'
import heroArt from './assets/violet-loop.webp'
import { education, experience, productionWork, profile, projects, skills } from './portfolio'
import ScrollEffects from './ScrollEffects'
import './App.css'

const icons = {
  activity: LuActivity,
  bot: LuBot,
  chart: LuChartNoAxesColumnIncreasing,
  cloud: LuCloudUpload,
  code: LuBraces,
  database: LuDatabase,
  file: LuFileText,
  git: LuGitBranch,
  inbox: LuInbox,
  layers: LuLayers3,
  network: LuNetwork,
  phone: LuPhone,
  server: LuServer,
  shield: LuShieldCheck,
  support: LuHeadset,
  users: LuUsers,
  wallet: LuWallet,
  workflow: LuWorkflow,
}

const technologyIcons = {
  Python: SiPython,
  Django: SiDjango,
  DRF: LuCodeXml,
  FastAPI: SiFastapi,
  'REST APIs': LuPlug,
  Microservices: LuNetwork,
  Celery: SiCelery,
  'Celery Beat': LuClock3,
  Redis: SiRedis,
  Kafka: SiApachekafka,
  'Apache Kafka': SiApachekafka,
  'OpenAI API': SiOpenai,
  RAG: LuFileSearch,
  'AI chatbots': LuBot,
  'LLM integration': LuBrainCircuit,
  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  'Query optimization': LuSearch,
  'Linux hosting': SiLinux,
  Docker: SiDocker,
  Nginx: SiNginx,
  Gunicorn: SiGunicorn,
  'GitLab CI/CD': SiGitlab,
  JWT: SiJsonwebtokens,
  OAuth: LuKeyRound,
  'OTP authentication': LuRectangleEllipsis,
  'Role-based access': LuUsers,
}

const coreStack = ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Kafka', 'Docker']

const sections = [['Work', '#work'], ['Experience', '#experience'], ['Operations', '#operations'], ['About', '#about']]
const phoneLink = `tel:${profile.phone.replaceAll(' ', '')}`
const portfolioPdf = `${import.meta.env.BASE_URL}Anoop-R-A-Portfolio.pdf`

function Icon({ name }) {
  const Glyph = icons[name]
  return <Glyph aria-hidden="true" />
}

function TechnologyIcon({ name }) {
  const Glyph = technologyIcons[name] ?? LuCodeXml
  return <Glyph aria-hidden="true" />
}

function Brand() {
  return <a className="brand" href="#top"><span className="brand-mark"><LuBraces aria-hidden="true" /></span>{profile.name}</a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef(null)

  function closeWithEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuToggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeWithEscape}>
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" id="site-nav" aria-label="Main navigation" data-open={menuOpen}>
          {sections.map(([text, href]) => <a key={href} href={href} data-section-link onClick={() => setMenuOpen(false)}>{text}</a>)}
          <a className="mobile-contact" href="#contact" data-section-link onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="button header-contact" href="#contact" data-section-link>Get in touch <LuArrowUpRight aria-hidden="true" /></a>
        <button className="icon-button menu-toggle" type="button" aria-controls="site-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} ref={menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="container hero" aria-labelledby="intro-title">
      <div className="hero-content">
        <p className="eyebrow hero-role"><span className="role-dot" />{profile.role}</p>
        <h1 id="intro-title"><span className="hero-greeting">Hi, I’m </span><span className="hero-name">{profile.name}<span className="hero-punctuation">.</span></span></h1>
        <p className="hero-description">I build Python APIs, event-driven services, and AI integrations, then run them on cloud-hosted Linux servers.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <LuArrowDown aria-hidden="true" /></a>
          <a className="button button-secondary" href={profile.github}><FaGithub aria-hidden="true" /> GitHub <LuArrowUpRight aria-hidden="true" /></a>
        </div>
        <p className="location"><LuMapPin aria-hidden="true" />{profile.location}</p>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-visual-grid" />
        <img src={heroArt} alt="" width="1254" height="1254" fetchPriority="high" />
        <div className="hero-frame">
          <i /><i /><i /><i />
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ label, title, id }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>
}

function ProjectVisual({ project }) {
  const isRecruitment = project.id === 'careerlama'
  const nodes = isRecruitment
    ? [{ icon: 'users', text: 'Jobseeker' }, { icon: 'wallet', text: 'Wallet' }, { icon: 'layers', text: 'Employer' }, { icon: 'support', text: 'RAG support' }]
    : [{ icon: 'inbox', text: 'Meta leads' }, { icon: 'phone', text: 'Follow-ups' }, { icon: 'network', text: 'Routing' }, { icon: 'chart', text: 'Analytics' }]

  return (
    <div className="project-visual" aria-hidden="true">
      <div className="diagram">
        <div className="diagram-wire diagram-wire-top" />
        <div className="diagram-wire diagram-wire-bottom" />
        <div className="diagram-hub"><LuWorkflow /><span>{isRecruitment ? 'Event bus' : 'CRM core'}</span></div>
        {nodes.map((node, index) => (
          <div className={`diagram-node diagram-node-${index + 1}`} key={node.text}>
            <Icon name={node.icon} /><span>{node.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project, onOpen }) {
  const highlights = project.architecture.flatMap((step, index) => step.highlight ? [{ ...step, index }] : [])

  return (
    <article className={`project-card theme-${project.theme}`} data-reveal>
      <ProjectVisual project={project} />
      <span className="project-status"><span />{project.status}</span>
      <div className="project-content">
        <p className="project-type">{project.type}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-contribution print-only">{project.contribution}</p>
        {highlights.length > 0 && (
          <ul className="project-highlights" aria-label="Featured contributions">
            {highlights.map((step) => (
              <li key={step.label}>
                <button type="button" onClick={() => onOpen(project, step.index)}>
                  <Icon name={step.icon} />{step.highlight}<LuArrowUpRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <button className="project-link" type="button" onClick={() => onOpen(project)} aria-label={`Explore ${project.name} case study`}>
          Explore case study <LuArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function ProjectDialog({ project, initialSelection, onClose }) {
  const dialog = useRef(null)
  const [selection, setSelection] = useState(initialSelection)
  const current = project.architecture[selection]

  function openDialog(element) {
    dialog.current = element
    if (element && !element.open) element.showModal()
  }

  return (
    <dialog className={`project-dialog theme-${project.theme}`} aria-labelledby="case-title" ref={openDialog} onClose={onClose} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current.close()
    }}>
      <div className="dialog-content">
        <button className="icon-button dialog-close" type="button" aria-label="Close case study" onClick={() => dialog.current.close()}><LuX aria-hidden="true" /></button>
        <p className="eyebrow">{project.type}</p>
        <h2 id="case-title">{project.name}</h2>
        <p className="dialog-intro">{project.contribution}</p>
        <h3>Explore the system</h3>
        <div className="system-steps" role="group" aria-label="System components">
          {project.architecture.map((step, index) => (
            <button type="button" className="system-step" key={step.label} aria-pressed={selection === index} aria-controls="system-detail" onClick={() => setSelection(index)}>
              <Icon name={step.icon} />{step.label}
            </button>
          ))}
        </div>
        <div className="system-detail" id="system-detail" aria-live="polite">
          <div className="system-detail-content" key={current.label}>
            <h4>{current.label}</h4>
            <p>{current.detail}</p>
          </div>
        </div>
        <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
      </div>
    </dialog>
  )
}

function Experience() {
  return (
    <section className="container section experience-section" id="experience" aria-labelledby="experience-title">
      <div data-reveal><SectionHeading label="Career" title="Experience" id="experience-title" /></div>
      <ol className="experience-grid" aria-label="Employment history">
        {experience.map((job) => (
          <li className={`experience-card theme-${job.theme}${job.current ? ' experience-card-current' : ''}`} key={job.company} data-reveal>
            <div className="job-meta">
              <p className="job-dates">{job.dates}</p>
              <span className="job-icon" aria-hidden="true"><Icon name={job.icon} /></span>
            </div>
            <div className="job-detail">
              <h3>{job.title}</h3>
              <p className="job-company">{job.company}</p>
              <ul className="job-highlights">{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <ul className="tags job-tags" aria-label="Technologies">{job.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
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
      <div data-reveal><SectionHeading label="Deployment & hosting" title="Production operations." id="operations-title" /></div>
      <div className="operations-grid">
        {productionWork.map((item) => (
          <article className="operations-card" key={item.title} data-reveal>
            <span className="skill-icon"><Icon name={item.icon} /></span>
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
          <p>I’m a backend-focused full stack developer based in Thrissur. I work across the lifecycle of a feature, from API design and secure integrations to background jobs, deployment pipelines, and troubleshooting Linux services in production.</p>
          <p>My current work includes a lead management CRM at Ibis Group of Institutions and CareerLama, a recruitment platform built with Python microservices.</p>
        </div>
        <div className="education-card" data-reveal>
          <h3><LuGraduationCap aria-hidden="true" /> Education & training</h3>
          <ul>{education.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.school}{item.dates && ` · ${item.dates}`}</span></li>)}</ul>
        </div>
      </div>
      <div className="skills-grid" aria-label="Engineering skills">
        {skills.map((skill) => (
          <article className={`skill-card theme-${skill.theme}`} key={skill.title} data-reveal>
            <h3><span className="skill-icon"><Icon name={skill.icon} /></span>{skill.title}</h3>
            <ul className="skill-items">
              {skill.items.map((technology) => (
                <li key={technology}><TechnologyIcon name={technology} /><span>{technology}</span></li>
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
  return (
    <section className="container section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel" data-reveal>
        <div>
          <SectionHeading label="Contact" title="Let’s talk." id="contact-title" />
          <p>Hiring for a backend or full stack role? I’d like to hear what you’re building.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}><LuMail aria-hidden="true" /> Email me <LuArrowUpRight aria-hidden="true" /></a>
            <a className="button button-secondary" href={profile.linkedin}><FaLinkedinIn aria-hidden="true" /> LinkedIn <LuArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <ul className="contact-details">
          <li><LuMail aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><LuPhone aria-hidden="true" /><a href={phoneLink}>{profile.phone}</a></li>
          <li className="contact-location"><LuMapPin aria-hidden="true" />{profile.location}</li>
          <li className="print-only"><FaGithub aria-hidden="true" /><a href={profile.github}>{profile.github.replace('https://', '')}</a></li>
          <li className="print-only"><FaLinkedinIn aria-hidden="true" /><a href={profile.linkedin}>{profile.linkedin.replace('https://www.', '')}</a></li>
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
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollEffects />
      <Header />
      <main id="main">
        <Hero />
        <div className="container stack-bar" aria-label="Core technologies" data-reveal>
          <ul>{coreStack.map((label) => <li key={label}><TechnologyIcon name={label} />{label}</li>)}</ul>
        </div>
        <section className="container section work-section" id="work" aria-labelledby="work-title">
          <div data-reveal><SectionHeading label="Projects" title="Selected work." id="work-title" /></div>
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openProject} />)}
          </div>
        </section>
        <Experience />
        <Operations />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <a className="pdf-link" href={portfolioPdf} download><LuDownload aria-hidden="true" /> Download portfolio PDF</a>
          <div className="footer-links">
            <a className="icon-button" href={profile.github} aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
            <a className="icon-button" href={profile.linkedin} aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
            <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email"><LuMail aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
      {openCase && <ProjectDialog project={openCase.project} initialSelection={openCase.initialSelection} onClose={() => setOpenCase(null)} />}
    </div>
  )
}

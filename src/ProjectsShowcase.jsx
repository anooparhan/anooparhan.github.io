import { useCallback, useEffect, useRef, useState } from 'react'
import {
  LuArrowRight, LuArrowUpRight, LuChevronLeft, LuChevronRight,
  LuLayoutGrid, LuMoveHorizontal,
} from 'react-icons/lu'
import { Icon } from './icons'

function ProjectVisual({ project }) {
  const { visual } = project

  return (
    <div className={`project-visual visual-mode-${visual.mode}`} aria-hidden="true">
      <div className="visual-orb" />
      {visual.mode === 'radar' && (
        <div className="radar-field">
          <span className="radar-ring radar-ring-1" />
          <span className="radar-ring radar-ring-2" />
          <span className="radar-sweep" />
        </div>
      )}
      {visual.mode === 'pulse' && (
        <div className="pulse-field">
          <span className="pulse-wave pulse-wave-1" />
          <span className="pulse-wave pulse-wave-2" />
        </div>
      )}
      <div className="diagram">
        <div className="diagram-wire diagram-wire-top" />
        <div className="diagram-wire diagram-wire-bottom" />
        <div className="diagram-hub">
          <Icon name={visual.hubIcon} />
          <span>{visual.hubLabel}</span>
        </div>
        {visual.nodes.map((node, index) => (
          <div className={`diagram-node diagram-node-${index + 1}`} key={node.text}>
            <Icon name={node.icon} />
            <span>{node.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project, onOpen, isActive }) {
  const highlights = project.architecture.flatMap((step, index) =>
    step.highlight ? [{ ...step, index }] : [],
  )

  return (
    <article
      className={`project-card theme-${project.theme}${isActive ? ' is-active' : ''}`}
      data-spotlight
      data-tilt="subtle"
    >
      <div className="card-sheen" aria-hidden="true" />
      <ProjectVisual project={project} />
      <div className="project-badges">
        <span className="project-status">
          <span />
          {project.status}
        </span>
        <span className="project-index">{project.number}</span>
      </div>
      <div className="project-content">
        <div className="project-kicker-row">
          <p className="project-type">{project.type}</p>
        </div>
        <h3>{project.name}</h3>
        <p className="project-metric">{project.metric}</p>
        <p className="project-description">{project.description}</p>
        <p className="project-contribution print-only">{project.contribution}</p>
        {highlights.length > 0 && (
          <ul className="project-highlights" aria-label="Featured contributions">
            {highlights.map((step) => (
              <li key={step.label}>
                <button type="button" onClick={() => onOpen(project, step.index)}>
                  <Icon name={step.icon} />
                  <span>{step.highlight}</span>
                  <LuArrowUpRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <ul className="tags" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <button
          className="project-link"
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Explore ${project.name} case study`}
        >
          <span>Explore architecture</span>
          <LuArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default function ProjectsShowcase({ projects, onOpen }) {
  const railRef = useRef(null)
  const dragState = useRef({ down: false, startX: 0, startLeft: 0, dragged: false })

  const [viewMode, setViewMode] = useState('rail')
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [isDragging, setIsDragging] = useState(false)

  const syncRailMetrics = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth)
    const left = rail.scrollLeft
    const fraction = maxScroll > 0 ? Math.min(1, Math.max(0, left / maxScroll)) : 0

    setProgress(fraction)
    setCanPrev(left > 14)
    setCanNext(left < maxScroll - 14)

    const cards = Array.from(rail.children)
    if (cards.length === 0) return

    const railLeft = rail.getBoundingClientRect().left
    let closest = 0
    let smallestDelta = Infinity
    cards.forEach((card, idx) => {
      const delta = Math.abs(card.getBoundingClientRect().left - railLeft)
      if (delta < smallestDelta) {
        smallestDelta = delta
        closest = idx
      }
    })
    if (fraction > 0.98) closest = cards.length - 1
    setActiveIndex(closest)
  }, [])

  useEffect(() => {
    if (viewMode !== 'rail') return undefined
    const rail = railRef.current
    if (!rail) return undefined

    const frame = window.requestAnimationFrame(syncRailMetrics)
    rail.addEventListener('scroll', syncRailMetrics, { passive: true })
    window.addEventListener('resize', syncRailMetrics)

    return () => {
      window.cancelAnimationFrame(frame)
      rail.removeEventListener('scroll', syncRailMetrics)
      window.removeEventListener('resize', syncRailMetrics)
    }
  }, [syncRailMetrics, viewMode])

  function scrollByCard(direction) {
    const rail = railRef.current
    if (!rail) return
    const firstCard = rail.querySelector('.project-card')
    const gap = parseFloat(window.getComputedStyle(rail).columnGap || '24')
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : rail.clientWidth * 0.8
    rail.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  function jumpToProject(index) {
    const rail = railRef.current
    if (!rail) return
    const card = rail.children[index]
    if (!card) return
    rail.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
    setActiveIndex(index)
  }

  function onPointerDown(event) {
    if (viewMode !== 'rail' || event.button !== 0) return
    if (event.target.closest('button, a')) return
    const rail = railRef.current
    if (!rail) return
    dragState.current = {
      down: true,
      startX: event.clientX,
      startLeft: rail.scrollLeft,
      dragged: false,
    }
    setIsDragging(true)
  }

  function onPointerMove(event) {
    if (!dragState.current.down) return
    const rail = railRef.current
    if (!rail) return
    const dx = event.clientX - dragState.current.startX
    if (Math.abs(dx) > 6) dragState.current.dragged = true
    rail.scrollLeft = dragState.current.startLeft - dx * 1.15
  }

  function endDrag() {
    if (!dragState.current.down) return
    dragState.current.down = false
    setIsDragging(false)
    window.setTimeout(() => {
      dragState.current.dragged = false
    }, 40)
  }

  function onClickCapture(event) {
    if (dragState.current.dragged) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  function onRailKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByCard(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByCard(-1)
    }
  }

  const activeProject = projects[activeIndex] ?? projects[0]
  const activeCountLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`

  return (
    <section
      className="container section work-section"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="work-header" data-reveal>
        <div>
          <div className="section-heading">
            <p className="eyebrow">Projects · {String(projects.length).padStart(2, '0')} shipped systems</p>
            <h2 id="work-title">Selected work.</h2>
          </div>
          <p className="section-subtitle">
            {viewMode === 'rail'
              ? 'Scroll right, drag the showcase, or jump directly to inspect every system architecture.'
              : 'All production platforms, real-time sync pipelines, and monitoring tools at a glance.'}
          </p>
        </div>

        <div className="work-controls">
          <div className="view-toggle" role="group" aria-label="Projects layout">
            <button
              type="button"
              className={viewMode === 'rail' ? 'is-selected' : ''}
              onClick={() => setViewMode('rail')}
              aria-pressed={viewMode === 'rail'}
            >
              <LuMoveHorizontal aria-hidden="true" />
              <span>Scroll rail</span>
            </button>
            <button
              type="button"
              className={viewMode === 'grid' ? 'is-selected' : ''}
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
            >
              <LuLayoutGrid aria-hidden="true" />
              <span>All grid</span>
            </button>
          </div>

          {viewMode === 'rail' && (
            <div className="rail-nav-group">
              <span className="rail-counter" aria-live="polite">
                {activeCountLabel}
              </span>
              <button
                type="button"
                className="icon-button rail-arrow"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Scroll projects left"
              >
                <LuChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button rail-arrow rail-arrow-next"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Scroll projects right"
              >
                <LuChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        className={`projects-showcase${viewMode === 'rail' ? ' is-rail' : ' is-grid'}${canPrev ? ' has-left-fade' : ''}${canNext ? ' has-right-fade' : ''}`}
        data-reveal
      >
        {viewMode === 'rail' && canNext && !canPrev && (
          <button
            type="button"
            className="scroll-right-hint"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll right to see more projects"
          >
            <span>Scroll right for all {projects.length} projects</span>
            <LuArrowRight aria-hidden="true" />
          </button>
        )}

        <div
          ref={railRef}
          className={
            viewMode === 'rail'
              ? `projects-rail${isDragging ? ' is-dragging' : ''}`
              : 'projects-grid'
          }
          tabIndex={viewMode === 'rail' ? 0 : undefined}
          role={viewMode === 'rail' ? 'region' : undefined}
          aria-label={viewMode === 'rail' ? 'Horizontal projects gallery — scroll right to view all projects' : undefined}
          onKeyDown={viewMode === 'rail' ? onRailKeyDown : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpen}
              isActive={viewMode === 'rail' && index === activeIndex}
            />
          ))}
        </div>

        {viewMode === 'rail' && (
          <div className={`rail-footer theme-${activeProject.theme}`}>
            <div className="rail-progress-bar" aria-hidden="true">
              <span
                style={{
                  width: `${Math.max(16, Math.round((1 / projects.length + progress * (1 - 1 / projects.length)) * 100))}%`,
                }}
              />
            </div>
            <nav className="rail-pills" aria-label="Jump to project">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={`rail-pill theme-${project.theme}${index === activeIndex ? ' is-active' : ''}`}
                  onClick={() => jumpToProject(index)}
                  aria-current={index === activeIndex ? 'true' : undefined}
                >
                  <span className="rail-pill-dot" aria-hidden="true" />
                  <span className="rail-pill-num">{project.number}</span>
                  <span className="rail-pill-name">{project.name}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </section>
  )
}

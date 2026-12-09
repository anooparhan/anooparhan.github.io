import { useEffect, useRef } from 'react'

export default function ScrollEffects() {
  const progress = useRef(null)

  useEffect(() => {
    const progressBar = progress.current
    const targets = document.querySelectorAll('[data-reveal]')
    const header = document.querySelector('.site-header')
    const hero = document.querySelector('.hero-visual')
    const links = document.querySelectorAll('[data-section-link]')
    const sections = Array.from(document.querySelectorAll('main .section[id]'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let activeSection = ''
    let frame = null
    let observer

    function updateScroll() {
      frame = null
      const scroll = window.scrollY
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const fraction = distance > 0 ? Math.min(1, Math.max(0, scroll / distance)) : 0
      const marker = header.offsetHeight + 48
      const visibleSection = fraction >= 0.999 ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= marker)
      const sectionId = visibleSection?.id ?? ''
      const drift = reducedMotion.matches ? 0 : Math.min(hero.clientHeight * 0.028, scroll * 0.075)

      progressBar.style.transform = `scaleX(${fraction})`
      hero.style.setProperty('--hero-drift', `${drift}px`)

      if (sectionId !== activeSection) {
        activeSection = sectionId
        for (const link of links) {
          if (link.hash === `#${activeSection}`) link.setAttribute('aria-current', 'location')
          else link.removeAttribute('aria-current')
        }
      }
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateScroll)
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.dataset.reveal = 'shown'
          observer.unobserve(entry.target)
        }
      }, { rootMargin: '0px 0px -22px' })

      for (const target of targets) {
        const bounds = target.getBoundingClientRect()
        if (bounds.bottom < 0) continue
        if (bounds.top < window.innerHeight - 36) {
          target.dataset.reveal = 'shown'
          continue
        }
        target.dataset.reveal = 'waiting'
        observer.observe(target)
      }
    }

    updateScroll()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    reducedMotion.addEventListener('change', scheduleUpdate)

    return () => {
      observer?.disconnect()
      for (const target of targets) target.dataset.reveal = ''
      for (const link of links) link.removeAttribute('aria-current')
      hero.style.removeProperty('--hero-drift')
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      reducedMotion.removeEventListener('change', scheduleUpdate)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="scroll-progress" aria-hidden="true"><span ref={progress} /></div>
}

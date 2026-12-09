import { useEffect, useRef } from 'react'

export default function ScrollEffects() {
  const progress = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const progressBar = progress.current
    const cursorGlow = glowRef.current
    const targets = document.querySelectorAll('[data-reveal]')
    const header = document.querySelector('.site-header')
    const hero = document.querySelector('.hero-visual')
    const links = document.querySelectorAll('[data-section-link]')
    const sections = Array.from(document.querySelectorAll('main .section[id]'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)')

    let activeSection = ''
    let frame = null
    let pointerFrame = null
    let pointerX = 0
    let pointerY = 0
    let activeCard = null
    let observer

    function updateScroll() {
      frame = null
      const scroll = window.scrollY
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const fraction = distance > 0 ? Math.min(1, Math.max(0, scroll / distance)) : 0
      const marker = (header?.offsetHeight ?? 76) + 54
      const visibleSection =
        fraction >= 0.995
          ? sections.at(-1)
          : sections.findLast((section) => section.getBoundingClientRect().top <= marker)
      const sectionId = visibleSection?.id ?? ''
      const drift = reducedMotion.matches || !hero ? 0 : Math.min(hero.clientHeight * 0.04, scroll * 0.09)

      if (progressBar) {
        progressBar.style.transform = `scaleX(${fraction})`
      }
      if (header) {
        header.dataset.scrolled = scroll > 24 ? 'true' : 'false'
      }
      if (hero) {
        hero.style.setProperty('--hero-drift', `${drift}px`)
      }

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

    function updatePointer() {
      pointerFrame = null
      if (cursorGlow && finePointer.matches && !reducedMotion.matches) {
        cursorGlow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`
        cursorGlow.style.opacity = '1'
      }

      const target = document.elementFromPoint(pointerX, pointerY)
      const card = target?.closest?.('[data-spotlight]') ?? null

      if (activeCard && activeCard !== card) {
        activeCard.style.removeProperty('--tilt-x')
        activeCard.style.removeProperty('--tilt-y')
        activeCard.dataset.hovering = 'false'
      }

      activeCard = card

      if (card && finePointer.matches && !reducedMotion.matches) {
        const rect = card.getBoundingClientRect()
        const x = pointerX - rect.left
        const y = pointerY - rect.top
        card.style.setProperty('--mx', `${x.toFixed(1)}px`)
        card.style.setProperty('--my', `${y.toFixed(1)}px`)
        card.dataset.hovering = 'true'

        if (card.hasAttribute('data-tilt')) {
          const nx = (x / rect.width - 0.5) * 2
          const ny = (y / rect.height - 0.5) * 2
          const maxTilt = card.dataset.tilt === 'subtle' ? 3.2 : 5.5
          card.style.setProperty('--tilt-y', `${(nx * maxTilt).toFixed(2)}deg`)
          card.style.setProperty('--tilt-x', `${(-ny * maxTilt).toFixed(2)}deg`)
        }
      }
    }

    function handlePointerMove(event) {
      pointerX = event.clientX
      pointerY = event.clientY
      if (pointerFrame === null) {
        pointerFrame = window.requestAnimationFrame(updatePointer)
      }
    }

    function handlePointerLeave() {
      if (cursorGlow) cursorGlow.style.opacity = '0'
      if (activeCard) {
        activeCard.style.removeProperty('--tilt-x')
        activeCard.style.removeProperty('--tilt-y')
        activeCard.dataset.hovering = 'false'
        activeCard = null
      }
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.dataset.reveal = 'shown'
            observer.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -24px', threshold: 0.04 },
      )

      for (const target of targets) {
        const bounds = target.getBoundingClientRect()
        if (bounds.bottom < 0) {
          target.dataset.reveal = 'shown'
          continue
        }
        if (bounds.top < window.innerHeight - 28) {
          target.dataset.reveal = 'shown'
          continue
        }
        target.dataset.reveal = 'waiting'
        observer.observe(target)
      }
    } else {
      for (const target of targets) target.dataset.reveal = 'shown'
    }

    updateScroll()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    reducedMotion.addEventListener('change', scheduleUpdate)

    return () => {
      observer?.disconnect()
      for (const target of targets) target.dataset.reveal = ''
      for (const link of links) link.removeAttribute('aria-current')
      hero?.style.removeProperty('--hero-drift')
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      reducedMotion.removeEventListener('change', scheduleUpdate)
      if (frame !== null) window.cancelAnimationFrame(frame)
      if (pointerFrame !== null) window.cancelAnimationFrame(pointerFrame)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progress} />
      </div>
      <div className="cursor-aura" ref={glowRef} aria-hidden="true" />
    </>
  )
}

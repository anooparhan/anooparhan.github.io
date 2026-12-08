import { useEffect, useRef } from 'react'

export default function ScrollEffects() {
  const progress = useRef(null)

  useEffect(() => {
    const progressBar = progress.current
    const targets = document.querySelectorAll('[data-reveal]')
    let frame = null
    let observer

    function updateProgress() {
      frame = null
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      progressBar.style.transform = `scaleX(${fraction})`
    }

    function scheduleProgress() {
      if (frame === null) frame = window.requestAnimationFrame(updateProgress)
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
        if (target.getBoundingClientRect().top < window.innerHeight - 22) continue
        target.dataset.reveal = 'waiting'
        observer.observe(target)
      }
    }

    updateProgress()
    window.addEventListener('scroll', scheduleProgress, { passive: true })
    window.addEventListener('resize', scheduleProgress)

    return () => {
      observer?.disconnect()
      for (const target of targets) target.dataset.reveal = ''
      window.removeEventListener('scroll', scheduleProgress)
      window.removeEventListener('resize', scheduleProgress)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="scroll-progress" aria-hidden="true"><span ref={progress} /></div>
}

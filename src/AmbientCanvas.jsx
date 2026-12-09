import { useEffect, useRef } from 'react'

export default function AmbientCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationId = null
    let width = 0
    let height = 0
    let dpr = 1
    let nodes = []
    let pulses = []
    const pointer = { x: -9999, y: -9999, active: false }

    const palette = [
      [198, 160, 255], // violet
      [110, 231, 216], // teal
      [155, 196, 255], // sky
      [255, 162, 208], // rose
    ]

    function buildNodes() {
      const area = width * height
      const count = Math.max(24, Math.min(54, Math.floor(area / 28000)))
      nodes = Array.from({ length: count }, (_, idx) => {
        const color = palette[idx % palette.length]
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          r: 1.2 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          color,
        }
      })
      pulses = []
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildNodes()
      if (reducedMotion.matches) drawFrame(0, true)
    }

    function drawFrame(now, isStatic = false) {
      ctx.clearRect(0, 0, width, height)
      const time = now * 0.001
      const maxDist = Math.min(185, Math.max(125, width * 0.13))

      for (const n of nodes) {
        if (!isStatic) {
          n.x += n.vx
          n.y += n.vy

          if (pointer.active) {
            const dx = pointer.x - n.x
            const dy = pointer.y - n.y
            const distSq = dx * dx + dy * dy
            if (distSq < 260 * 260 && distSq > 16) {
              const pull = (1 - Math.sqrt(distSq) / 260) * 0.015
              n.x += dx * pull
              n.y += dy * pull
            }
          }

          if (n.x < -20) n.x = width + 20
          else if (n.x > width + 20) n.x = -20
          if (n.y < -20) n.y = height + 20
          else if (n.y > height + 20) n.y = -20
        }
      }

      // Draw links
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          if (dist > maxDist) continue

          let alpha = (1 - dist / maxDist) * 0.17
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5
            const my = (a.y + b.y) * 0.5
            const pDist = Math.hypot(pointer.x - mx, pointer.y - my)
            if (pDist < 220) {
              alpha += (1 - pDist / 220) * 0.22
            }
          }

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${a.color[0]}, ${a.color[1]}, ${a.color[2]}, ${alpha.toFixed(3)})`
          ctx.lineWidth = 0.85
          ctx.stroke()

          if (!isStatic && pulses.length < 14 && Math.random() < 0.0012) {
            pulses.push({ a, b, t: 0, speed: 0.014 + Math.random() * 0.016, color: a.color })
          }
        }

        // Link to cursor
        if (pointer.active) {
          const pDist = Math.hypot(pointer.x - a.x, pointer.y - a.y)
          if (pDist < 190) {
            const alpha = (1 - pDist / 190) * 0.28
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.strokeStyle = `rgba(${a.color[0]}, ${a.color[1]}, ${a.color[2]}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.9
            ctx.stroke()
          }
        }
      }

      // Draw traveling data packets
      if (!isStatic) {
        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          const p = pulses[i]
          p.t += p.speed
          if (p.t >= 1) {
            pulses.splice(i, 1)
            continue
          }
          const px = p.a.x + (p.b.x - p.a.x) * p.t
          const py = p.a.y + (p.b.y - p.a.y) * p.t
          const fade = Math.sin(p.t * Math.PI)
          ctx.beginPath()
          ctx.arc(px, py, 2.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${(0.85 * fade).toFixed(3)})`
          ctx.fill()
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        const twinkle = isStatic ? 0.55 : 0.42 + 0.35 * Math.sin(time * 1.6 + n.phase)
        let boost = 0
        if (pointer.active) {
          const pDist = Math.hypot(pointer.x - n.x, pointer.y - n.y)
          if (pDist < 200) boost = (1 - pDist / 200) * 0.55
        }
        const [r, g, b] = n.color
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + boost * 1.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, twinkle + boost).toFixed(3)})`
        ctx.fill()
      }

      if (!isStatic && !document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame)
      }
    }

    function start() {
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      if (reducedMotion.matches) {
        drawFrame(0, true)
      } else if (!document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame)
      }
    }

    function onPointerMove(e) {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    function onPointerLeave() {
      pointer.active = false
    }

    function onVisibilityChange() {
      if (document.hidden && animationId !== null) {
        window.cancelAnimationFrame(animationId)
        animationId = null
      } else if (!document.hidden && !reducedMotion.matches) {
        start()
      }
    }

    resize()
    start()

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', start)

    return () => {
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-grid-overlay" />
    </div>
  )
}

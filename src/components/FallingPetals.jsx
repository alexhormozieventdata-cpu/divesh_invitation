import React, { useEffect, useRef } from 'react'

const PETAL_PALETTE = [
  'rgba(247, 178, 196, 0.55)', // Blush pink
  'rgba(248, 237, 219, 0.5)',  // Warm cream
  'rgba(241, 217, 155, 0.52)', // Soft gold
  'rgba(232, 165, 187, 0.48)', // Rose petal
]

/**
 * FallingPetals
 * ---------------------------------------------------------------------------
 * Continuous lightweight falling flower-petal animation on a non-blocking
 * fixed canvas overlay (`pointer-events: none`).
 */
export default function FallingPetals() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let rafId = null
    let lastTime = performance.now()

    const createPetal = (startAtTop = false) => ({
      x: Math.random() * width,
      y: startAtTop ? -20 - Math.random() * 80 : Math.random() * height,
      size: 5 + Math.random() * 6.5,
      speedY: 0.45 + Math.random() * 0.65,
      swayAmp: 0.35 + Math.random() * 0.75,
      swayFreq: 0.001 + Math.random() * 0.0015,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.022,
      tiltPhase: Math.random() * Math.PI * 2,
      color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const petalCount = width < 768 ? 16 : 26
    const petals = Array.from({ length: petalCount }, () => createPetal(false))

    window.addEventListener('resize', resize, { passive: true })

    const render = (now) => {
      const dt = Math.min(now - lastTime, 45)
      const factor = dt / 16.667
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i]
        p.y += p.speedY * factor
        p.x += Math.sin(now * p.swayFreq + p.phase) * p.swayAmp * factor
        p.rotation += p.rotSpeed * factor
        p.tiltPhase += 0.025 * factor

        if (p.y > height + 24) {
          petals[i] = createPetal(true)
          continue
        }
        if (p.x < -30) p.x = width + 20
        if (p.x > width + 30) p.x = -20

        const scaleY = 0.55 + Math.abs(Math.sin(p.tiltPhase)) * 0.45

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.scale(1, scaleY)
        ctx.fillStyle = p.color

        // Curved flower petal silhouette
        ctx.beginPath()
        ctx.moveTo(0, -p.size)
        ctx.bezierCurveTo(
          p.size * 0.9,
          -p.size * 0.5,
          p.size * 0.85,
          p.size * 0.65,
          0,
          p.size
        )
        ctx.bezierCurveTo(
          -p.size * 0.85,
          p.size * 0.65,
          -p.size * 0.9,
          -p.size * 0.5,
          0,
          -p.size
        )
        ctx.fill()
        ctx.restore()
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[40] pointer-events-none"
    />
  )
}

import React, { useEffect, useRef } from 'react'

const SPARK_COLORS = [
  '#f1d99b', // Light gold
  '#d8b66e', // Royal gold
  '#fff8eb', // Warm white
  '#f7b2c4', // Champagne pink
  '#c996e8', // Soft royal purple
  '#ffe6a7', // Champagne gold
]

export function triggerFireworksCelebration() {
  window.dispatchEvent(new CustomEvent('royal-fireworks-celebration'))
}

export function triggerFireworkBurst(x, y, scale = 1) {
  window.dispatchEvent(new CustomEvent('royal-fireworks-burst', { detail: { x, y, scale } }))
}

/**
 * FireworksOverlay
 * ---------------------------------------------------------------------------
 * Renders an interactive, pointer-events-none canvas overlay across the entire
 * viewport. Fires a radial burst of glowing sparks at the exact point of every
 * mouse click or touchscreen tap (using unified Pointer Events with movement
 * threshold so scrolling on mobile never misfires or duplicates bursts).
 */
export default function FireworksOverlay() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotionQuery.matches) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight
    let particles = []
    let rafId = null
    let lastTime = performance.now()
    let pointerDownPos = null
    let lastBurstTimestamp = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const spawnBurst = (x, y, scale = 1) => {
      if (reducedMotionQuery.matches) return

      const isMobile = width < 768
      const baseCount = isMobile ? 20 : 32
      const count = Math.round(baseCount * scale)
      const maxParticles = isMobile ? 180 : 300

      if (particles.length > maxParticles) {
        particles.splice(0, particles.length - maxParticles)
      }

      // Subtle central flash halo
      particles.push({
        type: 'flash',
        x,
        y,
        radius: 4 * scale,
        maxRadius: 34 * scale,
        life: 0,
        duration: 240,
        color: '#f1d99b',
      })

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25
        const speed = (1.6 + Math.random() * 4.2) * scale
        const duration = 620 + Math.random() * 260 // 620ms - 880ms
        const shapeRoll = Math.random()
        const shape = shapeRoll > 0.62 ? 'star' : shapeRoll > 0.25 ? 'spark' : 'dot'

        particles.push({
          type: 'spark',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.055,
          drag: 0.965,
          size: (2.2 + Math.random() * 2.8) * Math.min(scale, 1.35),
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.24,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          life: 0,
          duration,
          shape,
        })
      }

      if (!rafId) {
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const tick = (now) => {
      const dtMs = Math.min(now - lastTime, 40)
      const dtFactor = dtMs / 16.667
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      const nextParticles = []
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.life += dtMs
        if (p.life >= p.duration) continue

        const progress = p.life / p.duration
        const alpha = Math.max(0, 1 - Math.pow(progress, 1.45))

        if (p.type === 'flash') {
          const currentRadius = p.radius + (p.maxRadius - p.radius) * progress
          ctx.save()
          ctx.globalAlpha = alpha * 0.55
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currentRadius)
          grad.addColorStop(0, '#fff8eb')
          grad.addColorStop(0.4, p.color)
          grad.addColorStop(1, 'rgba(216,182,110,0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
          nextParticles.push(p)
          continue
        }

        p.vx *= Math.pow(p.drag, dtFactor)
        p.vy *= Math.pow(p.drag, dtFactor)
        p.vy += p.gravity * dtFactor
        p.x += p.vx * dtFactor
        p.y += p.vy * dtFactor
        p.rotation += p.vr * dtFactor

        const currentSize = Math.max(0.3, p.size * (1 - progress * 0.72))

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 8

        if (p.shape === 'star') {
          ctx.beginPath()
          for (let s = 0; s < 4; s += 1) {
            const a = (s * Math.PI) / 2
            ctx.lineTo(Math.cos(a) * currentSize * 1.45, Math.sin(a) * currentSize * 1.45)
            ctx.lineTo(
              Math.cos(a + Math.PI / 4) * currentSize * 0.45,
              Math.sin(a + Math.PI / 4) * currentSize * 0.45
            )
          }
          ctx.closePath()
          ctx.fill()
        } else if (p.shape === 'spark') {
          ctx.beginPath()
          ctx.roundRect(-currentSize * 1.3, -currentSize * 0.35, currentSize * 2.6, currentSize * 0.7, 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, currentSize, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
        nextParticles.push(p)
      }

      particles = nextParticles
      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const handlePointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
      pointerDownPos = { x: e.clientX, y: e.clientY, id: e.pointerId }
    }

    const handlePointerUp = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
      if (pointerDownPos && pointerDownPos.id === e.pointerId) {
        const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y)
        pointerDownPos = null
        // Ignore drags/scroll gestures on touch devices
        if (dist > 14) return
      }

      const now = performance.now()
      // Guard against duplicate synthetic events within 45ms at the same spot
      if (now - lastBurstTimestamp < 45) return
      lastBurstTimestamp = now

      spawnBurst(e.clientX, e.clientY, 1)
    }

    const handleCustomBurst = (e) => {
      const { x, y, scale = 1 } = e.detail || {}
      if (typeof x === 'number' && typeof y === 'number') {
        spawnBurst(x, y, scale)
      }
    }

    const handleCelebration = () => {
      const points = [
        { x: width * 0.5, y: height * 0.44, scale: 1.55, delay: 0 },
        { x: width * 0.25, y: height * 0.32, scale: 1.25, delay: 140 },
        { x: width * 0.75, y: height * 0.34, scale: 1.25, delay: 240 },
        { x: width * 0.36, y: height * 0.56, scale: 1.15, delay: 420 },
        { x: width * 0.66, y: height * 0.52, scale: 1.3, delay: 540 },
      ]
      points.forEach(({ x, y, scale, delay }) => {
        window.setTimeout(() => spawnBurst(x, y, scale), delay)
      })
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    window.addEventListener('royal-fireworks-burst', handleCustomBurst)
    window.addEventListener('royal-fireworks-celebration', handleCelebration)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('royal-fireworks-burst', handleCustomBurst)
      window.removeEventListener('royal-fireworks-celebration', handleCelebration)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none"
    />
  )
}

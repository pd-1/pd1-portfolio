import { useEffect, useRef } from 'react'
import type { Theme } from '../hooks/useTheme'

type Bubble = {
  x: number
  y: number
  radius: number
  alpha: number
  speed: number
}

export function Starfield({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    let animationId = 0
    let bubbles: Bubble[] = []
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 16000))
      bubbles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 5 + 1,
        alpha: Math.random() * 0.35 + 0.08,
        speed: Math.random() * 0.35 + 0.08,
      }))
    }

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (const bubble of bubbles) {
        context.beginPath()
        context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2)
        if (bubble.radius < 2.2) {
          context.fillStyle = theme !== 'shallow' ? `rgba(224, 242, 254, ${bubble.alpha + 0.25})` : `rgba(2, 132, 199, ${bubble.alpha})`
          context.shadowBlur = theme !== 'shallow' ? 8 : 0
          context.shadowColor = 'rgba(56, 189, 248, 0.9)'
          context.fill()
          context.shadowBlur = 0
        } else {
          context.strokeStyle = theme !== 'shallow' ? `rgba(186, 230, 253, ${bubble.alpha})` : `rgba(2, 132, 199, ${bubble.alpha})`
          context.lineWidth = 1
          context.stroke()
        }

        if (!reducedMotion) {
          bubble.y -= bubble.speed
          bubble.x += Math.sin(bubble.y / 60) * 0.08
          if (bubble.y < -8) {
            bubble.y = window.innerHeight + 8
            bubble.x = Math.random() * window.innerWidth
          }
        }
      }
      if (!reducedMotion) animationId = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}

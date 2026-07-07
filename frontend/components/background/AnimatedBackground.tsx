'use client'

import { useEffect, useRef } from 'react'

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Blob animation parameters
    const blobs = [
      {
        x: canvas.width * 0.25,
        y: canvas.height * 0.25,
        vx: 0.5,
        vy: 0.3,
        radius: 150,
        color: 'rgba(59, 130, 246, 0.1)',
      },
      {
        x: canvas.width * 0.75,
        y: canvas.height * 0.75,
        vx: -0.3,
        vy: -0.4,
        radius: 180,
        color: 'rgba(139, 92, 246, 0.08)',
      },
      {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        vx: 0.2,
        vy: -0.25,
        radius: 120,
        color: 'rgba(6, 182, 212, 0.05)',
      },
    ]

    const animate = () => {
      // Clear canvas with semi-transparent overlay for trail effect
      ctx.fillStyle = '#050816'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw gradient overlay
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, 'rgba(5, 8, 22, 0.95)')
      gradient.addColorStop(0.5, 'rgba(5, 8, 22, 0.97)')
      gradient.addColorStop(1, 'rgba(5, 8, 22, 0.95)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw blobs
      blobs.forEach((blob) => {
        blob.x += blob.vx
        blob.y += blob.vy

        // Bounce off edges
        if (blob.x - blob.radius < 0 || blob.x + blob.radius > canvas.width) {
          blob.vx *= -1
        }
        if (blob.y - blob.radius < 0 || blob.y + blob.radius > canvas.height) {
          blob.vy *= -1
        }

        // Clamp position
        blob.x = Math.max(blob.radius, Math.min(canvas.width - blob.radius, blob.x))
        blob.y = Math.max(blob.radius, Math.min(canvas.height - blob.radius, blob.y))

        // Draw blob with blur
        ctx.filter = 'blur(80px)'
        ctx.fillStyle = blob.color
        ctx.beginPath()
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Reset filter
      ctx.filter = 'none'

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ display: 'block' }}
    />
  )
}

'use client'
import { useEffect, useRef } from 'react'

/** Grid tiles that light up around the pointer and fade out. */
export default function TileFX() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const size = 48
    const tiles = new Map<string, number>()
    let frame = 0

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      tiles.forEach((alpha, key) => {
        const [col, row] = key.split(',').map(Number)
        ctx.fillStyle = `rgba(76,131,255,${alpha * 0.16})`
        ctx.strokeStyle = `rgba(128,169,255,${alpha * 0.5})`
        ctx.fillRect(col * size + 1, row * size + 1, size - 2, size - 2)
        ctx.strokeRect(col * size + 1.5, row * size + 1.5, size - 3, size - 3)
        if (alpha > 0.03) tiles.set(key, alpha - 0.025)
        else tiles.delete(key)
      })
      frame = tiles.size ? requestAnimationFrame(draw) : 0
    }
    const move = (e: PointerEvent) => {
      const col = Math.floor(e.clientX / size)
      const row = Math.floor(e.clientY / size)
      tiles.set(`${col},${row}`, 1)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const key = `${col + dx},${row + dy}`
        tiles.set(key, Math.max(tiles.get(key) ?? 0, 0.4))
      }
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', mixBlendMode: 'screen' }} />
}

import { useEffect, useRef } from 'react'

// Square dot that tracks the mouse, with a ring that trails behind it.
// Only runs with a real mouse. Text fields and the project dialog keep the
// normal cursor (the dialog sits in the browser's top layer, above this).
const Cursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const root = document.documentElement
    const ease = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.18
    const mouse = { x: 0, y: 0 }
    const ring = { x: 0, y: 0 }
    let frame = 0
    let started = false

    const place = (el, { x, y }) => { el.style.translate = `${x}px ${y}px` }

    const follow = () => {
      ring.x += (mouse.x - ring.x) * ease
      ring.y += (mouse.y - ring.y) * ease
      const settled = Math.hypot(mouse.x - ring.x, mouse.y - ring.y) < 0.1
      place(ringRef.current, settled ? mouse : ring)
      frame = settled ? 0 : requestAnimationFrame(follow)
    }

    const updateState = (target) => {
      const el = target instanceof Element ? target : null
      root.dataset.cursor = el?.closest('input, textarea, dialog') ? 'native'
        : el?.closest('a, button') ? 'active' : 'on'
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!started) { Object.assign(ring, mouse); started = true }
      place(dotRef.current, mouse)
      updateState(e.target)
      if (!frame) frame = requestAnimationFrame(follow)
    }
    const onOver = (e) => { if (started && e.pointerType === 'mouse') updateState(e.target) }
    const onLeave = () => { delete root.dataset.cursor; started = false }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      delete root.dataset.cursor
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

export default Cursor

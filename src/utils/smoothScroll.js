const HEADER = 80
const DURATION = 900
let stop = () => {}

// The browser's own smooth scroll can stop early on this page, because sections
// change while they come into view. This one follows the target's live position.
export const scrollToSection = (section) => {
  stop()
  const from = window.scrollY
  const goal = () => section.getBoundingClientRect().top + window.scrollY - HEADER
  const move = (top) => window.scrollTo({ top, behavior: 'instant' })

  // Keyboard and screen reader users continue from the section
  section.tabIndex = -1
  section.focus({ preventScroll: true })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return move(goal())

  let frame
  const begin = performance.now()
  const step = (now) => {
    const t = Math.min(1, Math.max(0, (now - begin) / DURATION))
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
    move(from + (goal() - from) * eased)
    if (t < 1) frame = requestAnimationFrame(step)
    else stop()
  }
  // The visitor's own scrolling always wins
  const inputs = ['wheel', 'touchstart', 'keydown']
  stop = () => {
    cancelAnimationFrame(frame)
    inputs.forEach((name) => window.removeEventListener(name, stop))
    stop = () => {}
  }
  inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }))
  frame = requestAnimationFrame(step)
}

export const watchSectionLinks = () => {
  const onClick = (e) => {
    const link = e.target.closest?.('a[href^="#"]')
    if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return
    const section = document.getElementById(link.hash.slice(1))
    if (!section) return
    e.preventDefault()
    window.history.pushState(null, '', link.hash)
    scrollToSection(section)
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}

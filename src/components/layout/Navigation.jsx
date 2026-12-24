import { useEffect, useRef, useState } from 'react'
import { Download, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { sectionIcons } from '../ui/icons'

const Navigation = () => {
  const menuRef = useRef(null)
  const [active, setActive] = useState('home')

  // A section is active while it crosses the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_LINKS.forEach(({ id }) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menuRef.current.showModal()} className="icon-btn fixed right-5 top-5 z-40 !h-14 !w-14 bg-page !text-white lg:right-10 lg:top-10">
        <span aria-hidden="true" className="space-y-1.5"><span className="block h-0.5 w-5 bg-current" /><span className="block h-0.5 w-5 bg-current" /></span>
      </button>

      <nav aria-label="Sections" className="fixed right-10 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-line bg-page px-1 py-4 min-[1100px]:flex">
        {NAV_LINKS.map(({ id, label }) => {
          const Icon = sectionIcons[id]
          return (
            <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? 'true' : undefined} className={`group relative grid h-10 w-12 place-items-center hover:text-accent ${active === id ? 'text-accent' : 'text-soft'}`}>
              <Icon size={18} />
              <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-panel px-3 py-1.5 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
            </a>
          )
        })}
      </nav>

      <dialog ref={menuRef} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-panel text-white backdrop:bg-black/60">
        <div className="flex h-full flex-col overflow-y-auto p-9">
          <button type="button" onClick={() => menuRef.current.close()} aria-label="Close menu" className="icon-btn self-end"><X size={20} /></button>
          <nav aria-label="Menu" className="mt-6 flex flex-col">
            {NAV_LINKS.map(({ id, label }) => {
              const Icon = sectionIcons[id]
              return <a key={id} href={`#${id}`} onClick={() => menuRef.current.close()} className="flex items-center gap-4 py-3 text-lg hover:text-accent"><Icon size={18} aria-hidden="true" />{label}</a>
            })}
          </nav>
          <a href={PERSONAL_INFO.resume} download className="btn mt-8">Download CV <Download size={18} /></a>
        </div>
      </dialog>
    </>
  )
}

export default Navigation

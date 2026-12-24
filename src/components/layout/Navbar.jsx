import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'

const Logo = () => <>Kh<span className="text-accent">a</span>lid</>

const Navbar = () => {
  const menuRef = useRef(null)
  const close = () => menuRef.current.close()

  useEffect(() => {
    const menu = menuRef.current
    const onClick = (e) => e.target === menu && menu.close()
    menu.addEventListener('click', onClick)
    return () => menu.removeEventListener('click', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-50 flex h-20 items-stretch border-b border-line bg-page">
      <a href="#home" className="wide flex items-center px-5 text-3xl lg:w-[16%] lg:justify-center lg:border-r lg:border-line"><Logo /></a>

      <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-6 xl:gap-10 lg:flex">
        {NAV_LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="font-semibold transition-colors hover:text-accent-text">{label}</a>
        ))}
      </nav>

      <a href="#contact" className="ml-auto hidden items-center gap-1 border-l border-line px-8 font-semibold hover:text-accent-text sm:flex">
        Let's Talk <ArrowUpRight size={18} />
      </a>
      <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menuRef.current.showModal()} className="ml-auto grid w-20 place-items-center bg-ink text-white transition-colors hover:bg-accent hover:text-black sm:ml-0 lg:w-28">
        <span aria-hidden="true" className="flex w-7 flex-col gap-1.5">
          <span className="h-0.5 w-5 bg-current" /><span className="h-0.5 w-5 self-end bg-current" /><span className="h-0.5 w-5 bg-current" />
        </span>
      </button>

      <dialog ref={menuRef} aria-label="Menu" className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-ink text-white backdrop:bg-black/60">
        <div className="flex h-full flex-col overflow-y-auto p-8">
          <div className="flex items-center justify-between">
            <span className="wide text-3xl"><Logo /></span>
            <button type="button" onClick={close} aria-label="Close menu" className="icon-btn icon-btn-dark"><X size={20} /></button>
          </div>
          <nav aria-label="Menu" className="mt-10 flex flex-col">
            {NAV_LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={close} className="wide border-b border-night-line py-4 text-xl hover:text-accent">{label}</a>
            ))}
          </nav>
          <div className="mt-10 space-y-2 text-night-soft">
            <p><a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white">{PERSONAL_INFO.email}</a></p>
            <p><a href={`tel:${PERSONAL_INFO.phone.replaceAll(' ', '')}`} className="hover:text-white">{PERSONAL_INFO.phone}</a></p>
            <p>{PERSONAL_INFO.location}</p>
          </div>
        </div>
      </dialog>
    </header>
  )
}

export default Navbar

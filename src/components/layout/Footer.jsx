import { PERSONAL_INFO } from '../../utils/constants'

const Footer = () => (
  <footer className="bg-[#171717] pb-[calc(4rem+env(safe-area-inset-bottom))] text-white lg:pb-0">
    <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
      <a href="#home" className="wide text-3xl">Kh<span className="text-accent">a</span>lid</a>
      <p className="text-night-soft">© {new Date().getFullYear()} <span className="text-white">{PERSONAL_INFO.name}</span>. All rights reserved.</p>
    </div>
  </footer>
)

export default Footer

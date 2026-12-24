import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { SiFigma, SiHtml5, SiJavascript, SiReact, SiShopify, SiTailwindcss, SiWoocommerce, SiWordpress } from 'react-icons/si'
import { PERSONAL_INFO } from '../../utils/constants'
import { skills } from '../../data/skills'
import { Hook } from '../ui/Doodles'
import Socials from '../ui/Socials'

const tools = [
  { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
  { name: 'Shopify', icon: SiShopify, color: '#5E8E3E' },
  { name: 'WooCommerce', icon: SiWoocommerce, color: '#96588A' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'JavaScript', icon: SiJavascript, color: '#D9B600' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'React.js', icon: SiReact, color: '#149ECA' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
]
const levelOf = (name) => skills.find((s) => s.name === name).level

// A tilted capsule entering from the left. The clip keeps the body inside it
// while the head rises above its top edge.
const CAPSULE = 'M0 252 L345.6 393.3 A127 127 0 0 1 250.4 628.7 L0 528 Z'

const Portrait = () => (
  <svg viewBox="0 236 430 404" className="block w-full" role="img" aria-label="Portrait of Khalid Awan">
    <defs>
      <clipPath id="portrait-clip">
        <path d={CAPSULE} />
        <rect x="190" y="236" width="178" height="236" />
      </clipPath>
    </defs>
    <path d={CAPSULE} fill="#0a0b0d" />
    <image href="/images/khalid-cutout.webp" x="-127" y="236" width="819" height="819" clipPath="url(#portrait-clip)" />
  </svg>
)

const ContactBadge = () => (
  <a href="#contact" aria-label="Go to contact" className="group relative hidden h-32 w-32 shrink-0 place-items-center rounded-full border border-ink lg:grid">
    <svg viewBox="0 0 128 128" className="badge-text absolute inset-0" aria-hidden="true">
      <path id="badge-circle" d="M64 64m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" fill="none" />
      <text fontSize="11.5" fontWeight="600" fill="currentColor"><textPath href="#badge-circle" textLength="290">CONTACT ME • CONTACT ME • CONTACT ME •</textPath></text>
    </svg>
    <span className="grid h-[4.4rem] w-[4.4rem] place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-accent group-hover:text-black"><ArrowDown size={26} /></span>
  </a>
)

const Hero = () => (
  <section id="home">
    <div className="hero relative overflow-hidden">
      <svg className="absolute inset-0 hidden h-full w-full text-line lg:block" viewBox="0 0 1250 540" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M0 500 L762 0" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="wrap relative z-10 pt-12 lg:pt-16">
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="wide text-lg sm:text-xl">Hi there! <span aria-hidden="true">👋</span> I'm</p>
            <h1 className="wide mt-3 text-[clamp(2.9rem,8vw,7.4rem)] leading-none">{PERSONAL_INFO.name}</h1>
          </div>
          <ContactBadge />
        </div>
      </div>

      <div className="wrap lg:static"><div className="hero-figure mt-6 lg:mt-0"><Portrait /></div></div>

      <div className="wrap relative z-10 pb-6 pt-10 lg:pt-9">
        <div className="lg:ml-[34%]">
          <p className="max-w-[46ch] text-lg leading-relaxed text-soft sm:text-xl">
            I build fast, business-focused websites with WordPress, Shopify and React, and AI-powered bots that automate marketing, outreach and content.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn btn-solid rounded-full">Let's Talk <ArrowUpRight size={18} /></a>
            <a href={PERSONAL_INFO.resume} download className="btn btn-line rounded-full">Download CV <ArrowUpRight size={18} /></a>
            <Hook className="hidden xl:block" />
            <Socials />
          </div>
          <p className="wide outline-text reflect mt-12 mb-10 whitespace-nowrap text-[clamp(2.1rem,6.1vw,6.2rem)] leading-none lg:mt-16">WEB DEVELOPER</p>
        </div>
      </div>
    </div>

    <ul aria-label="Main skills" className="mx-auto grid w-[min(100%-2.5rem,108rem)] grid-cols-2 gap-4 py-20 sm:grid-cols-4 lg:grid-cols-8 lg:gap-5 lg:py-28">
      {tools.map(({ name, icon, color }) => {
        const Icon = icon
        return (
          <li key={name} className="flex flex-col items-center rounded-full border border-line px-3 pb-14 pt-6 text-center transition-colors hover:border-ink">
            <span className="grid h-24 w-24 place-items-center rounded-full bg-panel xl:h-28 xl:w-28"><Icon size={44} color={color} aria-hidden="true" /></span>
            <span className="wide mt-7 text-base xl:text-lg">{levelOf(name)}</span>
            <span className="mt-1 text-sm text-soft">{name}</span>
          </li>
        )
      })}
    </ul>
  </section>
)

export default Hero

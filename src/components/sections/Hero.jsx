import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { SiFigma, SiHtml5, SiJavascript, SiReact, SiShopify, SiTailwindcss, SiWoocommerce, SiWordpress } from 'react-icons/si'
import { PERSONAL_INFO } from '../../utils/constants'
import { skills } from '../../data/skills'
import { Hook } from '../ui/Doodles'
import { FadeUp, Letters, RiseText } from '../ui/Reveal'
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
const ease = [0.16, 1, 0.3, 1]

const ROLES = ['WEB DEVELOPER', 'AI AUTOMATION', 'SHOPIFY EXPERT']

// Once a role is in place, orange runs through its letters and fades back out.
// Hovering does the same.
const RoleName = ({ text, active, still }) => {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (still || !active) return
    const timers = [setTimeout(() => setOn(true), 800), setTimeout(() => setOn(false), 2500)]
    return () => timers.forEach(clearTimeout)
  }, [active, still])
  return (
    <span className="letters role-name" data-on={on} data-active={active}>
      <Letters text={text} />
      <span className="role-mirror"><Letters text={text} /></span>
    </span>
  )
}

const ROLE_SLOTS = {
  below: { y: '3em', opacity: 0, filter: 'blur(0.09em)' },
  next: { y: '1.85em', opacity: 0.6, filter: 'blur(0.05em)' },
  active: { y: '0em', opacity: 1, filter: 'blur(0em)' },
  gone: { y: '-1.1em', opacity: 0, filter: 'blur(0.05em)' },
}

// Outline title that moves through what Khalid does. The next role waits
// blurred underneath, then rises into focus as the current one leaves.
const Roles = () => {
  const [step, setStep] = useState(0)
  const still = useReducedMotion()
  useEffect(() => {
    if (still) return
    const timer = setInterval(() => setStep((n) => n + 1), 4200)
    return () => clearInterval(timer)
  }, [still])

  return (
    <div className="roles relative mb-4 mt-12 h-[3.1em] text-[clamp(1.9rem,5.6vw,5.7rem)] leading-[1.1] lg:mt-16">
      <span className="sr-only">Web developer, AI automation and Shopify expert</span>
      <AnimatePresence initial={false}>
        {[step, step + 1].map((n) => (
          <Motion.p
            key={n}
            aria-hidden="true"
            className="wide outline-text absolute left-0 top-0 whitespace-nowrap"
            variants={ROLE_SLOTS}
            initial="below"
            animate={n === step ? 'active' : 'next'}
            exit="gone"
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <RoleName text={ROLES[n % ROLES.length]} active={n === step} still={still} />
          </Motion.p>
        ))}
      </AnimatePresence>
    </div>
  )
}

const SkillPill = ({ name, icon, color }) => {
  const Icon = icon
  return (
    <li className="mr-5 flex w-44 shrink-0 flex-col items-center rounded-full border border-line px-3 pb-14 pt-6 text-center transition-colors hover:border-ink xl:w-[12.4rem]">
      <span className="grid h-24 w-24 place-items-center rounded-full bg-panel xl:h-28 xl:w-28"><Icon size={44} color={color} aria-hidden="true" /></span>
      <span className="wide mt-7 text-base xl:text-lg">{levelOf(name)}</span>
      <span className="mt-1 text-sm text-soft">{name}</span>
    </li>
  )
}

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
    <Motion.path d={CAPSULE} fill="#0a0b0d" initial={{ x: -460 }} animate={{ x: 0 }} transition={{ duration: 1.2, delay: 0.25, ease }} />
    <g clipPath="url(#portrait-clip)">
      <Motion.image
        href="/images/khalid-cutout.webp" x="-127" y="236" width="819" height="819"
        initial={{ y: 420, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.75, ease }}
      />
    </g>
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

const Hero = () => {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
  <section id="home">
    <div ref={heroRef} className="hero relative overflow-hidden">
      <svg className="absolute inset-0 hidden h-full w-full text-line lg:block" viewBox="0 0 1250 540" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
        <Motion.path d="M0 500 L762 0" vectorEffect="non-scaling-stroke" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.2 }} />
      </svg>

      <div className="wrap relative z-10 pt-12 lg:pt-16">
        <div className="flex items-start justify-between gap-8">
          <div>
            <FadeUp><p className="wide text-lg sm:text-xl">Hi there! <span aria-hidden="true" className="wave">👋</span> I'm</p></FadeUp>
            <h1 className="wide mt-3 text-[clamp(2.9rem,8vw,7.4rem)] leading-none"><RiseText text={PERSONAL_INFO.name} accent="Awan" by="letter" onLoad delay={0.15} /></h1>
          </div>
          <Motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }}><ContactBadge /></Motion.div>
        </div>
      </div>

      <div className="wrap lg:static"><Motion.div style={{ y: drift }} className="hero-figure mt-6 lg:mt-0"><Portrait /></Motion.div></div>

      <div className="wrap relative z-10 pb-6 pt-10 lg:pt-9">
        <div className="lg:ml-[34%]">
          <FadeUp delay={0.7}><p className="max-w-[46ch] text-lg leading-relaxed text-soft sm:text-xl">
            I build fast, business-focused websites with WordPress, Shopify and React, and AI-powered bots that automate marketing, outreach and content.
          </p></FadeUp>
          <FadeUp delay={0.85} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn btn-solid rounded-full">Let's Talk <ArrowUpRight size={18} /></a>
            <a href={PERSONAL_INFO.resume} download className="btn btn-line rounded-full">Download CV <ArrowUpRight size={18} /></a>
            <Hook className="hidden xl:block" />
            <Socials />
          </FadeUp>
          <FadeUp delay={1}><Roles /></FadeUp>
        </div>
      </div>
    </div>

    <div className="marquee marquee-fade py-20 lg:py-28">
      <div className="marquee-row">
        {/* The first list is read out; the copies only fill the loop */}
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-label={copy === 0 ? 'Main skills' : undefined} aria-hidden={copy > 0 || undefined} className="flex shrink-0">
            {tools.map((tool) => <SkillPill key={tool.name} {...tool} />)}
          </ul>
        ))}
      </div>
    </div>
  </section>
  )
}

export default Hero

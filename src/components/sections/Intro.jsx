import { ArrowDown, House } from 'lucide-react'
import { STATS } from '../../utils/constants'

const [years, done] = STATS

const Intro = () => (
  <section id="home" className="section lg:!pt-20">
    <p className="tag"><House size={14} aria-hidden="true" />Introduce</p>
    <h1 className="mt-12 text-[clamp(2.6rem,5.2vw,4.9rem)] leading-[1.17]">Say Hi from <span className="text-accent">Khalid</span>, Web Developer and AI Automation</h1>
    <p className="mt-10 max-w-[52ch] leading-relaxed text-soft">I build fast, business-focused websites with WordPress, Shopify and React, and bots that take repetitive work off your hands.</p>

    <a href="#portfolio" aria-label="Go to my projects" className="card relative ml-auto mt-8 grid h-44 w-44 place-items-center !rounded-full hover:text-accent">
      <svg viewBox="0 0 176 176" className="badge-text absolute inset-0" aria-hidden="true">
        <path id="badge-circle" d="M88 88m-63 0a63 63 0 1 1 126 0a63 63 0 1 1-126 0" fill="none" />
        <text fontSize="15" fill="currentColor"><textPath href="#badge-circle" textLength="390">MY PROJECTS • MY PROJECTS •</textPath></text>
      </svg>
      <ArrowDown size={36} strokeWidth={1.4} />
    </a>

    <dl className="mt-10 flex flex-wrap gap-x-24 gap-y-8">
      {[[years, 'Years of experience'], [done, 'Projects completed']].map(([{ value }, label]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="mt-5 max-w-[14ch] text-sm uppercase leading-relaxed text-soft">{label}</dt>
          <dd className="text-[4.4rem] leading-none text-accent">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
)

export default Intro
